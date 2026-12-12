// Load environment variables
require("dotenv").config();

const express = require("express");
const cors = require("cors");

// Database connection
const connectDB = require("./config/db");

// Routes
const authRoutes = require("./routes/authRoutes");

// Authentication Middleware
const { protect } = require("./middleware/authMiddleware");

const app = express();

// ===============================
// MIDDLEWARE
// ===============================

app.use(cors());
app.use(express.json());

// ===============================
// AUTHENTICATION ROUTES
// ===============================

app.use("/api/auth", authRoutes);

// ===============================
// HOME API
// ===============================

app.get("/", (req, res) => {
    res.status(200).json({
        success: true,
        message: "Welcome to OpsPilot API"
    });
});

// ===============================
// HEALTH CHECK API
// ===============================

app.get("/api/health", (req, res) => {
    res.status(200).json({
        success: true,
        status: "Healthy",
        application: "OpsPilot",
        database: "Connected",
        timestamp: new Date().toISOString()
    });
});

// ===============================
// PROTECTED API
// ===============================

app.get("/api/protected", protect, (req, res) => {
    res.status(200).json({
        success: true,
        message: "You have accessed a protected route!",
        userId: req.userId
    });
});

// ===============================
// SERVER STARTUP
// ===============================

const startServer = async () => {
    try {

        // Check JWT Secret
        if (!process.env.JWT_SECRET) {
            throw new Error("JWT_SECRET is missing in .env");
        }

        // Connect MongoDB
        await connectDB();

        const PORT = process.env.PORT || 5000;

        app.listen(PORT, () => {
            console.log(`OpsPilot server running on port ${PORT}`);
        });

    } catch (error) {
        console.error("Server startup failed:", error.message);
        process.exit(1);
    }
};

startServer();