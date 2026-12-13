
const pool = require("../config/db");

const createUser = async (userData, connection = pool) => {
  const {
    first_name,
    last_name,
    email,
    password_hash,
    phone,
    location,
  } = userData;

  const [result] = await connection.query(
    `INSERT INTO users
            (first_name, last_name, email, password_hash, phone, location)
         VALUES (?, ?, ?, ?, ?, ?)`,
    [
      first_name,
      last_name,
      email,
      password_hash,
      phone || null,
      location || null,
    ]
  );

  return result.insertId;
};

const findUserByEmail = async (email) => {
  const [rows] = await pool.query(
    `SELECT id, first_name, last_name, email,
                password_hash, phone, role, status,
                token_version, created_at, updated_at
         FROM users
         WHERE email = ?
         LIMIT 1`,
    [email]
  );

  return rows[0] || null;
};

const findUserById = async (id) => {
  const [rows] = await pool.query(
    `SELECT id, first_name, last_name, email,
                phone, role, status, token_version,
                created_at, updated_at
         FROM users
         WHERE id = ?
         LIMIT 1`,
    [id]
  );

  return rows[0] || null;
};
// Create password reset token
const createPasswordResetToken = async (
  userId,
  tokenHash,
  expiresAt,
  connection = pool
) => {
  const [result] = await connection.query(
    `INSERT INTO password_reset_tokens
            (user_id, token_hash, expires_at)
         VALUES (?, ?, ?)`,
    [userId, tokenHash, expiresAt]
  );

  return result.insertId;
};

// Find valid reset token
const findValidPasswordResetToken = async (tokenHash) => {
  const [rows] = await pool.query(
    `SELECT id, user_id, expires_at
         FROM password_reset_tokens
         WHERE token_hash = ?
           AND used_at IS NULL
           AND expires_at > NOW()
         LIMIT 1`,
    [tokenHash]
  );

  return rows[0] || null;
};

// Update password
const updateUserPassword = async (
  userId,
  passwordHash,
  connection = pool
) => {
  const [result] = await connection.query(
    `UPDATE users
         SET password_hash = ?
         WHERE id = ?`,
    [passwordHash, userId]
  );

  return result.affectedRows;
};

module.exports = {
  createUser,
  findUserByEmail,
  findUserById,
  createPasswordResetToken,
  findValidPasswordResetToken,
  updateUserPassword,
};
