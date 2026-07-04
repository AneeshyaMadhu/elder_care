import asyncHandler from "../utils/asyncHandler.js";
import ApiError from "../utils/ApiError.js";
import ApiResponse from "../utils/ApiResponse.js";
import Booking from "../models/Booking.js";
import Service from "../models/Service.js";
import Caregiver from "../models/Caregiver.js";

// @desc    Create a new booking
// @route   POST /api/bookings
// @access  Private (Family)
const createBooking = asyncHandler(async (req, res) => {
  const { patientId, caregiverId, serviceId, preferredHospitalId, schedule, totalAmount } = req.body;

  // Validate service and caregiver
  const service = await Service.findById(serviceId);
  if (!service) throw new ApiError(404, "Service not found");

  const caregiver = await Caregiver.findById(caregiverId);
  if (!caregiver) throw new ApiError(404, "Caregiver not found");

  const booking = await Booking.create({
    familyId: req.user._id,
    patientId,
    caregiverId,
    serviceId,
    preferredHospitalId,
    schedule,
    totalAmount,
  });

  res.status(201).json(new ApiResponse(201, booking, "Booking request sent successfully"));
});

// @desc    Get all bookings for a user (Family/Caregiver/Admin)
// @route   GET /api/bookings
// @access  Private
const getMyBookings = asyncHandler(async (req, res) => {
  let query = {};

  if (req.user.role === "family") {
    query = { familyId: req.user._id };
  } else if (req.user.role === "caregiver") {
    const caregiver = await Caregiver.findOne({ userId: req.user._id });
    if (!caregiver) throw new ApiError(404, "Caregiver profile not found");
    query = { caregiverId: caregiver._id };
  } else if (req.user.role === "admin") {
    query = {};
  }

  const bookings = await Booking.find(query)
    .populate("patientId", "fullName age address")
    .populate("serviceId", "name price")
    .populate("preferredHospitalId", "name contact address emergencyNum")
    .populate({
      path: "caregiverId",
      populate: { path: "userId", select: "fullName phone" }
    })
    .sort("-createdAt");

  res.json(new ApiResponse(200, bookings, "Bookings fetched successfully"));
});

// @desc    Update booking status (Accept/Reject/Complete)
// @route   PUT /api/bookings/:id/status
// @access  Private (Caregiver/Admin)
const updateBookingStatus = asyncHandler(async (req, res) => {
  const { status, careNotes } = req.body;
  const booking = await Booking.findById(req.params.id);

  if (!booking) {
    throw new ApiError(404, "Booking not found");
  }

  // Permission check
  if (req.user.role === "caregiver") {
    const caregiver = await Caregiver.findOne({ userId: req.user._id });
    if (booking.caregiverId.toString() !== caregiver._id.toString()) {
      throw new ApiError(403, "Not authorized to update this booking");
    }
  }

  booking.status = status || booking.status;
  if (careNotes) booking.careNotes = careNotes;

  await booking.save();

  res.json(new ApiResponse(200, booking, `Booking status updated to ${booking.status}`));
});

// @desc    Get booking details
// @route   GET /api/bookings/:id
// @access  Private
const getBookingById = asyncHandler(async (req, res) => {
  const booking = await Booking.findById(req.params.id)
    .populate("patientId")
    .populate("serviceId")
    .populate("preferredHospitalId")
    .populate({
      path: "caregiverId",
      populate: { path: "userId", select: "fullName phone email" }
    })
    .populate("familyId", "fullName phone email");

  if (!booking) {
    throw new ApiError(404, "Booking not found");
  }

  res.json(new ApiResponse(200, booking, "Booking details fetched"));
});

export {
  createBooking,
  getMyBookings,
  updateBookingStatus,
  getBookingById
};
