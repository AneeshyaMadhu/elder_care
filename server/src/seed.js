import mongoose from 'mongoose';
import dotenv from 'dotenv';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import Service from './models/Service.js';
import User from './models/user.js';
import Caregiver from './models/Caregiver.js';
import Patient from './models/Patient.js';
import Booking from './models/Booking.js';
import Hospital from './models/Hospital.js';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const parseCSVLine = (line) => {
  const result = [];
  let cell = '';
  let inQuotes = false;
  for (let i = 0; i < line.length; i++) {
    const char = line[i];
    if (char === '"') {
      inQuotes = !inQuotes;
    } else if (char === ',' && !inQuotes) {
      result.push(cell.trim());
      cell = '';
    } else {
      cell += char;
    }
  }
  result.push(cell.trim());
  return result;
};

const seedData = async () => {
  try {
    console.log('🔗 Attempting to connect to MongoDB...');
    console.log('URI:', process.env.MONGODB_URI.replace(/:([^@]+)@/, ':****@')); // Log URI without password
    
    await mongoose.connect(process.env.MONGODB_URI, {
      maxPoolSize: 10,
      serverSelectionTimeoutMS: 5000,
      connectTimeoutMS: 5000,
    });
    console.log('🚀 Connected to MongoDB successfully.');

    // 1. Clear All Collections
    console.log('🧹 Clearing existing data...');
    await Promise.all([
      Service.deleteMany({}),
      User.deleteMany({}),
      Caregiver.deleteMany({}),
      Patient.deleteMany({}),
      Booking.deleteMany({}),
      Hospital.deleteMany({})
    ]);
    console.log('✨ Database cleared.');

    // 2. Seed Hospitals from CSV
    const csvPath = path.join(__dirname, 'data', 'hospital_directory.csv');
    if (fs.existsSync(csvPath)) {
      const csvData = fs.readFileSync(csvPath, 'utf-8');
      const lines = csvData.split(/\r?\n/);
      const headers = parseCSVLine(lines[0]);
      
      const hospitalDocs = lines.slice(1)
        .filter(line => line.trim())
        .map(line => {
          const values = parseCSVLine(line);
          const data = {};
          headers.forEach((header, index) => {
            data[header] = values[index];
          });

          let lat = 0, lng = 0;
          if (data.Location_Coordinates) {
            const coords = data.Location_Coordinates.split(',');
            lat = parseFloat(coords[0]) || 0;
            lng = parseFloat(coords[1]) || 0;
          }

          return {
            name: data.Hospital_Name,
            location: data.Location,
            coordinates: { lat, lng },
            category: data.Hospital_Category,
            careType: data.Hospital_Care_Type,
            discipline: data.Discipline_Systems_of_Medicine,
            address: data.Address_Original_First_Line,
            state: data.State,
            district: data.District,
            pincode: data.Pincode,
            contact: data.Telephone !== '0' ? data.Telephone : data.Mobile_Number,
            emergencyNum: data.Emergency_Num,
            ambulancePhone: data.Ambulance_Phone_No,
            bloodbankPhone: data.Bloodbank_Phone_No,
            email: data.Hospital_Primary_Email_Id !== '0' ? data.Hospital_Primary_Email_Id : null,
            website: data.Website !== '0' ? data.Website : null,
            specialties: data.Specialties !== '0' ? data.Specialties.split(/[\n,]+/).map(s => s.trim()) : [],
            facilities: data.Facilities !== '0' ? data.Facilities.split(/[\n,]+/).map(f => f.trim()) : [],
            totalBeds: parseInt(data.Total_Num_Beds) || 0
          };
        });

      await Hospital.insertMany(hospitalDocs);
      console.log(`🏥 Seeded ${hospitalDocs.length} hospitals.`);
    }

    // 3. Create Services
    const services = await Service.insertMany([
      {
        name: 'Nursing Care',
        description: 'Post-operative care, wound dressing, and medical monitoring.',
        price: 1500,
        duration: 'per visit',
        requiredQualification: 'B.Sc Nursing'
      },
      {
        name: 'Physiotherapy',
        description: 'Geriatric rehabilitation and mobility exercises.',
        price: 1200,
        duration: 'per session',
        requiredQualification: 'BPT'
      }
    ]);
    console.log('✅ Services created.');

    // 4. Create Users
    console.log('👤 Creating demo users...');
    const familyUser = await User.create({
      fullName: 'John Wilson (Family)',
      email: 'family@demo.com',
      phone: '1234567890',
      password: 'password123',
      role: 'family'
    });

    const caregiverUser = await User.create({
      fullName: 'Dr. Sarah Wilson (Caregiver)',
      email: 'caregiver@demo.com',
      phone: '9876543210',
      password: 'password123',
      role: 'caregiver',
      isVerified: true
    });

    // 5. Create Patient & Caregiver Profile
    const patient = await Patient.create({
      familyId: familyUser._id,
      fullName: 'Robert Wilson (Senior)',
      age: 75,
      gender: 'male',
      medicalNeeds: 'Requires daily physiotherapy and BP monitoring.',
      address: '456 Garden Street, Mumbai',
      emergencyContact: { name: 'John Wilson', phone: '1234567890', relationship: 'Son' }
    });

    const caregiverProfile = await Caregiver.create({
      userId: caregiverUser._id,
      specialization: [services[0]._id, services[1]._id],
      experienceYears: 8,
      qualifications: ['B.Sc Nursing', 'Licensed PT'],
      bio: 'Dedicated healthcare professional specializing in senior home care.',
      availability: true,
      serviceAreas: ['Mumbai'],
      verificationStatus: 'verified',
      rating: 4.9,
      totalReviews: 15
    });

    // 6. Create Bookings
    await Booking.insertMany([
      {
        familyId: familyUser._id,
        patientId: patient._id,
        caregiverId: caregiverProfile._id,
        serviceId: services[0]._id,
        schedule: { startDate: new Date(), timeslot: 'Morning (8 AM - 12 PM)', endDate: new Date() },
        status: 'pending',
        totalAmount: 1500,
        paymentStatus: 'pending'
      }
    ]);

    console.log('✅ SEEDING COMPLETE!');
    process.exit(0);
  } catch (error) {
    console.error('❌ SEEDING FAILED');
    console.error('Error Name:', error.name);
    console.error('Error Message:', error.message);
    if (process.env.MONGODB_URI?.includes('mongodb+srv://')) {
      console.error('Atlas Hint: your current IP may not be whitelisted for this Atlas cluster.');
      console.error('Add your IP to Network Access in MongoDB Atlas or use a locally accessible URI.');
      console.error('See https://www.mongodb.com/docs/atlas/security-whitelist/');
    }
    if (error.stack) console.error('Stack Trace:', error.stack);
    process.exit(1);
  }
};

seedData();
