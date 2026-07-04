import asyncHandler from "../utils/asyncHandler.js";
import ApiError from "../utils/ApiError.js";
import ApiResponse from "../utils/ApiResponse.js";
import Caregiver from "../models/Caregiver.js";
import User from "../models/user.js";

// @desc    Register/Create caregiver profile
// @route   POST /api/caregivers
// @access  Private (Caregiver)
const createCaregiverProfile = asyncHandler(async (req, res) => {
  const { specialization, experienceYears, qualifications, bio, serviceAreas } = req.body;

  if (req.user.role !== "caregiver") {
    throw new ApiError(403, "Only caregivers can create a caregiver profile");
  }

  const existingProfile = await Caregiver.findOne({ userId: req.user._id });
  if (existingProfile) {
    throw new ApiError(400, "Caregiver profile already exists for this user");
  }

  const caregiver = await Caregiver.create({
    userId: req.user._id,
    specialization,
    experienceYears,
    qualifications,
    bio,
    serviceAreas,
  });

  res.status(201).json(new ApiResponse(201, caregiver, "Caregiver profile created. Awaiting verification."));
});

// @desc    Get all caregivers (optionally filtered by service)
// @route   GET /api/caregivers
// @access  Public
const getCaregivers = asyncHandler(async (req, res) => {
  const { serviceId, city } = req.query;
  const query = { verificationStatus: "verified" };

  if (serviceId) {
    query.specialization = serviceId;
  }
  if (city) {
    query.serviceAreas = { $in: [new RegExp(city, "i")] };
  }

  const caregivers = await Caregiver.find(query)
    .populate("userId", "fullName profileImage")
    .populate("specialization", "name");

  res.json(new ApiResponse(200, caregivers, "Caregivers fetched successfully"));
});

// @desc    Get caregiver by ID
// @route   GET /api/caregivers/:id
// @access  Public
const getCaregiverById = asyncHandler(async (req, res) => {
  const caregiver = await Caregiver.findById(req.params.id)
    .populate("userId", "fullName email phone profileImage")
    .populate("specialization", "name description price");

  if (!caregiver) {
    throw new ApiError(404, "Caregiver not found");
  }

  res.json(new ApiResponse(200, caregiver, "Caregiver details fetched"));
});

// @desc    Update caregiver profile or availability
// @route   PUT /api/caregivers/profile
// @access  Private (Caregiver)
const updateCaregiverProfile = asyncHandler(async (req, res) => {
  const caregiver = await Caregiver.findOne({ userId: req.user._id });

  if (!caregiver) {
    throw new ApiError(404, "Caregiver profile not found");
  }

  const updatedCaregiver = await Caregiver.findOneAndUpdate(
    { userId: req.user._id },
    req.body,
    { new: true, runValidators: true }
  );

  res.json(new ApiResponse(200, updatedCaregiver, "Caregiver profile updated"));
});

// @desc    Verify caregiver (Admin only)
// @route   PUT /api/caregivers/:id/verify
// @access  Private (Admin)
const verifyCaregiver = asyncHandler(async (req, res) => {
  const { status } = req.body; // 'verified' or 'rejected'

  if (!["verified", "rejected"].includes(status)) {
    throw new ApiError(400, "Invalid verification status");
  }

  const caregiver = await Caregiver.findByIdAndUpdate(
    req.params.id,
    { verificationStatus: status },
    { new: true }
  );

  if (!caregiver) {
    throw new ApiError(404, "Caregiver not found");
  }

  res.json(new ApiResponse(200, caregiver, `Caregiver ${status} successfully`));
});

export {
  createCaregiverProfile,
  getCaregivers,
  getCaregiverById,
  updateCaregiverProfile,
  verifyCaregiver,
};
