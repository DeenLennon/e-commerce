
import { useCallback, useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

import {
    FiSearch,
    FiMessageSquare,
    FiClock,
    FiCheckCircle,
    FiRefreshCw,
    FiSend,
    FiTrash2,
    FiChevronLeft,
    FiChevronRight,
    FiMail,
    FiUser,
    FiCalendar,
    FiAlertCircle,
    FiInbox,
} from "react-icons/fi";

import {
    getSupportMessages,
    getSupportMessageById,
    updateSupportMessageStatus,
    replyToSupportMessage,
    deleteSupportMessage,
} from "../../services/supportService";

import "./SupportMessages.scss";

const SupportMessages = () => {
    const [messages, setMessages] = useState([]);
    const [selectedMessage, setSelectedMessage] = useState(null);

    const location = useLocation();
    const navigate = useNavigate();

    const [loading, setLoading] = useState(true);
    const [detailLoading, setDetailLoading] = useState(false);
    const [actionLoading, setActionLoading] = useState(false);

    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    const [search, setSearch] = useState("");
    const [status, setStatus] = useState("all");

    const [page, setPage] = useState(1);
    const limit = 10;

    const [pagination, setPagination] = useState({
        total: 0,
        totalPages: 1,
    });

    const [counts, setCounts] = useState({
        new: 0,
        in_progress: 0,
        resolved: 0,
    });

    const [reply, setReply] = useState("");

    // ========================================
    // HELPERS
    // ========================================

    const getErrorMessage = (err) => {
        return (
            err.response?.data?.message ||
            err.message ||
            "Something went wrong. Please try again."
        );
    };

    const formatDate = (date) => {
        if (!date) return "Date unavailable";

        const parsedDate = new Date(date);

        if (Number.isNaN(parsedDate.getTime())) {
            return "Date unavailable";
        }

        return parsedDate.toLocaleString("en-NG", {
            dateStyle: "medium",
            timeStyle: "short",
        });
    };

    const getStatusLabel = (value) => {
        const labels = {
            new: "New",
            in_progress: "In Progress",
            resolved: "Resolved",
        };

        return labels[value] || value;
    };

    // ========================================
    // FETCH MESSAGES
    // ========================================

    const fetchMessages = useCallback(async () => {
        try {
            setLoading(true);
            setError("");

            const params = {
                page,
                limit,
            };

            if (search.trim()) {
                params.search = search.trim();
            }

            if (status !== "all") {
                params.status = status;
            }

            const data = await getSupportMessages(params);

            const rows = data.messages || [];

            setMessages(rows);

            setPagination({
                total: Number(data.pagination?.total || 0),
                totalPages: Number(
                    data.pagination?.totalPages || 1
                ),
            });

            setCounts({
                new: Number(data.counts?.new || 0),
                in_progress: Number(
                    data.counts?.in_progress || 0
                ),
                resolved: Number(
                    data.counts?.resolved || 0
                ),
            });

        } catch (err) {
            console.error("Fetch support messages error:", err);
            setError(getErrorMessage(err));
        } finally {
            setLoading(false);
        }
    }, [page, search, status]);

    useEffect(() => {
        const timer = setTimeout(() => {
            fetchMessages();
        }, 350);

        return () => clearTimeout(timer);
    }, [fetchMessages]);

    // ========================================
    // OPEN MESSAGE DETAILS
    // ========================================

    const handleSelectMessage = useCallback(async (message) => {
        try {
            setSelectedMessage(message);
            setReply("");
            setDetailLoading(true);
            setError("");
            setSuccess("");

            const data = await getSupportMessageById(message.id);

            const details = data.message;

            setSelectedMessage(
                details && typeof details === "object"
                    ? details
                    : message
            );
        } catch (err) {
            console.error("Get support message error:", err);
            setError(getErrorMessage(err));
        } finally {
            setDetailLoading(false);
        }
    }, []);

    useEffect(() => {
        const messageId = location.state?.openSupportMessageId;

        if (!messageId || loading) return;

        const message = messages.find(
            (item) => String(item.id) === String(messageId)
        ) || {
            id: messageId,
            name: "Customer",
            subject: "Support message",
            message: "",
            email: "",
        };

        handleSelectMessage(message);

        navigate(location.pathname, {
            replace: true,
            state: null,
        });
    }, [
        location.state,
        location.pathname,
        messages,
        loading,
        handleSelectMessage,
        navigate,
    ]);

    // ========================================
    // UPDATE STATUS
    // ========================================

    const handleStatusChange = async (newStatus) => {
        if (!selectedMessage || actionLoading) return;

        try {
            setActionLoading(true);
            setError("");
            setSuccess("");

            await updateSupportMessageStatus(
                selectedMessage.id,
                newStatus
            );

            setSelectedMessage((previous) => ({
                ...previous,
                status: newStatus,
            }));

            setSuccess("Message status updated successfully.");

            await fetchMessages();
        } catch (err) {
            console.error("Update status error:", err);
            setError(getErrorMessage(err));
        } finally {
            setActionLoading(false);
        }
    };

    // ========================================
    // REPLY TO CUSTOMER
    // ========================================

    const handleReply = async (event) => {
        event.preventDefault();

        if (!selectedMessage || !reply.trim() || actionLoading) {
            return;
        }

        try {
            setActionLoading(true);
            setError("");
            setSuccess("");

            await replyToSupportMessage(
                selectedMessage.id,
                reply.trim()
            );

            setReply("");

            setSelectedMessage((previous) => ({
                ...previous,
                admin_reply: reply.trim(),
                replied_at: new Date().toISOString(),
                status: "resolved",
            }));

            setSuccess(
                "Your reply has been submitted successfully."
            );

            await fetchMessages();
        } catch (err) {
            console.error("Reply support message error:", err);
            setError(getErrorMessage(err));
        } finally {
            setActionLoading(false);
        }
    };

    // ========================================
    // DELETE MESSAGE
    // ========================================

    const handleDelete = async () => {
        if (!selectedMessage || actionLoading) return;

        const confirmed = window.confirm(
            "Are you sure you want to permanently delete this support message?"
        );

        if (!confirmed) return;

        try {
            setActionLoading(true);
            setError("");
            setSuccess("");

            await deleteSupportMessage(selectedMessage.id);

            setSelectedMessage(null);
            setReply("");

            setSuccess("Support message deleted successfully.");

            await fetchMessages();
        } catch (err) {
            console.error("Delete support message error:", err);
            setError(getErrorMessage(err));
        } finally {
            setActionLoading(false);
        }
    };

    // ========================================
    // RENDER
    // ========================================

    return (
        <div className="support-admin">

            {/* HEADER */}

            <div className="support-admin-header">
                <div>
                    <span className="support-eyebrow">
                        CUSTOMER SERVICE
                    </span>

                    <h1>Support Messages</h1>

                    <p>
                        Manage customer enquiries and respond to
                        support requests.
                    </p>
                </div>

                <button
                    type="button"
                    className="support-refresh-button"
                    onClick={fetchMessages}
                    disabled={loading}
                >
                    <FiRefreshCw className={loading ? "spinning" : ""} />
                    Refresh
                </button>
            </div>

            {/* NOTIFICATIONS */}

            {error && (
                <div className="support-alert error">
                    <FiAlertCircle />
                    {error}
                    <button
                        type="button"
                        onClick={() => setError("")}
                    >
                        ×
                    </button>
                </div>
            )}

            {success && (
                <div className="support-alert success">
                    <FiCheckCircle />
                    {success}
                    <button
                        type="button"
                        onClick={() => setSuccess("")}
                    >
                        ×
                    </button>
                </div>
            )}

            {/* STATISTICS */}

            <div className="support-stats">

                <div className="support-stat-card">
                    <div className="support-stat-icon new">
                        <FiInbox />
                    </div>

                    <div>
                        <span>New Messages</span>
                        <h2>{counts.new}</h2>
                    </div>
                </div>

                <div className="support-stat-card">
                    <div className="support-stat-icon progress">
                        <FiClock />
                    </div>

                    <div>
                        <span>In Progress</span>
                        <h2>{counts.in_progress}</h2>
                    </div>
                </div>

                <div className="support-stat-card">
                    <div className="support-stat-icon resolved">
                        <FiCheckCircle />
                    </div>

                    <div>
                        <span>Resolved</span>
                        <h2>{counts.resolved}</h2>
                    </div>
                </div>

                <div className="support-stat-card">
                    <div className="support-stat-icon total">
                        <FiMessageSquare />
                    </div>

                    <div>
                        <span>Total Messages</span>
                        <h2>
                            {counts.new +
                                counts.in_progress +
                                counts.resolved}
                        </h2>
                    </div>
                </div>

            </div>

            {/* MAIN CONTENT */}

            <div className="support-workspace">

                {/* MESSAGE INBOX */}

                <section className="support-inbox">

                    <div className="support-inbox-heading">
                        <div>
                            <h2>Inbox</h2>
                            <span>
                                {pagination.total} messages
                            </span>
                        </div>
                    </div>

                    {/* SEARCH */}

                    <div className="support-search">
                        <FiSearch />

                        <input
                            type="search"
                            placeholder="Search name, email or subject..."
                            value={search}
                            onChange={(event) => {
                                setSearch(event.target.value);
                                setPage(1);
                            }}
                        />
                    </div>

                    {/* FILTERS */}

                    <div className="support-filters">
                        {[
                            { value: "all", label: "All" },
                            { value: "new", label: "New" },
                            {
                                value: "in_progress",
                                label: "In Progress",
                            },
                            {
                                value: "resolved",
                                label: "Resolved",
                            },
                        ].map((filter) => (
                            <button
                                type="button"
                                key={filter.value}
                                className={
                                    status === filter.value
                                        ? "active"
                                        : ""
                                }
                                onClick={() => {
                                    setStatus(filter.value);
                                    setPage(1);
                                }}
                            >
                                {filter.label}
                            </button>
                        ))}
                    </div>

                    {/* MESSAGE LIST */}

                    <div className="support-message-list">

                        {loading ? (
                            <div className="support-list-state">
                                <div className="support-loader" />
                                <p>Loading messages...</p>
                            </div>
                        ) : messages.length === 0 ? (
                            <div className="support-list-state">
                                <FiInbox />
                                <h3>No messages found</h3>
                                <p>
                                    Customer enquiries will appear here.
                                </p>
                            </div>
                        ) : (
                            messages.map((message) => (
                                <button
                                    type="button"
                                    key={message.id}
                                    className={`support-message-item ${selectedMessage?.id === message.id
                                        ? "selected"
                                        : ""
                                        }`}
                                    onClick={() =>
                                        handleSelectMessage(message)
                                    }
                                >
                                    <div className="support-message-top">
                                        <strong>{message.name}</strong>

                                        <span
                                            className={`support-status ${message.status}`}
                                        >
                                            {getStatusLabel(message.status)}
                                        </span>
                                    </div>

                                    <h3>{message.subject}</h3>

                                    <p>{message.message}</p>

                                    <div className="support-message-meta">
                                        <span>
                                            <FiMail />
                                            {message.email}
                                        </span>

                                        <span>
                                            {formatDate(message.created_at)}
                                        </span>
                                    </div>
                                </button>
                            ))
                        )}

                    </div>

                    {/* PAGINATION */}

                    <div className="support-pagination">
                        <span>
                            Page {page} of {pagination.totalPages}
                        </span>

                        <div>
                            <button
                                type="button"
                                disabled={page <= 1 || loading}
                                onClick={() =>
                                    setPage((previous) =>
                                        Math.max(1, previous - 1)
                                    )
                                }
                            >
                                <FiChevronLeft />
                            </button>

                            <button
                                type="button"
                                disabled={
                                    page >= pagination.totalPages ||
                                    loading
                                }
                                onClick={() =>
                                    setPage((previous) => previous + 1)
                                }
                            >
                                <FiChevronRight />
                            </button>
                        </div>
                    </div>

                </section>

                {/* MESSAGE DETAILS */}

                <section className="support-details">

                    {!selectedMessage ? (
                        <div className="support-detail-empty">
                            <FiMessageSquare />
                            <h2>Select a message</h2>
                            <p>
                                Select a customer enquiry from the inbox
                                to view its details and reply.
                            </p>
                        </div>
                    ) : detailLoading ? (
                        <div className="support-detail-empty">
                            <div className="support-loader" />
                            <p>Loading message details...</p>
                        </div>
                    ) : (
                        <>
                            <div className="support-detail-header">
                                <div>
                                    <span>MESSAGE DETAILS</span>
                                    <h2>{selectedMessage.subject}</h2>
                                </div>

                                <button
                                    type="button"
                                    className="support-delete-button"
                                    onClick={handleDelete}
                                    disabled={actionLoading}
                                    title="Delete message"
                                >
                                    <FiTrash2 />
                                </button>
                            </div>

                            {/* CUSTOMER INFORMATION */}

                            <div className="support-customer-info">
                                <div className="support-customer-avatar">
                                    {selectedMessage.name
                                        ?.charAt(0)
                                        ?.toUpperCase() || "C"}
                                </div>

                                <div>
                                    <strong>{selectedMessage.name}</strong>

                                    <span>
                                        <FiMail />
                                        {selectedMessage.email}
                                    </span>
                                </div>
                            </div>

                            <div className="support-detail-date">
                                <FiCalendar />
                                Received {formatDate(
                                    selectedMessage.created_at
                                )}
                            </div>

                            {/* STATUS */}

                            <div className="support-status-control">
                                <label htmlFor="support-status">
                                    Message status
                                </label>

                                <select
                                    id="support-status"
                                    value={selectedMessage.status || "new"}
                                    onChange={(event) =>
                                        handleStatusChange(
                                            event.target.value
                                        )
                                    }
                                    disabled={actionLoading}
                                >
                                    <option value="new">New</option>
                                    <option value="in_progress">
                                        In Progress
                                    </option>
                                    <option value="resolved">
                                        Resolved
                                    </option>
                                </select>
                            </div>

                            {/* CUSTOMER MESSAGE */}

                            <div className="support-original-message">
                                <h3>Customer Message</h3>

                                <p>{selectedMessage.message}</p>
                            </div>

                            {/* PREVIOUS ADMIN REPLY */}

                            {selectedMessage.admin_reply && (
                                <div className="support-previous-reply">
                                    <h3>
                                        Previous Admin Reply
                                    </h3>

                                    <p>
                                        {selectedMessage.admin_reply}
                                    </p>

                                    {selectedMessage.replied_at && (
                                        <small>
                                            Replied on{" "}
                                            {formatDate(
                                                selectedMessage.replied_at
                                            )}
                                        </small>
                                    )}
                                </div>
                            )}

                            {/* REPLY FORM */}

                            <form
                                className="support-reply-form"
                                onSubmit={handleReply}
                            >
                                <label htmlFor="support-reply">
                                    Reply to customer
                                </label>

                                <textarea
                                    id="support-reply"
                                    rows="6"
                                    placeholder="Write your response to the customer..."
                                    value={reply}
                                    onChange={(event) =>
                                        setReply(event.target.value)
                                    }
                                    required
                                    disabled={actionLoading}
                                />

                                <div className="support-reply-footer">
                                    <span>
                                        <FiMail />
                                        Reply will be sent to{" "}
                                        {selectedMessage.email}
                                    </span>

                                    <button
                                        type="submit"
                                        disabled={
                                            actionLoading ||
                                            !reply.trim()
                                        }
                                    >
                                        <FiSend />

                                        {actionLoading
                                            ? "Sending..."
                                            : "Send Reply"}
                                    </button>
                                </div>
                            </form>
                        </>
                    )}

                </section>

            </div>

        </div>
    );
};

export default SupportMessages;
