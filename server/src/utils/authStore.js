import crypto from "crypto";
import bcrypt from "bcrypt";
import mongoose from "mongoose";

const memoryUsers = [];

const isDbReady = () => mongoose.connection.readyState === 1;

const getMemoryUser = (query = {}) => {
  if (!query || Object.keys(query).length === 0) {
    return null;
  }

  if (query._id) {
    return memoryUsers.find((user) => user._id === query._id) || null;
  }

  if (query.email) {
    return memoryUsers.find((user) => user.email === query.email) || null;
  }

  if (query.phone) {
    return memoryUsers.find((user) => user.phone === query.phone) || null;
  }

  if (query.$or) {
    return memoryUsers.find((user) => query.$or.some((condition) => {
      if (condition.email) return user.email === condition.email;
      if (condition.phone) return user.phone === condition.phone;
      return false;
    })) || null;
  }

  return null;
};

const createMemoryUser = async ({ fullName, email, phone, password, role = "family" }) => {
  const hashedPassword = await bcrypt.hash(password, 10);
  const user = {
    _id: `memory_${crypto.randomBytes(6).toString("hex")}`,
    fullName,
    email,
    phone,
    password: hashedPassword,
    role,
    profileImage: "",
    isVerified: false,
    createdAt: new Date(),
    updatedAt: new Date(),
  };

  memoryUsers.push(user);
  return user;
};

const findMemoryUser = async (query) => getMemoryUser(query);

const findMemoryUserById = async (id) => getMemoryUser({ _id: id });

const compareMemoryPassword = async (user, enteredPassword) => {
  return bcrypt.compare(enteredPassword, user.password);
};

export { isDbReady, createMemoryUser, findMemoryUser, findMemoryUserById, compareMemoryPassword };
