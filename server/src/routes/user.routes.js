import express from "express";
import {
  getUsers,
  getUserById,
  updateUser,
  deleteUser,
} from "../controllers/user.controller.js";
import { protect } from "../middleware/auth.middleware.js";
import { admin } from "../middleware/role.middleware.js";

const router = express.Router();

router.route("/")
  .get(protect, admin, getUsers);

router.route("/:id")
  .get(protect, admin, getUserById)
  .put(protect, updateUser)
  .delete(protect, admin, deleteUser);

export default router;
