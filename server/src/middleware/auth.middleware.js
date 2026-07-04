import jwt from "jsonwebtoken";
import asyncHandler from "../utils/asyncHandler.js";
import ApiError from "../utils/ApiError.js";
import User from "../models/user.js";
import { isDbReady, findMemoryUserById } from "../utils/authStore.js";

const protect = asyncHandler(async (req, res, next) => {
  let token;

  token = req.cookies.jwt;

  if (token) {
    try {
      const decoded = jwt.verify(token, process.env.JWT_SECRET);

      const user = isDbReady()
        ? await User.findById(decoded.userId).select("-password")
        : await findMemoryUserById(decoded.userId);
      
      if (!user) {
        console.log("❌ Token valid, but User not found in database (likely DB wipe)");
        res.cookie("jwt", "", { httpOnly: true, expires: new Date(0) });
        throw new ApiError(401, "User no longer exists. Please log in again.");
      }

      req.user = user;
      next();
    } catch (error) {
      console.error("❌ Auth Middleware Error:", error.message);
      if (error instanceof ApiError) throw error;
      throw new ApiError(401, "Not authorized, token failed");
    }
  } else {
    throw new ApiError(401, "Not authorized, no token");
  }
});

export { protect };
