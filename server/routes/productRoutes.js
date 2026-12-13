
const express = require("express");

const {
    getProducts,
    getAdminProducts,
    getProductById,
    getProductBySlug,
    createNewProduct,
    updateExistingProduct,
    deleteExistingProduct,
} = require("../controllers/productController");

const {
    protectAdmin,
} = require("../middleware/adminAuthMiddleware");

const {
    uploadProductImage,
} = require("../middleware/uploadMiddleware");

const router = express.Router();

// ============================================================
// PUBLIC ROUTES
// ============================================================

router.get("/", getProducts);

router.get("/slug/:slug", getProductBySlug);

// ============================================================
// ADMIN ROUTES
// ============================================================

// Get all products, including inactive and out-of-stock products
router.get(
    "/admin",
    protectAdmin,
    getAdminProducts
);

// Create product with multiple images
router.post(
    "/",
    protectAdmin,
    uploadProductImage.array("images", 10),
    createNewProduct
);

// Update product
router.put(
    "/:id",
    protectAdmin,
    updateExistingProduct
);

// Delete product
router.delete(
    "/:id",
    protectAdmin,
    deleteExistingProduct
);

// ============================================================
// PUBLIC PRODUCT DETAILS
// Keep this route LAST
// ============================================================

router.get(
    "/:id",
    getProductById
);

module.exports = router;
