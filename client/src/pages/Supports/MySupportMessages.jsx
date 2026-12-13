
import React, { useCallback, useEffect, useState } from "react";
import {
    FiMessageSquare,
    FiClock,
    FiCheckCircle,
    FiAlertCircle,
    FiChevronLeft,
    FiChevronRight,
    FiArrowLeft,
    FiRefreshCw,
    FiInbox,
} from "react-icons/fi";

import api from "../../services/api";
import "./MySupportMessages.scss";

const formatDate = (date) => {
    if (!date) return "Not available";

    return new Date(date).toLocaleString("en-NG", {
        day: "numeric",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
    });
};

const getStatusIcon = (status) => {
    switch (status) {
        case "resolved":
            return <FiCheckCircle />;

        case "in_progress":
            return <FiClock />;

        default:
            return <FiAlertCircle />;
    }
};

const getStatusLabel = (status) => {
    switch (status) {
        case "resolved":
            return "Resolved";

        case "in_progress":
            return "In Progress";

        default:
            return "New";
    }
};

const MySupportMessages = () => {
    const [messages, setMessages] = useState([]);
    const [selectedMessage, setSelectedMessage] = useState(null);

    const [loading, setLoading] = useState(true);
    const [detailLoading, setDetailLoading] = useState(false);
    const [error, setError] = useState("");

    const [status, setStatus] = useState("all");
    const [page, setPage] = useState(1);

    const [pagination, setPagination] = useState({
        page: 1,
        total: 0,
        totalPages: 1,
    });

    const fetchMessages = useCallback(async () => {
        try {
            setLoading(true);
            setError("");

            const params = {
                page,
                limit: 10,
            };

            if (status !== "all") {
                params.status = status;
            }

            const response = await api.get(
                "/support/my-messages",
                { params }
            );

            setMessages(response.data.messages || []);
            setPagination(
                response.data.pagination || {
                    page: 1,
                    total: 0,
                    totalPages: 1,
                }
            );

        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Unable to load your support messages."
            );
        } finally {
            setLoading(false);
        }
    }, [page, status]);

    useEffect(() => {
        fetchMessages();
    }, [fetchMessages]);

    const openMessage = async (id) => {
        try {
            setDetailLoading(true);
            setError("");

            const response = await api.get(
                `/support/my-messages/${id}`
            );

            setSelectedMessage(response.data.ticket);

        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Unable to retrieve this support ticket."
            );
        } finally {
            setDetailLoading(false);
        }
    };

    const changeStatus = (value) => {
        setStatus(value);
        setPage(1);
        setSelectedMessage(null);
    };

    const goToPage = (nextPage) => {
        setPage(nextPage);
        setSelectedMessage(null);
    };

    return (
        <div className="my-support-page">
            <div className="my-support-container">

                <div className="my-support-header">
                    <div>
                        <span className="support-eyebrow">
                            CUSTOMER SERVICE
                        </span>

                        <h1>My Support Messages</h1>

                        <p>
                            View your support requests and responses
                            from our team.
                        </p>
                    </div>

                    <button
                        type="button"
                        className="support-refresh"
                        onClick={fetchMessages}
                        disabled={loading}
                    >
                        <FiRefreshCw />
                        Refresh
                    </button>
                </div>

                {error && (
                    <div className="support-error">
                        <FiAlertCircle />
                        {error}
                    </div>
                )}

                <div className="support-filter-bar">
                    {[
                        { value: "all", label: "All Messages" },
                        { value: "new", label: "New" },
                        { value: "in_progress", label: "In Progress" },
                        { value: "resolved", label: "Resolved" },
                    ].map((item) => (
                        <button
                            key={item.value}
                            type="button"
                            className={
                                status === item.value ? "active" : ""
                            }
                            onClick={() => changeStatus(item.value)}
                        >
                            {item.label}
                        </button>
                    ))}
                </div>

                {selectedMessage ? (
                    <section className="support-ticket-detail">

                        <button
                            type="button"
                            className="support-back-button"
                            onClick={() => setSelectedMessage(null)}
                        >
                            <FiArrowLeft />
                            Back to messages
                        </button>

                        <div className="ticket-detail-heading">
                            <div>
                                <span>SUPPORT TICKET #{selectedMessage.id}</span>
                                <h2>{selectedMessage.subject}</h2>
                            </div>

                            <span className={`ticket-status ${selectedMessage.status}`}>
                                {getStatusIcon(selectedMessage.status)}
                                {getStatusLabel(selectedMessage.status)}
                            </span>
                        </div>

                        <div className="ticket-date">
                            Submitted: {formatDate(selectedMessage.created_at)}
                        </div>

                        <div className="ticket-conversation">
                            <div className="ticket-message customer-message">
                                <strong>Your Message</strong>

                                <p>{selectedMessage.message}</p>

                                <small>
                                    {formatDate(selectedMessage.created_at)}
                                </small>
                            </div>

                            {selectedMessage.admin_reply ? (
                                <div className="ticket-message admin-message">
                                    <strong>DIRECTLINKS Support Team</strong>

                                    <p>{selectedMessage.admin_reply}</p>

                                    <small>
                                        {formatDate(selectedMessage.replied_at)}
                                    </small>
                                </div>
                            ) : (
                                <div className="ticket-pending">
                                    <FiClock />

                                    <div>
                                        <strong>Awaiting a response</strong>
                                        <p>
                                            Our support team is reviewing
                                            your message. We'll update you
                                            when we respond.
                                        </p>
                                    </div>
                                </div>
                            )}
                        </div>

                    </section>
                ) : (
                    <section className="support-ticket-list">

                        {loading || detailLoading ? (
                            <div className="support-loading">
                                <div className="support-spinner"></div>
                                <p>
                                    {detailLoading
                                        ? "Loading ticket..."
                                        : "Loading your messages..."}
                                </p>
                            </div>
                        ) : messages.length === 0 ? (
                            <div className="support-empty">
                                <FiInbox />

                                <h3>No support messages found</h3>

                                <p>
                                    You haven't submitted any messages
                                    matching this filter.
                                </p>
                            </div>
                        ) : (
                            <>
                                {messages.map((message) => (
                                    <button
                                        type="button"
                                        key={message.id}
                                        className="support-ticket-item"
                                        onClick={() => openMessage(message.id)}
                                    >
                                        <div className="ticket-item-icon">
                                            <FiMessageSquare />
                                        </div>

                                        <div className="ticket-item-content">
                                            <div className="ticket-item-title">
                                                <strong>{message.subject}</strong>

                                                <span className={`ticket-status ${message.status}`}>
                                                    {getStatusIcon(message.status)}
                                                    {getStatusLabel(message.status)}
                                                </span>
                                            </div>

                                            <p>{message.message}</p>

                                            <small>
                                                Ticket #{message.id} ·
                                                {formatDate(message.created_at)}
                                            </small>

                                            {message.admin_reply && (
                                                <span className="ticket-replied">
                                                    <FiCheckCircle />
                                                    Support team has replied
                                                </span>
                                            )}
                                        </div>

                                        <FiChevronRight className="ticket-arrow" />
                                    </button>
                                ))}

                                <div className="support-pagination">
                                    <span>
                                        Page {pagination.page} of{" "}
                                        {Math.max(1, pagination.totalPages)}
                                    </span>

                                    <div>
                                        <button
                                            type="button"
                                            disabled={page <= 1}
                                            onClick={() => goToPage(page - 1)}
                                        >
                                            <FiChevronLeft />
                                        </button>

                                        <button
                                            type="button"
                                            disabled={page >= pagination.totalPages}
                                            onClick={() => goToPage(page + 1)}
                                        >
                                            <FiChevronRight />
                                        </button>
                                    </div>
                                </div>
                            </>
                        )}

                    </section>
                )}

            </div>
        </div>
    );
};

export default MySupportMessages;
