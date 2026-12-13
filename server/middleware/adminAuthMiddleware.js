
const jwt = require("jsonwebtoken");
const { findUserById } = require("../models/userModel");

const protectAdmin = async (req, res, next) => {
    try {
        const token = req.cookies.adminToken;

        if (!token) {
            return res.status(401).json({
                success: false,
                message: "Admin authentication required",
            });
        }

        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        if (decoded.role !== "admin") {
            return res.status(403).json({
                success: false,
                message: "Admin access required",
            });
        }

        const user = await findUserById(decoded.id);

        if (!user || user.role !== "admin") {
            return res.status(403).json({
                success: false,
                message: "Administrator account not found",
            });
        }

        if (
            Number(decoded.tokenVersion ?? 0) !==
            Number(user.token_version ?? 0)
        ) {
            return res.status(401).json({
                success: false,
                message: "Your admin session has expired.",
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
        console.error("Admin authentication error:", error);

        return res.status(401).json({
            success: false,
            message: "Invalid or expired admin session",
        });
    }
};

module.exports = { protectAdmin };
