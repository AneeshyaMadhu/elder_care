import express from "express";
import {
  createBooking,
  getMyBookings,
  getBookingById,
  updateBookingStatus,
} from "../controllers/booking.controller.js";
import { protect } from "../middleware/auth.middleware.js";

const router = express.Router();

router.route("/")
  .post(protect, createBooking)
  .get(protect, getMyBookings);

router.route("/:id")
  .get(protect, getBookingById);

router.route("/:id/status")
  .put(protect, updateBookingStatus);

export default router;
