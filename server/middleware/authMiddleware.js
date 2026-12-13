
const jwt = require("jsonwebtoken");
const { findUserById } = require("../models/userModel");

const protectCustomer = async (req, res, next) => {
    try {
        const token = req.cookies.customerToken;

        if (!token) {
            return res.status(401).json({
                success: false,
                message: "Customer authentication required",
            });
        }

        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        // Reject administrator tokens on customer routes.
        if (decoded.role === "admin") {
            return res.status(403).json({
                success: false,
                message: "Customer access required",
            });
        }

        const user = await findUserById(decoded.id);

        if (!user) {
            return res.status(401).json({
                success: false,
                message: "User account no longer exists",
            });
        }

        if (user.role === "admin") {
            return res.status(403).json({
                success: false,
                message: "Customer access required",
            });
        }

        if (
            Number(decoded.tokenVersion ?? 0) !==
            Number(user.token_version ?? 0)
        ) {
            return res.status(401).json({
                success: false,
                message: "Your customer session has expired.",
            });
        }

        if (user.status !== "active") {
            return res.status(403).json({
                success: false,
                message: `Account is ${user.status}`,
            });
        }

        req.user = user;
        next();

    } catch (error) {
        console.error("Customer authentication error:", error);

        return res.status(401).json({
            success: false,
            message: "Invalid or expired customer session",
        });
    }
};

// Optional customer authentication for guest-accessible routes.
const optionalProtect = async (req, res, next) => {
    try {
        const token = req.cookies.customerToken;

        if (!token) {
            return next();
        }

        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        if (decoded.role === "admin") {
            return res.status(403).json({
                success: false,
                message: "Customer access required",
            });
        }

        const user = await findUserById(decoded.id);

        if (!user || user.role === "admin") {
            return res.status(401).json({
                success: false,
                message: "Invalid customer session",
            });
        }

        if (
            Number(decoded.tokenVersion ?? 0) !==
            Number(user.token_version ?? 0)
        ) {
            return res.status(401).json({
                success: false,
                message: "Your customer session has expired.",
            });
        }

        if (user.status !== "active") {
            return res.status(403).json({
                success: false,
                message: `Account is ${user.status}`,
            });
        }

        req.user = user;
        next();

    } catch (error) {
        console.error("Optional customer authentication error:", error);

        return res.status(401).json({
            success: false,
            message: "Invalid or expired customer session",
        });
    }
};

module.exports = {
    protectCustomer,
    optionalProtect,
};
