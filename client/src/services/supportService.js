
import api from "./api";

// ========================================
// CUSTOMER SUPPORT
// ========================================

// Track an order
export const trackOrder = async (orderNumber, email) => {
    const response = await api.post("/support/track-order", {
        order_number: orderNumber,
        email,
    });

    return response.data;
};

// Submit a contact message
export const submitContactMessage = async (formData) => {
    const response = await api.post("/support/contact", formData);

    return response.data;
};

// ========================================
// ADMIN SUPPORT MANAGEMENT
// ========================================

// Get all support messages
export const getSupportMessages = async (params = {}) => {
    const response = await api.get("/admin/support-messages", {
        params,
    });

    return response.data;
};

// Get one support message
export const getSupportMessageById = async (id) => {
    const response = await api.get(`/admin/support-messages/${id}`);

    return response.data;
};

// Update message status
export const updateSupportMessageStatus = async (id, status) => {
    const response = await api.patch(
        `/admin/support-messages/${id}/status`,
        { status }
    );

    return response.data;
};

// Reply to a customer
export const replyToSupportMessage = async (id, reply) => {
    const response = await api.post(
        `/admin/support-messages/${id}/reply`,
        { reply }
    );

    return response.data;
};

// Delete a support message
export const deleteSupportMessage = async (id) => {
    const response = await api.delete(
        `/admin/support-messages/${id}`
    );

    return response.data;
};
