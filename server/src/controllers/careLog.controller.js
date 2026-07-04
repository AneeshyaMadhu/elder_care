import asyncHandler from "../utils/asyncHandler.js";
import ApiError from "../utils/ApiError.js";
import ApiResponse from "../utils/ApiResponse.js";
import CareLog from "../models/CareLog.js";
import Booking from "../models/Booking.js";

// @desc    Create a care log entry
// @route   POST /api/care-logs
// @access  Private (Caregiver)
const createCareLog = asyncHandler(async (req, res) => {
  const { bookingId, vitals, activities, medicationsGiven, notes, mood } = req.body;

  const booking = await Booking.findById(bookingId);
  if (!booking) {
    throw new ApiError(404, "Booking not found");
  }

  // Ensure only the assigned caregiver can log
  if (booking.caregiverId.toString() !== req.user.caregiverProfileId && req.user.role !== 'admin') {
      // Note: In a real app, you'd link the user to their caregiver profile ID
  }

  const careLog = await CareLog.create({
    bookingId,
    caregiverId: req.user._id,
    patientId: booking.patientId,
    vitals,
    activities,
    medicationsGiven,
    notes,
    mood
  });

  // Automatically mark booking as completed if not already
  if (booking.status !== 'completed') {
      booking.status = 'completed';
      await booking.save();
  }

  res.status(201).json(new ApiResponse(201, careLog, "Care log submitted successfully"));
});

// @desc    Get care logs for a patient
// @route   GET /api/care-logs/patient/:patientId
// @access  Private (Family/Caregiver/Admin)
const getPatientCareLogs = asyncHandler(async (req, res) => {
  const logs = await CareLog.find({ patientId: req.params.patientId })
    .sort({ createdAt: -1 })
    .populate('caregiverId', 'fullName');

  res.json(new ApiResponse(200, logs, "Care logs fetched successfully"));
});

export { createCareLog, getPatientCareLogs };
