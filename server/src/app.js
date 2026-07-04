import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import mongoose from "mongoose";
import { errorHandler } from "./middleware/error.middleware.js";

import authRoutes from "./routes/auth.routes.js";
import userRoutes from "./routes/user.routes.js";
import patientRoutes from "./routes/patient.routes.js";
import serviceRoutes from "./routes/service.routes.js";
import caregiverRoutes from "./routes/caregiver.routes.js";
import bookingRoutes from "./routes/booking.routes.js";
import hospitalRoutes from "./routes/hospital.routes.js";
import careLogRoutes from "./routes/careLog.routes.js";

const app = express();

app.disable("x-powered-by");
app.set("trust proxy", 1);

// Simplified CORS for better compatibility
app.use(cors({
    origin: (origin, callback) => {
        const allowedOrigins = [
            "http://localhost:3000",
            "http://127.0.0.1:3000",
            process.env.CORS_ORIGIN,
            process.env.CLIENT_URL,
        ].filter(Boolean);

        if (!origin || allowedOrigins.includes(origin)) {
            callback(null, true);
        } else {
            callback(new Error("Not allowed by CORS"));
        }
    },
    credentials: true,
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
}));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

// Debug logger
app.use((req, res, next) => {
    console.log(`[${new Date().toLocaleTimeString()}] ${req.method} ${req.url}`);
    next();
});

// Connectivity Test Route
app.get("/api/ping", (req, res) => {
    res.json({ success: true, message: "pong" });
});

app.get("/health", (req, res) => {
    res.json({
        success: true,
        message: "ElderCare API healthy",
        database: mongoose.connection.readyState === 1 ? "connected" : "disconnected"
    });
});

// Health Check
app.get("/", (req, res) => {
    res.json({
        success: true,
        message: "🚑 ElderCare API Running"
    });
});

app.use((req, res, next) => {
    const isDbReady = mongoose.connection.readyState === 1;
    const isHealthRoute = req.path === "/health" || req.path === "/" || req.path === "/api/ping";

    if (isDbReady || isHealthRoute) {
        return next();
    }

    return res.status(503).json({
        success: false,
        message: "Database temporarily unavailable. Please try again shortly."
    });
});

// API Routes
app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);
app.use("/api/patients", patientRoutes);
app.use("/api/services", serviceRoutes);
app.use("/api/caregivers", caregiverRoutes);
app.use("/api/bookings", bookingRoutes);
app.use("/api/hospitals", hospitalRoutes);
app.use("/api/care-logs", careLogRoutes);

// Error Middleware
app.use(errorHandler);

export default app;
