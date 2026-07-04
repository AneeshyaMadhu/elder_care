import mongoose from 'mongoose';

const hospitalSchema = new mongoose.Schema({
  name: { type: String, required: true },
  location: String,
  coordinates: {
    lat: Number,
    lng: Number
  },
  category: String,
  careType: String,
  discipline: String,
  address: String,
  state: String,
  district: String,
  pincode: String,
  contact: String,
  emergencyNum: String,
  ambulancePhone: String,
  bloodbankPhone: String,
  email: String,
  website: String,
  specialties: [String],
  facilities: [String],
  totalBeds: Number
}, { timestamps: true });

export default mongoose.model('Hospital', hospitalSchema);
