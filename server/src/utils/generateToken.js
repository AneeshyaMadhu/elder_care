import jwt from "jsonwebtoken";

const generateToken = (res, userId) => {
  const token = jwt.sign({ userId }, process.env.JWT_SECRET, {
    expiresIn: "30d",
  });

  const isDev = process.env.NODE_ENV === "development" || !process.env.NODE_ENV;

  res.cookie("jwt", token, {
    httpOnly: true,
    secure: !isDev, // Only secure in production (HTTPS)
    sameSite: "lax", // Better for local development
    maxAge: 30 * 24 * 60 * 60 * 1000,
    path: "/",
  });

  return token;
};

export default generateToken;
