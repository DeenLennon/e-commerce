
const express = require("express");

const {
    register,
    login,
    getMe,
    logout,
    forgotPassword,
    resetPassword,
} = require("../controllers/authController");

const { protectCustomer } = require("../middleware/authMiddleware");

const {
    forgotPasswordLimiter,
    resetPasswordLimiter,
} = require("../middleware/authRateLimit");

const router = express.Router();

router.post("/register", register);
router.post("/login", login);
router.get("/me", protectCustomer, getMe);
router.post("/logout", logout);

router.post(
    "/forgot-password",
    forgotPasswordLimiter,
    forgotPassword
);

router.post(
    "/reset-password",
    resetPasswordLimiter,
    resetPassword
);

module.exports = router;
