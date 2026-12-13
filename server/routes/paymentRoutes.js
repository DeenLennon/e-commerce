
const express = require("express");

const {
    initializePayment,
    verifyPayment,
} = require("../controllers/paymentController");

const {
    protectCustomer,
} = require("../middleware/authMiddleware");

const router = express.Router();

// Initialize a payment for the logged-in customer
router.post(
    "/initialize",
    protectCustomer,
    initializePayment
);

// Verify a payment belonging to the logged-in customer
router.get(
    "/verify/:reference",
    protectCustomer,
    verifyPayment
);

module.exports = router;
