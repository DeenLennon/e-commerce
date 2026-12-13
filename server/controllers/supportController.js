
const pool = require("../config/db");
const { sendEmail } = require("../config/email");

// =====================================================
// TRACK ORDER
// =====================================================

const trackOrder = async (req, res) => {
    try {
        const orderNumber = String(req.body.order_number || "").trim();
        const email = String(req.body.email || "").trim().toLowerCase();

        if (!orderNumber || !email) {
            return res.status(400).json({
                success: false,
                message: "Please provide your order number and email address.",
            });
        }

        const [orders] = await pool.query(
            `SELECT
                o.id, o.order_number, o.subtotal,
                o.shipping_fee, o.discount, o.total_amount,
                o.payment_status, o.order_status,
                o.shipping_first_name, o.shipping_last_name,
                o.shipping_city, o.shipping_state,
                o.shipping_country, o.created_at, o.updated_at
             FROM orders o
             INNER JOIN users u ON o.user_id = u.id
             WHERE o.order_number = ?
             AND LOWER(TRIM(u.email)) = ?
             LIMIT 1`,
            [orderNumber, email]
        );

        if (!orders.length) {
            return res.status(404).json({
                success: false,
                message: "We couldn't find an order matching those details.",
            });
        }

        const order = orders[0];

        const [items] = await pool.query(
            `SELECT
                oi.id, oi.product_id, oi.product_name,
                oi.product_sku, oi.price, oi.quantity, oi.subtotal,
                (
                    SELECT pi.image_url
                    FROM product_images pi
                    WHERE pi.product_id = oi.product_id
                    ORDER BY pi.is_primary DESC,
                    pi.sort_order ASC, pi.id ASC
                    LIMIT 1
                ) AS image_url
             FROM order_items oi
             WHERE oi.order_id = ?
             ORDER BY oi.id ASC`,
            [order.id]
        );

        return res.status(200).json({
            success: true,
            message: "Order retrieved successfully.",
            order: { ...order, items },
        });

    } catch (error) {
        console.error("Track order error:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to track your order.",
        });
    }
};


// =====================================================
// CUSTOMER CONTACT MESSAGE
// =====================================================

// const submitContactMessage = async (req, res) => {
//     try {
//         const name = String(req.body.name || "").trim();
//         const email = String(req.body.email || "").trim().toLowerCase();
//         const subject = String(req.body.subject || "").trim();
//         const message = String(req.body.message || "").trim();

//         if (!name || !email || !subject || !message) {
//             return res.status(400).json({
//                 success: false,
//                 message: "Please complete all fields.",
//             });
//         }

//         const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

//         if (
//             !emailPattern.test(email) ||
//             name.length > 150 ||
//             email.length > 150 ||
//             subject.length > 255 ||
//             message.length > 10000
//         ) {
//             return res.status(400).json({
//                 success: false,
//                 message: "Please provide valid details within the allowed limits.",
//             });
//         }

//         const [result] = await pool.query(
//             `INSERT INTO support_messages
//             (name, email, subject, message, status)
//             VALUES (?, ?, ?, ?, 'new')`,
//             [name, email, subject, message]
//         );

//         return res.status(201).json({
//             success: true,
//             message: "Your support message has been submitted successfully.",
//             messageId: result.insertId,
//         });

//     } catch (error) {
//         console.error("Submit contact message error:", error);

//         return res.status(500).json({
//             success: false,
//             message: "Unable to submit your message.",
//         });
//     }
// };

const submitContactMessage = async (req, res) => {
    try {
        const name = String(req.body.name || "").trim();
        const email = String(req.body.email || "").trim().toLowerCase();
        const subject = String(req.body.subject || "").trim();
        const message = String(req.body.message || "").trim();

        if (!name || !email || !subject || !message) {
            return res.status(400).json({
                success: false,
                message: "Please complete all fields.",
            });
        }

        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (
            !emailPattern.test(email) ||
            name.length > 150 ||
            email.length > 150 ||
            subject.length > 255 ||
            message.length > 10000
        ) {
            return res.status(400).json({
                success: false,
                message: "Please provide valid details within the allowed limits.",
            });
        }

        // Associate the message with the authenticated customer.
        const customerId = req.user?.id || null;

        const [result] = await pool.query(
            `INSERT INTO support_messages
                (customer_id, name, email, subject, message, status)
             VALUES (?, ?, ?, ?, ?, 'new')`,
            [
                customerId,
                name,
                email,
                subject,
                message,
            ]
        );

        return res.status(201).json({
            success: true,
            message: "Your support message has been submitted successfully.",
            messageId: result.insertId,
        });

    } catch (error) {
        console.error("Submit contact message error:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to submit your message.",
        });
    }
};


// =====================================================
// ADMIN: GET ALL SUPPORT MESSAGES
// =====================================================

const getSupportMessages = async (req, res) => {
    try {
        const page = Math.max(1, parseInt(req.query.page, 10) || 1);
        const limit = Math.min(
            100,
            Math.max(1, parseInt(req.query.limit, 10) || 10)
        );

        const offset = (page - 1) * limit;

        const search = String(req.query.search || "").trim();
        const status = String(req.query.status || "").trim();

        const allowedStatuses = ["new", "in_progress", "resolved"];

        const conditions = [];
        const params = [];

        if (search) {
            conditions.push(
                "(name LIKE ? OR email LIKE ? OR subject LIKE ? OR message LIKE ?)"
            );

            const term = `%${search}%`;
            params.push(term, term, term, term);
        }

        if (status) {
            if (!allowedStatuses.includes(status)) {
                return res.status(400).json({
                    success: false,
                    message: "Invalid support message status.",
                });
            }

            conditions.push("status = ?");
            params.push(status);
        }

        const where = conditions.length
            ? `WHERE ${conditions.join(" AND ")}`
            : "";

        const [messages] = await pool.query(
            `SELECT
                id, name, email, subject, message,
                status, created_at, admin_reply, replied_at
             FROM support_messages
             ${where}
             ORDER BY created_at DESC, id DESC
             LIMIT ? OFFSET ?`,
            [...params, limit, offset]
        );

        const [[countResult]] = await pool.query(
            `SELECT
                COUNT(*) AS total,
                SUM(status = 'new') AS new_count,
                SUM(status = 'in_progress') AS in_progress_count,
                SUM(status = 'resolved') AS resolved_count
             FROM support_messages
             ${where}`,
            params
        );

        return res.status(200).json({
            success: true,
            messages,
            pagination: {
                page,
                limit,
                total: Number(countResult.total || 0),
                totalPages: Math.ceil(
                    Number(countResult.total || 0) / limit
                ),
            },
            counts: {
                new: Number(countResult.new_count || 0),
                in_progress: Number(countResult.in_progress_count || 0),
                resolved: Number(countResult.resolved_count || 0),
            },
        });

    } catch (error) {
        console.error("Get support messages error:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to retrieve support messages.",
        });
    }
};


// =====================================================
// ADMIN: GET SINGLE SUPPORT MESSAGE
// =====================================================

const getSupportMessageById = async (req, res) => {
    try {
        const id = Number(req.params.id);

        if (!Number.isSafeInteger(id) || id <= 0) {
            return res.status(400).json({
                success: false,
                message: "Invalid message ID.",
            });
        }

        const [messages] = await pool.query(
            `SELECT *
             FROM support_messages
             WHERE id = ?
             LIMIT 1`,
            [id]
        );

        if (!messages.length) {
            return res.status(404).json({
                success: false,
                message: "Support message not found.",
            });
        }

        return res.status(200).json({
            success: true,
            message: messages[0],
        });

    } catch (error) {
        console.error("Get support message error:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to retrieve support message.",
        });
    }
};


// =====================================================
// ADMIN: UPDATE MESSAGE STATUS
// =====================================================

const updateSupportMessageStatus = async (req, res) => {
    try {
        const id = Number(req.params.id);
        const status = String(req.body.status || "").trim();

        const allowedStatuses = [
            "new",
            "in_progress",
            "resolved",
        ];

        if (!Number.isSafeInteger(id) || id <= 0) {
            return res.status(400).json({
                success: false,
                message: "Invalid message ID.",
            });
        }

        if (!allowedStatuses.includes(status)) {
            return res.status(400).json({
                success: false,
                message: "Invalid status.",
            });
        }

        const [result] = await pool.query(
            `UPDATE support_messages
             SET status = ?
             WHERE id = ?`,
            [status, id]
        );

        if (!result.affectedRows) {
            return res.status(404).json({
                success: false,
                message: "Support message not found.",
            });
        }

        return res.status(200).json({
            success: true,
            message: "Support message status updated successfully.",
            status,
        });

    } catch (error) {
        console.error("Update support status error:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to update message status.",
        });
    }
};


// =====================================================
// ADMIN: REPLY TO CUSTOMER
// =====================================================

const replyToSupportMessage = async (req, res) => {
    try {
        const id = Number(req.params.id);
        const reply = String(req.body.reply || "").trim();

        if (!Number.isSafeInteger(id) || id <= 0) {
            return res.status(400).json({
                success: false,
                message: "Invalid message ID.",
            });
        }

        if (!reply || reply.length > 10000) {
            return res.status(400).json({
                success: false,
                message: "Reply must contain between 1 and 10000 characters.",
            });
        }

        const [messages] = await pool.query(
            `SELECT id, name, email, subject
             FROM support_messages
             WHERE id = ?
             LIMIT 1`,
            [id]
        );

        if (!messages.length) {
            return res.status(404).json({
                success: false,
                message: "Support message not found.",
            });
        }

        const customer = messages[0];

        // Escape HTML to prevent injected markup in the email.
        const escapeHtml = (value) =>
            value.replace(/[&<>"']/g, (char) => ({
                "&": "&amp;",
                "<": "&lt;",
                ">": "&gt;",
                '"': "&quot;",
                "'": "&#39;",
            })[char]);

        const safeName = escapeHtml(customer.name);
        const safeReply = escapeHtml(reply).replace(/\n/g, "<br>");

        const html = `
            <div style="font-family:Arial,sans-serif;max-width:650px;margin:auto;color:#333;">
                <h2 style="color:#f68b1e;">DIRECTLINKS Support</h2>

                <p>Hello ${safeName},</p>

                <p>Thank you for contacting DIRECTLINKS.</p>

                <p>Our support team has responded to your message:</p>

                <div style="background:#f5f5f5;padding:20px;border-radius:8px;">
                    ${safeReply}
                </div>

                <p>If you need further assistance, simply reply to this email.</p>

                <p>Best regards,<br>
                <strong>DIRECTLINKS Support Team</strong></p>
            </div>
        `;

        const text = `
Hello ${customer.name},

Thank you for contacting DIRECTLINKS.

Our support team has responded:

${reply}

Best regards,
DIRECTLINKS Support Team
        `;

        // Save the admin reply first.
        await pool.query(
            `UPDATE support_messages
     SET admin_reply = ?,
         replied_at = CURRENT_TIMESTAMP,
         status = 'resolved'
     WHERE id = ?`,
            [reply, id]
        );

        // Attempt to notify the customer by email.
        let emailSent = false;

        try {
            await sendEmail({
                to: customer.email,
                subject: `Re: ${customer.subject}`,
                html,
                text,
            });

            emailSent = true;
        } catch (emailError) {
            console.error("Support reply email error:", emailError);
        }

        return res.status(200).json({
            success: true,
            message: emailSent
                ? "Reply sent successfully. Customer notified by email."
                : "Reply saved successfully, but the notification email could not be sent.",
            emailSent,
        });

    } catch (error) {
        console.error("Reply to support message error:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to send reply. Please try again.",
        });
    }
};


// =====================================================
// ADMIN: DELETE SUPPORT MESSAGE
// =====================================================

const deleteSupportMessage = async (req, res) => {
    try {
        const id = Number(req.params.id);

        if (!Number.isSafeInteger(id) || id <= 0) {
            return res.status(400).json({
                success: false,
                message: "Invalid message ID.",
            });
        }

        const [result] = await pool.query(
            `DELETE FROM support_messages
             WHERE id = ?`,
            [id]
        );

        if (!result.affectedRows) {
            return res.status(404).json({
                success: false,
                message: "Support message not found.",
            });
        }

        return res.status(200).json({
            success: true,
            message: "Support message deleted successfully.",
        });

    } catch (error) {
        console.error("Delete support message error:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to delete support message.",
        });
    }
};

const getMySupportMessages = async (req, res) => {
    try {
        const customerId = req.user.id;

        const page = Math.max(
            1,
            parseInt(req.query.page, 10) || 1
        );

        const limit = Math.min(
            50,
            Math.max(1, parseInt(req.query.limit, 10) || 10)
        );

        const offset = (page - 1) * limit;

        const status = String(req.query.status || "").trim();

        const allowedStatuses = [
            "new",
            "in_progress",
            "resolved",
        ];

        if (status && !allowedStatuses.includes(status)) {
            return res.status(400).json({
                success: false,
                message: "Invalid support message status.",
            });
        }

        let condition = "WHERE customer_id = ?";
        const params = [customerId];

        if (status) {
            condition += " AND status = ?";
            params.push(status);
        }

        const [messages] = await pool.query(
            `SELECT
                id,
                subject,
                message,
                status,
                created_at,
                admin_reply,
                replied_at
             FROM support_messages
             ${condition}
             ORDER BY created_at DESC, id DESC
             LIMIT ? OFFSET ?`,
            [...params, limit, offset]
        );

        const [[countResult]] = await pool.query(
            `SELECT COUNT(*) AS total
             FROM support_messages
             ${condition}`,
            params
        );

        const total = Number(countResult.total || 0);

        return res.status(200).json({
            success: true,
            messages,
            pagination: {
                page,
                limit,
                total,
                totalPages: Math.ceil(total / limit),
            },
        });

    } catch (error) {
        console.error("Get customer support messages error:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to retrieve your support messages.",
        });
    }
};

const getMySupportMessageById = async (req, res) => {
    try {
        const customerId = req.user.id;
        const id = Number(req.params.id);

        if (!Number.isSafeInteger(id) || id <= 0) {
            return res.status(400).json({
                success: false,
                message: "Invalid support message ID.",
            });
        }

        const [messages] = await pool.query(
            `SELECT
                id,
                subject,
                message,
                status,
                created_at,
                admin_reply,
                replied_at
             FROM support_messages
             WHERE id = ?
             AND customer_id = ?
             LIMIT 1`,
            [id, customerId]
        );

        if (!messages.length) {
            return res.status(404).json({
                success: false,
                message: "Support ticket not found.",
            });
        }

        return res.status(200).json({
            success: true,
            ticket: messages[0],
        });

    } catch (error) {
        console.error("Get customer support ticket error:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to retrieve your support ticket.",
        });
    }
};


module.exports = {
    trackOrder,
    submitContactMessage,
    getMySupportMessages,
    getMySupportMessageById,
    getSupportMessages,
    getSupportMessageById,
    updateSupportMessageStatus,
    replyToSupportMessage,
    deleteSupportMessage,
};
