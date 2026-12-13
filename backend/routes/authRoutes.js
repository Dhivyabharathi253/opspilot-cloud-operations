const express = require("express");

const router = express.Router();

const {
    registerUser,
    loginUser
} = require("../controllers/authController");
const createLoginRateLimiter = require("../middleware/loginRateLimiter");

const loginRateLimiter = createLoginRateLimiter();

router.post("/register", registerUser);

router.post("/login", loginRateLimiter, loginUser);

module.exports = router;