
const express = require("express");

const {
    adminLogin,
    adminGetMe,
    adminLogout,
    adminForgotPassword,
    adminResetPassword,
} = require("../controllers/adminAuthController");

const {
    forgotPasswordLimiter,
    resetPasswordLimiter,
} = require("../middleware/authRateLimit");

const { protectAdmin } = require("../middleware/adminAuthMiddleware");

const {
    getSupportMessages,
    getSupportMessageById,
    updateSupportMessageStatus,
    replyToSupportMessage,
    deleteSupportMessage,
} = require("../controllers/supportController");

const {
    getDashboardStats,
    getCustomers,
    createCustomer,
    globalAdminSearch
} = require("../controllers/adminController");

const {
    getAdminProfile,
    updateAdminProfile,
    changeAdminPassword,
} = require("../controllers/adminSettingsController");

const {
    getNotifications,
    markNotificationAsRead,
    markAllNotificationsAsRead,
    clearNotifications,
} = require("../controllers/notificationController");

const router = express.Router();

// ADMIN AUTHENTICATION
router.post("/login", adminLogin);
router.get("/me", protectAdmin, adminGetMe);
router.post("/logout", adminLogout);

router.post(
    "/forgot-password",
    forgotPasswordLimiter,
    adminForgotPassword
);

router.post(
    "/reset-password",
    resetPasswordLimiter,
    adminResetPassword
);

// DASHBOARD
router.get("/dashboard", protectAdmin, getDashboardStats);
router.get("/search", protectAdmin, globalAdminSearch);

// CUSTOMERS
router.get("/customers", protectAdmin, getCustomers);
router.post("/customers", protectAdmin, createCustomer);

// ADMIN SETTINGS
router.get("/settings/profile", protectAdmin, getAdminProfile);
router.put("/settings/profile", protectAdmin, updateAdminProfile);
router.put("/settings/password", protectAdmin, changeAdminPassword);

// NOTIFICATIONS
router.get("/notifications", protectAdmin, getNotifications);

router.patch(
    "/notifications/read-all",
    protectAdmin,
    markAllNotificationsAsRead
);

router.patch(
    "/notifications/:id/read",
    protectAdmin,
    markNotificationAsRead
);

router.delete(
    "/notifications",
    protectAdmin,
    clearNotifications
);

// ADMIN TEST
router.get("/test", protectAdmin, (req, res) => {
    res.json({
        success: true,
        message: "Admin authorization successful",
        user: {
            id: req.user.id,
            email: req.user.email,
            role: req.user.role,
        },
    });
});

// SUPPORT MESSAGES
router.get("/support-messages", protectAdmin, getSupportMessages);

router.get(
    "/support-messages/:id",
    protectAdmin,
    getSupportMessageById
);

router.patch(
    "/support-messages/:id/status",
    protectAdmin,
    updateSupportMessageStatus
);

router.post(
    "/support-messages/:id/reply",
    protectAdmin,
    replyToSupportMessage
);

router.delete(
    "/support-messages/:id",
    protectAdmin,
    deleteSupportMessage
);

module.exports = router;
