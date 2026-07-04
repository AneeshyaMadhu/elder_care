import mongoose from 'mongoose';
import dotenv from 'dotenv';
dotenv.config();

console.log('Testing connection to:', process.env.MONGODB_URI.split('@')[1]);

mongoose.connect(process.env.MONGODB_URI, {
  maxPoolSize: 10,
  serverSelectionTimeoutMS: 5000,
  connectTimeoutMS: 5000,
})
  .then(() => {
    console.log('✅ SUCCESS: Database connected!');
    process.exit(0);
  })
  .catch(err => {
    console.error('❌ FAILED: Connection error details below:');
    console.error('Error Name:', err.name);
    console.error('Error Message:', err.message);
    if (process.env.MONGODB_URI?.includes('mongodb+srv://')) {
      console.error('Atlas Hint: your current IP may not be whitelisted for this Atlas cluster.');
      console.error('Add your IP to Network Access in MongoDB Atlas or use a locally accessible URI.');
      console.error('See https://www.mongodb.com/docs/atlas/security-whitelist/');
    }
    process.exit(1);
  });
