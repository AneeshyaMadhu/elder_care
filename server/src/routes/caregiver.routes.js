import express from "express";
import {
  createCaregiverProfile,
  getCaregivers,
  getCaregiverById,
  updateCaregiverProfile,
  verifyCaregiver,
} from "../controllers/caregiver.controller.js";
import { protect } from "../middleware/auth.middleware.js";
import { admin, caregiver } from "../middleware/role.middleware.js";

const router = express.Router();

router.route("/")
  .get(getCaregivers)
  .post(protect, caregiver, createCaregiverProfile);

router.route("/profile")
  .put(protect, caregiver, updateCaregiverProfile);

router.route("/:id")
  .get(getCaregiverById);

router.route("/:id/verify")
  .put(protect, admin, verifyCaregiver);

export default router;
