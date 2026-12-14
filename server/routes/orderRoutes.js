
const express = require("express");

const {
    createNewOrder,
    getOrders,
    getMyOrders,
    getOrderById,
    getOrderByOrderNumber,
    changeOrderStatus,
    changePaymentStatus,
    removeOrder,
    getOrderStats,
    getRecentOrderList,
    createCheckoutOrder,
} = require("../controllers/orderController");

const { protectCustomer } = require("../middleware/authMiddleware");
const { protectAdmin } = require("../middleware/adminAuthMiddleware");

const router = express.Router();

/*
|--------------------------------------------------------------------------
| Admin Routes
|--------------------------------------------------------------------------
*/

router.get("/admin/statistics", protectAdmin, getOrderStats);

router.get("/admin/recent", protectAdmin, getRecentOrderList);

router.get("/admin/:id", protectAdmin, getOrderById);

router.get("/", protectAdmin, getOrders);

router.put("/:id/status", protectAdmin, changeOrderStatus);

router.put("/:id/payment-status", protectAdmin, changePaymentStatus);

router.delete("/:id", protectAdmin, removeOrder);



/*
|--------------------------------------------------------------------------
| Customer Routes
|--------------------------------------------------------------------------
*/

router.post("/checkout", protectCustomer, createCheckoutOrder);

router.post("/", protectCustomer, createNewOrder);

router.get("/my-orders", protectCustomer, getMyOrders);

router.get("/number/:orderNumber", protectCustomer, getOrderByOrderNumber);

router.get("/:id", protectCustomer, getOrderById);

module.exports = router;
