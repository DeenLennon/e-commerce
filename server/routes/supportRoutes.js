
const express = require("express");

const {
    protectCustomer,
    optionalProtect,
} = require("../middleware/authMiddleware");

const {
    trackOrder,
    submitContactMessage,
    getMySupportMessages,
    getMySupportMessageById,
} = require("../controllers/supportController");

const router = express.Router();

// Public: Track an order using order number and email
router.post("/track-order", trackOrder);

// Public: Guests can submit messages.
// Logged-in customers have their messages linked to their accounts.
router.post(
    "/contact",
    optionalProtect,
    submitContactMessage
);

// Customer: Get personal support messages
router.get(
    "/my-messages",
    protectCustomer,
    getMySupportMessages
);

// Customer: Get a specific personal support message
router.get(
    "/my-messages/:id",
    protectCustomer,
    getMySupportMessageById
);

module.exports = router;
