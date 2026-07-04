import asyncHandler from "../utils/asyncHandler.js";
import ApiError from "../utils/ApiError.js";
import ApiResponse from "../utils/ApiResponse.js";
import Service from "../models/Service.js";

// @desc    Create a new service
// @route   POST /api/services
// @access  Private (Admin)
const createService = asyncHandler(async (req, res) => {
  const { name, description, price, duration, requiredQualification } = req.body;

  const serviceExists = await Service.findOne({ name });

  if (serviceExists) {
    throw new ApiError(400, "Service already exists");
  }

  const service = await Service.create({
    name,
    description,
    price,
    duration,
    requiredQualification,
  });

  res.status(201).json(new ApiResponse(201, service, "Service created successfully"));
});

// @desc    Get all services
// @route   GET /api/services
// @access  Public
const getServices = asyncHandler(async (req, res) => {
  const services = await Service.find({ isActive: true });
  res.json(new ApiResponse(200, services, "Services fetched successfully"));
});

// @desc    Get service by ID
// @route   GET /api/services/:id
// @access  Public
const getServiceById = asyncHandler(async (req, res) => {
  const service = await Service.findById(req.params.id);

  if (!service) {
    throw new ApiError(404, "Service not found");
  }

  res.json(new ApiResponse(200, service, "Service details fetched"));
});

// @desc    Update service
// @route   PUT /api/services/:id
// @access  Private (Admin)
const updateService = asyncHandler(async (req, res) => {
  let service = await Service.findById(req.params.id);

  if (!service) {
    throw new ApiError(404, "Service not found");
  }

  service = await Service.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  });

  res.json(new ApiResponse(200, service, "Service updated successfully"));
});

// @desc    Delete service (soft delete/deactivate)
// @route   DELETE /api/services/:id
// @access  Private (Admin)
const deleteService = asyncHandler(async (req, res) => {
  const service = await Service.findById(req.params.id);

  if (!service) {
    throw new ApiError(404, "Service not found");
  }

  service.isActive = false;
  await service.save();

  res.json(new ApiResponse(200, {}, "Service deactivated successfully"));
});

export {
  createService,
  getServices,
  getServiceById,
  updateService,
  deleteService,
};
