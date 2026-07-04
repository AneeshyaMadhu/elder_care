import ApiError from "../utils/ApiError.js";

const admin = (req, res, next) => {
  if (req.user && req.user.role === "admin") {
    next();
  } else {
    throw new ApiError(403, "Not authorized as an admin");
  }
};

const caregiver = (req, res, next) => {
  if (req.user && req.user.role === "caregiver") {
    next();
  } else {
    throw new ApiError(403, "Not authorized as a caregiver");
  }
};

const family = (req, res, next) => {
  if (req.user && req.user.role === "family") {
    next();
  } else {
    throw new ApiError(403, "Not authorized as family");
  }
};

export { admin, caregiver, family };
