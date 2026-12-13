

const crypto = require("crypto");
const bcrypt = require("bcryptjs");

const pool = require("../config/db");
const { sendEmail } = require("../config/email");


const { findUserByEmail } = require("../models/userModel");
const generateToken = require("../utils/generateToken");

const adminLogin = async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                success: false,
                message: "Email and password are required",
            });
        }

        const normalizedEmail = email.trim().toLowerCase();

        const user = await findUserByEmail(normalizedEmail);

        if (!user || user.role !== "admin") {
            return res.status(401).json({
                success: false,
                message: "Invalid administrator credentials",
            });
        }

        if (user.status !== "active") {
            return res.status(403).json({
                success: false,
                message: `Account is ${user.status}`,
            });
        }

        const passwordMatches = await bcrypt.compare(
            password,
            user.password_hash
        );

        if (!passwordMatches) {
            return res.status(401).json({
                success: false,
                message: "Invalid administrator credentials",
            });
        }

        const token = generateToken(user);

        res.cookie("adminToken", token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite:
                process.env.NODE_ENV === "production" ? "none" : "lax",
            maxAge: 24 * 60 * 60 * 1000,
        });

        return res.status(200).json({
            success: true,
            message: "Administrator login successful",
            user: {
                id: user.id,
                first_name: user.first_name,
                last_name: user.last_name,
                email: user.email,
                phone: user.phone,
                role: user.role,
                status: user.status,
            },
        });

    } catch (error) {
        console.error("Admin login error:", error);

        return res.status(500).json({
            success: false,
            message: "Administrator login failed",
        });
    }
};

const adminGetMe = async (req, res) => {
    return res.status(200).json({
        success: true,
        user: {
            id: req.user.id,
            first_name: req.user.first_name,
            last_name: req.user.last_name,
            email: req.user.email,
            phone: req.user.phone,
            role: req.user.role,
            status: req.user.status,
        },
    });
};

const adminLogout = async (req, res) => {
    res.clearCookie("adminToken", {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite:
            process.env.NODE_ENV === "production" ? "none" : "lax",
    });

    return res.status(200).json({
        success: true,
        message: "Administrator logout successful",
    });
};

const adminForgotPassword = async (req, res) => {
    try {
        const email = String(req.body.email || "")
            .trim()
            .toLowerCase();

        if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            return res.status(400).json({
                success: false,
                message: "Please provide a valid email address.",
            });
        }

        const user = await findUserByEmail(email);

        // Never reveal whether an administrator account exists.
        const successMessage =
            "If an active administrator account exists with that email, a password reset link will be sent.";

        if (
            !user ||
            user.role !== "admin" ||
            user.status !== "active"
        ) {
            return res.status(200).json({
                success: true,
                message: successMessage,
            });
        }

        const resetToken = crypto.randomBytes(32).toString("hex");

        const tokenHash = crypto
            .createHash("sha256")
            .update(resetToken)
            .digest("hex");

        const expiresAt = new Date(Date.now() + 30 * 60 * 1000);

        const connection = await pool.getConnection();

        try {
            await connection.beginTransaction();

            await connection.query(
                `UPDATE password_reset_tokens
                 SET used_at = NOW()
                 WHERE user_id = ?
                   AND used_at IS NULL`,
                [user.id]
            );

            await connection.query(
                `INSERT INTO password_reset_tokens
                    (user_id, token_hash, expires_at)
                 VALUES (?, ?, ?)`,
                [user.id, tokenHash, expiresAt]
            );

            await connection.commit();
        } catch (error) {
            await connection.rollback();
            throw error;
        } finally {
            connection.release();
        }

        const frontendUrl =
            process.env.CLIENT_URL || "http://localhost:5173";

        const resetUrl =
            `${frontendUrl}/admin/reset-password?token=${resetToken}`;

        const safeName = String(user.first_name || "Administrator")
            .replace(/[&<>"']/g, (char) => ({
                "&": "&amp;",
                "<": "&lt;",
                ">": "&gt;",
                '"': "&quot;",
                "'": "&#39;",
            })[char]);

        const html = `
            <div style="font-family:Arial,sans-serif;max-width:600px;margin:auto;color:#333;">
                <h2 style="color:#f68b1e;">DIRECTLINKS</h2>

                <p>Hello ${safeName},</p>

                <p>We received a request to reset your administrator password.</p>

                <p>Click the button below to create a new password:</p>

                <a href="${resetUrl}"
                   style="display:inline-block;background:#f68b1e;color:white;
                   padding:12px 24px;text-decoration:none;border-radius:6px;">
                    Reset Administrator Password
                </a>

                <p>This link expires in 30 minutes and can only be used once.</p>

                <p>If you did not request this, you can ignore this email.</p>

                <p>DIRECTLINKS Support Team</p>
            </div>
        `;

        const text = `
Hello ${user.first_name || "Administrator"},

We received a request to reset your DIRECTLINKS administrator password.

Use this link to reset your password:

${resetUrl}

This link expires in 30 minutes and can only be used once.

If you did not request this, ignore this email.

DIRECTLINKS Support Team
        `;

        try {
            await sendEmail({
                to: user.email,
                subject: "Reset Your DIRECTLINKS Administrator Password",
                html,
                text,
            });
        } catch (emailError) {
            console.error(
                "Admin password reset email error:",
                emailError
            );

            await pool.query(
                `UPDATE password_reset_tokens
                 SET used_at = NOW()
                 WHERE token_hash = ?`,
                [tokenHash]
            );
        }

        return res.status(200).json({
            success: true,
            message: successMessage,
        });
    } catch (error) {
        console.error("Admin forgot password error:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to process your request. Please try again.",
        });
    }
};


const adminResetPassword = async (req, res) => {
    const token = String(req.body.token || "").trim();
    const password = String(req.body.password || "");

    if (!token || !/^[a-f0-9]{64}$/i.test(token)) {
        return res.status(400).json({
            success: false,
            message: "Invalid or expired password reset link.",
        });
    }

    if (password.length < 8 || password.length > 72) {
        return res.status(400).json({
            success: false,
            message: "Password must contain between 8 and 72 characters.",
        });
    }

    let connection;
    let transactionStarted = false;

    try {
        const tokenHash = crypto
            .createHash("sha256")
            .update(token)
            .digest("hex");

        const passwordHash = await bcrypt.hash(password, 12);

        connection = await pool.getConnection();

        await connection.beginTransaction();
        transactionStarted = true;

        // The token must belong to an active administrator.
        // Lock both rows while the reset is being processed.
        const [tokens] = await connection.query(
            `SELECT
                prt.id,
                prt.user_id
             FROM password_reset_tokens prt
             INNER JOIN users u ON u.id = prt.user_id
             WHERE prt.token_hash = ?
               AND prt.used_at IS NULL
               AND prt.expires_at > NOW()
               AND u.role = 'admin'
               AND u.status = 'active'
             LIMIT 1
             FOR UPDATE`,
            [tokenHash]
        );

        if (!tokens.length) {
            await connection.rollback();
            transactionStarted = false;

            return res.status(400).json({
                success: false,
                message: "Invalid or expired password reset link.",
            });
        }

        const resetRecord = tokens[0];

        // Change password and invalidate existing login sessions.
        await connection.query(
            `UPDATE users
             SET password_hash = ?,
                 token_version = token_version + 1
             WHERE id = ?
               AND role = 'admin'
               AND status = 'active'`,
            [passwordHash, resetRecord.user_id]
        );

        // Consume all outstanding reset tokens for this user.
        await connection.query(
            `UPDATE password_reset_tokens
             SET used_at = NOW()
             WHERE user_id = ?
               AND used_at IS NULL`,
            [resetRecord.user_id]
        );

        await connection.commit();
        transactionStarted = false;

        return res.status(200).json({
            success: true,
            message: "Administrator password reset successfully. Please log in.",
        });
    } catch (error) {
        if (connection && transactionStarted) {
            await connection.rollback();
        }

        console.error("Admin reset password error:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to reset your password. Please try again.",
        });
    } finally {
        if (connection) {
            connection.release();
        }
    }
};

module.exports = {
    adminLogin,
    adminGetMe,
    adminLogout,
    adminForgotPassword,
    adminResetPassword,
};
