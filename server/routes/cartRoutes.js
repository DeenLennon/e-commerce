
const express = require("express");

const {
    getCart,
    addItemToCart,
    updateItemInCart,
    removeItemFromCart,
    clearUserCart,
} = require("../controllers/cartController");

const {
    protectCustomer,
} = require("../middleware/authMiddleware");

const router = express.Router();

// Get current customer's cart
router.get("/", protectCustomer, getCart);

// Add product to cart
router.post("/items", protectCustomer, addItemToCart);

// Update product quantity
router.put("/items/:productId", protectCustomer, updateItemInCart);

// Remove product
router.delete("/items/:productId", protectCustomer, removeItemFromCart);

// Clear entire cart
router.delete("/", protectCustomer, clearUserCart);

module.exports = router;
