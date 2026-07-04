import asyncHandler from "../utils/asyncHandler.js";
import ApiError from "../utils/ApiError.js";
import ApiResponse from "../utils/ApiResponse.js";
import Patient from "../models/Patient.js";

// @desc    Create a new patient profile
// @route   POST /api/patients
// @access  Private (Family)
const createPatient = asyncHandler(async (req, res) => {
  console.log("-----------------------------------------");
  console.log("📥 INCOMING PATIENT DATA:", req.body);
  
  const { fullName, age, gender, medicalNeeds, address, emergencyContact, medicalHistory } = req.body;

  // 1. Validate mandatory fields
  if (!fullName || !age || !gender || !medicalNeeds || !address) {
    const missing = [];
    if (!fullName) missing.push("Name");
    if (!age) missing.push("Age");
    if (!gender) missing.push("Gender");
    if (!medicalNeeds) missing.push("Medical Needs");
    if (!address) missing.push("Address");
    
    console.log("❌ Validation failed: Missing", missing.join(", "));
    throw new ApiError(400, `Please provide: ${missing.join(", ")}`);
  }

  // 2. Validate User Session
  if (!req.user || !req.user._id) {
    console.log("❌ Auth failed: No user found in request");
    throw new ApiError(401, "Your session has expired. Please log in again.");
  }

  // 3. Role Check
  if (req.user.role !== 'family' && req.user.role !== 'admin') {
    console.log("❌ Role Error: Current role is", req.user.role);
    throw new ApiError(403, "Only Family accounts can create patient profiles. Please check your account type.");
  }

  try {
    // 4. Create Record
    const patient = await Patient.create({
      familyId: req.user._id,
      fullName: fullName.trim(),
      age: Number(age),
      gender: gender.toLowerCase(),
      medicalNeeds: medicalNeeds.trim(),
      address: address.trim(),
      emergencyContact: emergencyContact || {},
      medicalHistory: medicalHistory || [],
    });

    console.log("✅ SUCCESS: Patient created with ID", patient._id);
    console.log("-----------------------------------------");

    res.status(201).json(
      new ApiResponse(201, patient, "Profile created successfully")
    );
  } catch (error) {
    console.error("❌ DATABASE SAVE ERROR:", error.message);
    if (error.name === 'ValidationError') {
      const messages = Object.values(error.errors).map(val => val.message);
      throw new ApiError(400, messages.join(', '));
    }
    throw new ApiError(500, "Database error: " + error.message);
  }
});

// @desc    Get all patients for a family
const getMyPatients = asyncHandler(async (req, res) => {
  if (!req.user) throw new ApiError(401, "Not authorized");
  const patients = await Patient.find({ familyId: req.user._id }).sort("-createdAt");
  res.json(new ApiResponse(200, patients, "Patients fetched successfully"));
});

// @desc    Get patient by ID
const getPatientById = asyncHandler(async (req, res) => {
  const patient = await Patient.findById(req.params.id);
  if (!patient) throw new ApiError(404, "Patient not found");
  
  if (patient.familyId.toString() !== req.user._id.toString() && req.user.role !== 'admin' && req.user.role !== 'caregiver') {
    throw new ApiError(403, "Not authorized to view this patient");
  }
  res.json(new ApiResponse(200, patient, "Patient details fetched"));
});

// @desc    Update patient profile
const updatePatient = asyncHandler(async (req, res) => {
  let patient = await Patient.findById(req.params.id);
  if (!patient) throw new ApiError(404, "Patient not found");
  if (patient.familyId.toString() !== req.user._id.toString()) throw new ApiError(403, "Not authorized");

  patient = await Patient.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  });
  res.json(new ApiResponse(200, patient, "Patient profile updated"));
});

export { createPatient, getMyPatients, getPatientById, updatePatient };
