import mongoose from "mongoose";

const connectDB = async () => {
  if (mongoose.connection.readyState === 1) {
    return mongoose.connection;
  }

  const uri = process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/eldercare";

  try {
    const conn = await mongoose.connect(uri, {
      maxPoolSize: 10,
      serverSelectionTimeoutMS: 5000,
      connectTimeoutMS: 5000,
    });

    console.log('✅ MongoDB Connected Successfully');
    console.log(`📂 Database : ${conn.connection.name}`);
    console.log(`🌍 Host     : ${conn.connection.host}`);
    return conn;
  } catch (error) {
    console.error(`❌ MongoDB Connection Failed for ${uri}`);
    console.error(error && error.message ? error.message : error);
    return null;
  }
};

export default connectDB;
