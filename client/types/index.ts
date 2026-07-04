export interface User {
  _id: string;
  fullName: string;
  email: string;
  phone: string;
  role: 'family' | 'caregiver' | 'admin';
  profileImage?: string;
  isVerified: boolean;
}

export interface Patient {
  _id: string;
  familyId: string;
  fullName: string;
  age: number;
  gender: 'male' | 'female' | 'other';
  medicalNeeds: string;
  address: string;
  emergencyContact: {
    name: string;
    phone: string;
    relationship: string;
  };
  medicalHistory: string[];
}

export interface Service {
  _id: string;
  name: string;
  description: string;
  price: number;
  duration: string;
  requiredQualification: string;
  image?: string;
  isActive: boolean;
}

export interface Caregiver {
  _id: string;
  userId: User | string;
  specialization: Service[] | string[];
  experienceYears: number;
  qualifications: string[];
  bio: string;
  availability: boolean;
  serviceAreas: string[];
  verificationStatus: 'pending' | 'verified' | 'rejected';
  rating: number;
  totalReviews: number;
}

export interface Booking {
  _id: string;
  familyId: string;
  patientId: Patient | string;
  caregiverId: Caregiver | string;
  serviceId: Service | string;
  schedule: {
    startDate: string;
    endDate: string;
    timeslot: string;
  };
  status: 'pending' | 'accepted' | 'rejected' | 'completed' | 'cancelled';
  totalAmount: number;
  paymentStatus: 'pending' | 'paid' | 'failed';
  careNotes?: string;
}

export interface CareLog {
  _id: string;
  bookingId: string;
  caregiverId: string | User;
  patientId: string | Patient;
  vitals: {
    bloodPressure?: string;
    temperature?: string;
    pulse?: string;
    sugarLevel?: string;
  };
  activities: string[];
  medicationsGiven: string[];
  notes: string;
  mood: 'happy' | 'neutral' | 'sad' | 'agitated' | 'resting';
  createdAt: string;
  updatedAt: string;
}
