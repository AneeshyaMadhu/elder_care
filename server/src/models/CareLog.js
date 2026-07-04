import mongoose from 'mongoose';

const careLogSchema = new mongoose.Schema({
  bookingId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Booking',
    required: true,
    index: true
  },
  caregiverId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    index: true
  },
  patientId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Patient',
    required: true,
    index: true
  },
  vitals: {
    bloodPressure: String,
    temperature: String,
    pulse: String,
    sugarLevel: String
  },
  activities: [String],
  medicationsGiven: [String],
  notes: String,
  mood: {
    type: String,
    enum: ['happy', 'neutral', 'sad', 'agitated', 'resting'],
    default: 'neutral'
  }
}, { timestamps: true });

// Index for getting latest logs first
careLogSchema.index({ createdAt: -1 });

export default mongoose.model('CareLog', careLogSchema);
