import express from "express";
import {
  createPatient,
  getMyPatients,
  getPatientById,
  updatePatient,
} from "../controllers/patient.controller.js";
import { protect } from "../middleware/auth.middleware.js";

const router = express.Router();

router.route("/")
  .post(protect, createPatient)
  .get(protect, getMyPatients);

router.route("/:id")
  .get(protect, getPatientById)
  .put(protect, updatePatient);

export default router;
