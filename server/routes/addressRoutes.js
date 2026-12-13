
const express = require("express");

const {
    getMyAddresses,
    getMyAddress,
    createMyAddress,
    updateMyAddress,
    setDefaultMyAddress,
    deleteMyAddress,
} = require("../controllers/addressController");

const {
    protectCustomer,
} = require("../middleware/authMiddleware");

const router = express.Router();

// Get all addresses belonging to the logged-in customer
router.get("/", protectCustomer, getMyAddresses);

// Get a specific customer address
router.get("/:id", protectCustomer, getMyAddress);

// Create a new address
router.post("/", protectCustomer, createMyAddress);

// Update an existing address
router.put("/:id", protectCustomer, updateMyAddress);

// Set an address as the default address
router.put("/:id/default", protectCustomer, setDefaultMyAddress);

// Delete an address
router.delete("/:id", protectCustomer, deleteMyAddress);

module.exports = router;
