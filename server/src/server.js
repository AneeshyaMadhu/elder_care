import dotenv from "dotenv";
dotenv.config();

// Added by chan 
console.log("JWT_SECRET =", process.env.JWT_SECRET);
console.log("NODE_ENV =", process.env.NODE_ENV);


import app from "./app.js";
import connectDB from "./config/db.js";

const PORT = process.env.PORT || 5000;

// Connect to DB first, then start listening. This avoids mongoose buffering
// operations (e.g. Model.findOne) while the app is running without DB.
const start = async () => {
  try {
    const db = await connectDB();
    if (!db) {
      console.warn('⚠️ Starting server without a database connection. Health checks will still work.');
    }

    app.listen(PORT, '0.0.0.0', () => {
      console.log(`🚀 Server listening on http://0.0.0.0:${PORT}`);
    });
  } catch (err) {
    console.error('❌ Failed to start server:', err.message || err);
    process.exit(1);
  }
};

start();

// process.on('unhandledRejection', (err) => {
//   console.error(`Error: ${err.message}`);

process.on("unhandledRejection", (err) => {
  console.error(err);
});
