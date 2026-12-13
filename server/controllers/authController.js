const bcrypt = require("bcryptjs");

const crypto = require("crypto");
const pool = require("../config/db");
const { sendEmail } = require("../config/email");

const {
  createPasswordResetToken,
} = require("../models/userModel");

const {
  createUser,
  findUserByEmail,
} = require("../models/userModel");

const generateToken = require("../utils/generateToken");

const register = async (req, res) => {
  try {
    const {
      first_name,
      last_name,
      email,
      password,
      phone,
    } = req.body;

    // 1. Validate required fields
    if (!first_name || !last_name || !email || !password) {
      return res.status(400).json({
        success: false,
        message:
          "First name, last name, email and password are required",
      });
    }

    // 2. Normalize email
    const normalizedEmail = email.trim().toLowerCase();

    // 3. Check whether email already exists
    const existingUser = await findUserByEmail(normalizedEmail);

    if (existingUser) {
      return res.status(409).json({
        success: false,
        message: "An account with this email already exists",
      });
    }

    // 4. Hash password
    const passwordHash = await bcrypt.hash(password, 12);

    // 5. Create user
    const userId = await createUser({
      first_name: first_name.trim(),
      last_name: last_name.trim(),
      email: normalizedEmail,
      password_hash: passwordHash,
      phone: phone ? phone.trim() : null,
    });

    // 6. Get newly created user
    const user = await findUserByEmail(normalizedEmail);

    // 7. Generate JWT
    const token = generateToken(user);

    // 8. Store JWT in HTTP-only cookie
    res.cookie("customerToken", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite:
        process.env.NODE_ENV === "production" ? "none" : "lax",
      maxAge: 24 * 60 * 60 * 1000,
    });

    // 9. Return safe user information
    return res.status(201).json({
      success: true,
      message: "Registration successful",
      user: {
        id: userId,
        first_name: user.first_name,
        last_name: user.last_name,
        email: user.email,
        phone: user.phone,
        role: user.role,
        status: user.status,
      },
    });
  } catch (error) {
    console.error("Registration error:", error);

    return res.status(500).json({
      success: false,
      message: "Registration failed",
    });
  }
};

const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    // 1. Validate input
    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: "Email and password are required",
      });
    }

    // 2. Normalize email
    const normalizedEmail = email.trim().toLowerCase();

    // 3. Find user
    const user = await findUserByEmail(normalizedEmail);

    if (!user) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password",
      });
    }

    // 4. Check account status
    if (user.status !== "active") {
      return res.status(403).json({
        success: false,
        message: `Account is ${user.status}`,
      });
    }

    // 5. Compare password with stored bcrypt hash
    const passwordMatches = await bcrypt.compare(
      password,
      user.password_hash
    );

    if (!passwordMatches) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password",
      });
    }

    if (user.role === "admin") {
      return res.status(403).json({
        success: false,
        message: "Please use the administrator login page.",
      });
    }

    // 6. Generate JWT
    const token = generateToken(user);

    // 7. Store JWT in HTTP-only cookie
    res.cookie("customerToken", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite:
        process.env.NODE_ENV === "production" ? "none" : "lax",
      maxAge: 24 * 60 * 60 * 1000,
    });

    // 8. Return safe user information
    return res.status(200).json({
      success: true,
      message: "Login successful",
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
    console.error("Login error:", error);

    return res.status(500).json({
      success: false,
      message: "Login failed",
    });
  }
};

const getMe = async (req, res) => {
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

const logout = async (req, res) => {
    res.clearCookie("customerToken", {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite:
            process.env.NODE_ENV === "production" ? "none" : "lax",
    });

    return res.status(200).json({
        success: true,
        message: "Customer logout successful",
    });
};


const forgotPassword = async (req, res) => {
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

    // Do not reveal whether an account exists.
    const successMessage =
      "If an account exists with that email, a password reset link will be sent.";

    if (!user || user.status !== "active") {
      return res.status(200).json({
        success: true,
        message: successMessage,
      });
    }

    // Generate a cryptographically secure random token.
    const resetToken = crypto.randomBytes(32).toString("hex");

    // Store only the SHA-256 hash.
    const tokenHash = crypto
      .createHash("sha256")
      .update(resetToken)
      .digest("hex");

    const expiresAt = new Date(Date.now() + 30 * 60 * 1000);

    const connection = await pool.getConnection();

    try {
      await connection.beginTransaction();

      // Invalidate previous unused tokens.
      await connection.query(
        `UPDATE password_reset_tokens
                 SET used_at = NOW()
                 WHERE user_id = ?
                 AND used_at IS NULL`,
        [user.id]
      );

      await createPasswordResetToken(
        user.id,
        tokenHash,
        expiresAt,
        connection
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
      `${frontendUrl}/reset-password?token=${resetToken}`;

    const safeName = String(user.first_name || "Customer")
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

                <p>We received a request to reset your password.</p>

                <p>Click the button below to create a new password:</p>

                <a href="${resetUrl}"
                   style="display:inline-block;background:#f68b1e;color:white;
                   padding:12px 24px;text-decoration:none;border-radius:6px;">
                    Reset Password
                </a>

                <p>This link expires in 30 minutes and can only be used once.</p>

                <p>If you did not request a password reset, you can ignore this email.</p>

                <p>DIRECTLINKS Support Team</p>
            </div>
        `;

    const text = `
Hello ${user.first_name},

We received a request to reset your DIRECTLINKS password.

Use this link to reset your password:

${resetUrl}

This link expires in 30 minutes and can only be used once.

If you did not request this, ignore this email.

DIRECTLINKS Support Team
        `;

    try {
      await sendEmail({
        to: user.email,
        subject: "Reset Your DIRECTLINKS Password",
        html,
        text,
      });
    } catch (emailError) {
      console.error("Password reset email error:", emailError);

      // Invalidate the token if email delivery fails.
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
    console.error("Forgot password error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to process your request. Please try again.",
    });
  }
};


const resetPassword = async (req, res) => {
  const connection = await pool.getConnection();

  try {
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

    const tokenHash = crypto
      .createHash("sha256")
      .update(token)
      .digest("hex");

    const passwordHash = await bcrypt.hash(password, 12);

    await connection.beginTransaction();

    // Lock the token row to prevent simultaneous reuse.
    const [tokens] = await connection.query(
      `SELECT id, user_id
             FROM password_reset_tokens
             WHERE token_hash = ?
               AND used_at IS NULL
               AND expires_at > NOW()
             LIMIT 1
             FOR UPDATE`,
      [tokenHash]
    );

    if (!tokens.length) {
      await connection.rollback();

      return res.status(400).json({
        success: false,
        message: "Invalid or expired password reset link.",
      });
    }

    const resetRecord = tokens[0];

    // Check that the account still exists and is active.
    const [users] = await connection.query(
      `SELECT id
             FROM users
             WHERE id = ?
               AND status = 'active'
             LIMIT 1`,
      [resetRecord.user_id]
    );

    if (!users.length) {
      await connection.rollback();

      return res.status(400).json({
        success: false,
        message: "Invalid or expired password reset link.",
      });
    }

    await connection.query(
      `UPDATE users
     SET password_hash = ?,
         token_version = token_version + 1
     WHERE id = ?`,
      [passwordHash, resetRecord.user_id]
    );

    // Consume this token and invalidate every other outstanding token.
    await connection.query(
      `UPDATE password_reset_tokens
             SET used_at = NOW()
             WHERE user_id = ?
               AND used_at IS NULL`,
      [resetRecord.user_id]
    );

    await connection.commit();

    return res.status(200).json({
      success: true,
      message: "Your password has been reset successfully. Please log in.",
    });

  } catch (error) {
    if (connection) {
      await connection.rollback();
    }

    console.error("Reset password error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to reset your password. Please try again.",
    });

  } finally {
    connection.release();
  }
};


module.exports = {
  register,
  login,
  getMe,
  logout,
  forgotPassword,
  resetPassword,
};

