
const express = require("express");

const {
    getProductImages,
    uploadProductImage,
    setPrimaryProductImage,
    updateProductImageOrder,
    deleteProductImage,
} = require("../controllers/productImageController");

const {
    uploadProductImage: uploadProductImageMiddleware,
} = require("../middleware/uploadMiddleware");

const {
    protectAdmin,
} = require("../middleware/adminAuthMiddleware");

const router = express.Router();

/*
|--------------------------------------------------------------------------
| Public
|--------------------------------------------------------------------------
*/

router.get(
    "/products/:productId/images",
    getProductImages
);

/*
|--------------------------------------------------------------------------
| Admin
|--------------------------------------------------------------------------
*/

// Upload multiple product images
router.post(
    "/products/:productId/images",
    protectAdmin,
    uploadProductImageMiddleware.array("images", 10),
    uploadProductImage
);

// Set primary image
router.put(
    "/products/:productId/images/:imageId/primary",
    protectAdmin,
    setPrimaryProductImage
);

// Update image order
router.put(
    "/products/:productId/images/:imageId/order",
    protectAdmin,
    updateProductImageOrder
);

// Delete product image
router.delete(
    "/products/:productId/images/:imageId",
    protectAdmin,
    deleteProductImage
);

module.exports = router;
