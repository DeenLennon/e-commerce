
const express = require("express");

const {
    getCategories,
    getCategoryBySlug,
    getCategoryById,
    createNewCategory,
    updateExistingCategory,
    deleteExistingCategory,
} = require("../controllers/categoryController");

const {
    protectAdmin,
} = require("../middleware/adminAuthMiddleware");

const router = express.Router();

// Public category routes
router.get("/", getCategories);
router.get("/slug/:slug", getCategoryBySlug);
router.get("/:id", getCategoryById);

// Admin category management
router.post(
    "/",
    protectAdmin,
    createNewCategory
);

router.put(
    "/:id",
    protectAdmin,
    updateExistingCategory
);

router.delete(
    "/:id",
    protectAdmin,
    deleteExistingCategory
);

module.exports = router;
