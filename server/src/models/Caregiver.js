import mongoose from "mongoose";

const caregiverSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      unique: true,
    },
    specialization: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Service",
      },
    ],
    experienceYears: {
      type: Number,
      required: true,
    },
    qualifications: [String],
    bio: {
      type: String,
      trim: true,
    },
    availability: {
      type: Boolean,
      default: true,
    },
    serviceAreas: [String],
    verificationStatus: {
      type: String,
      enum: ["pending", "verified", "rejected"],
      default: "pending",
    },
    documents: [
      {
        name: String,
        url: String,
      },
    ],
    rating: {
      type: Number,
      default: 0,
    },
    totalReviews: {
      type: Number,
      default: 0,
    },
    earnings: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true,
  }
);

const Caregiver = mongoose.model("Caregiver", caregiverSchema);

export default Caregiver;
