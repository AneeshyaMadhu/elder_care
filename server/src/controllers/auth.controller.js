import asyncHandler from "../utils/asyncHandler.js";
import ApiError from "../utils/ApiError.js";
import ApiResponse from "../utils/ApiResponse.js";
import User from "../models/user.js";
import generateToken from "../utils/generateToken.js";
import { isDbReady, createMemoryUser, findMemoryUser, findMemoryUserById, compareMemoryPassword } from "../utils/authStore.js";

// @desc    Register user
// @route   POST /api/auth/register
// @access  Public
const registerUser = asyncHandler(async (req, res) => {
  const { fullName, email, phone, password, role } = req.body;

  if (!fullName || !email || !phone || !password) {
    throw new ApiError(400, "Please provide full name, email, phone, and password");
  }

  const existingUser = isDbReady()
    ? await User.findOne({ $or: [{ email }, { phone }] })
    : await findMemoryUser({ $or: [{ email }, { phone }] });

  if (existingUser) {
    throw new ApiError(400, "User with this email or phone already exists");
  }

  const user = isDbReady()
    ? await User.create({
        fullName,
        email,
        phone,
        password,
        role: role || "family",
      })
    : await createMemoryUser({
        fullName,
        email,
        phone,
        password,
        role: role || "family",
      });

  if (user) {
    generateToken(res, user._id);

    res.status(201).json(
      new ApiResponse(
        201,
        {
          _id: user._id,
          fullName: user.fullName,
          email: user.email,
          role: user.role,
        },
        "User registered successfully"
      )
    );
  } else {
    throw new ApiError(400, "Invalid user data");
  }
});

// @desc    Auth user & get token
// @route   POST /api/auth/login
// @access  Public
const loginUser = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  console.log(`🔑 Login attempt for: ${email}`);
  const user = isDbReady()
    ? await User.findOne({ email })
    : await findMemoryUser({ email });

  if (!user) {
    console.log("❌ User not found");
    throw new ApiError(401, "Invalid email or password");
  }

  const isMatch = isDbReady()
    ? await user.matchPassword(password)
    : await compareMemoryPassword(user, password);

  console.log(`Password match result: ${isMatch}`);

  if (isMatch) {
    generateToken(res, user._id);

    res.json(
      new ApiResponse(
        200,
        {
          _id: user._id,
          fullName: user.fullName,
          email: user.email,
          role: user.role,
        },
        "Login successful"
      )
    );
  } else {
    console.log("❌ Password does not match");
    throw new ApiError(401, "Invalid email or password");
  }
});

// @desc    Logout user / clear cookie
// @route   POST /api/auth/logout
// @access  Public
const logoutUser = (req, res) => {
  res.cookie("jwt", "", {
    httpOnly: true,
    expires: new Date(0),
  });
  res.status(200).json(new ApiResponse(200, {}, "Logged out successfully"));
};

// @desc    Get user profile
// @route   GET /api/auth/profile
// @access  Private
const getUserProfile = asyncHandler(async (req, res) => {
  const user = isDbReady()
    ? await User.findById(req.user._id).select("-password")
    : await findMemoryUserById(req.user._id);

  if (user) {
    const safeUser = { ...user };
    delete safeUser.password;
    res.json(new ApiResponse(200, safeUser, "User profile fetched"));
  } else {
    throw new ApiError(404, "User not found");
  }
});

export { registerUser, loginUser, logoutUser, getUserProfile };
