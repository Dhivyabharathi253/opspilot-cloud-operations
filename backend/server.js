
require("dotenv").config();

const express = require("express");
const cors = require("cors");

const connectDB = require("./config/db");

const authRoutes = require("./routes/authRoutes");
const opsRoutes = require("./routes/opsRoutes");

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
// OPERATIONS ROUTES
// All routes are protected by JWT
// ===============================

app.use("/api", opsRoutes);

// ===============================
// HOME API
// ===============================

app.get("/", (req, res) => {
    res.status(200).json({
        success: true,
        application: "OpsPilot",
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
        database:
            require("mongoose").connection.readyState === 1
                ? "Connected"
                : "Disconnected",
        timestamp: new Date().toISOString()
    });
});

// ===============================
// PROTECTED TEST API
// ===============================

app.get("/api/protected", protect, (req, res) => {
    res.status(200).json({
        success: true,
        message: "You have accessed a protected route!",
        userId: req.userId
    });
});

// ===============================
// 404 HANDLER
// ===============================

app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: "API endpoint not found"
    });
});

// ===============================
// ERROR HANDLER
// ===============================

const errorHandler = (error, req, res, next) => {
    console.error("API Error:", error);

    if (res.headersSent) {
        return next(error);
    }

    if (error.type === "entity.parse.failed" || error.status === 400) {
        return res.status(400).json({
            success: false,
            message: "Invalid request body"
        });
    }

    if (error.type === "entity.too.large" || error.status === 413) {
        return res.status(413).json({
            success: false,
            message: "Request body is too large"
        });
    }

    return res.status(500).json({
        success: false,
        message: "Internal server error"
    });
};

app.use(errorHandler);

// ===============================
// SERVER STARTUP
// ===============================

const startServer = async () => {
    try {
        if (!process.env.JWT_SECRET) {
            throw new Error("JWT_SECRET is missing in .env");
        }

        if (!process.env.MONGO_URI) {
            throw new Error("MONGO_URI is missing in .env");
        }

        await connectDB();

        const PORT = process.env.PORT || 5000;

        app.listen(PORT, () => {
            console.log("--------------------------------");
            console.log("       OpsPilot API Server");
            console.log("--------------------------------");
            console.log(`Server running on port ${PORT}`);
            console.log("MongoDB connection established");
            console.log("--------------------------------");
        });

    } catch (error) {
        console.error("Server startup failed:", error.message);
        process.exit(1);
    }
};

if (require.main === module) {
    startServer();
}

module.exports = { app, errorHandler, startServer };
