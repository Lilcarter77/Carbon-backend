const express = require("express");
const router = express.Router();
const authController = require("../controllers/auth.controller");

// OTP flow
router.post("/send-otp", authController.sendOtp);
router.post("/verify-otp", authController.verifyOtp);

// Registration & Login
router.post("/register", authController.register);
router.post("/login", authController.login);

// Forgot password flow
router.post("/forgot-password", authController.forgotPasswordOtp);
router.post("/verify-forgot-otp", authController.verifyForgotOtp);
router.post("/reset-password", authController.resetPassword);

module.exports = router;
