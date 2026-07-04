import mongoose from "mongoose";

const patientSchema = new mongoose.Schema(
  {
    familyId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    fullName: {
      type: String,
      required: [true, "Patient full name is required"],
      trim: true,
    },
    age: {
      type: Number,
      required: [true, "Patient age is required"],
    },
    gender: {
      type: String,
      enum: ["male", "female", "other"],
      required: true,
    },
    medicalNeeds: {
      type: String,
      required: [true, "Medical needs are required"],
    },
    address: {
      type: String,
      required: [true, "Address is required"],
    },
    emergencyContact: {
      name: String,
      phone: String,
      relationship: String,
    },
    medicalHistory: [String],
  },
  {
    timestamps: true,
  }
);

const Patient = mongoose.model("Patient", patientSchema);

export default Patient;
