
import { useState } from "react";
import { Link } from "react-router-dom";

import {
    FiPackage,
    FiSearch,
    FiXCircle,
    FiMapPin,
    FiCreditCard,
    FiShoppingBag,
    FiClock,
} from "react-icons/fi";

import api from "../../services/api";
import OrderTrackingTimeline from "../../components/Support/OrderTrackingTimeline";

import "./Supports.scss";

const API_ORIGIN = api.defaults.baseURL.replace(/\/api\/?$/, "");

const formatCurrency = (amount) => {
    return new Intl.NumberFormat("en-NG", {
        style: "currency",
        currency: "NGN",
    }).format(Number(amount) || 0);
};

const formatDate = (date) => {
    if (!date) return "Unavailable";

    return new Date(date).toLocaleDateString("en-NG", {
        day: "numeric",
        month: "long",
        year: "numeric",
    });
};

const getProductImageUrl = (imageUrl) => {
    if (!imageUrl) return null;

    if (/^https?:\/\//i.test(imageUrl)) {
        return imageUrl;
    }

    return `${API_ORIGIN}/${imageUrl.replace(/^\/+/, "")}`;
};

const TrackOrder = () => {
    const [form, setForm] = useState({
        order_number: "",
        email: "",
    });

    const [order, setOrder] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value,
        });
    };

    const handleTrackOrder = async (e) => {
        e.preventDefault();

        setError("");
        setOrder(null);
        setLoading(true);

        try {
            const response = await api.post(
                "/support/track-order",
                {
                    order_number: form.order_number.trim(),
                    email: form.email.trim(),
                }
            );

            if (response.data.success) {
                setOrder(response.data.order);
            } else {
                setError(
                    response.data.message ||
                    "Unable to find your order."
                );
            }
        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Something went wrong. Please try again."
            );
        } finally {
            setLoading(false);
        }
    };

    const currentStatus = order?.order_status?.toLowerCase();

    return (
        <div className="support-page track-order-page">

            <div className="support-hero">
                <div className="support-hero-content">
                    <span className="support-eyebrow">
                        ORDER SUPPORT
                    </span>

                    <h1>Track Your Order</h1>

                    <p>
                        Stay updated on your DIRECTLINKS purchase.
                        Enter your order details to see its current status.
                    </p>
                </div>
            </div>

            <div className="support-container">

                <div className="track-search-card">

                    <div className="track-icon">
                        <FiPackage />
                    </div>

                    <h2>Where is your order?</h2>

                    <p>
                        Enter your order number and the email address
                        you used when placing your order.
                    </p>

                    <form onSubmit={handleTrackOrder}>

                        <div className="support-form-group">
                            <label htmlFor="order_number">
                                Order Number
                            </label>

                            <input
                                id="order_number"
                                name="order_number"
                                type="text"
                                placeholder="e.g. ORD-123456789-1234"
                                value={form.order_number}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="support-form-group">
                            <label htmlFor="email">
                                Email Address
                            </label>

                            <input
                                id="email"
                                name="email"
                                type="email"
                                placeholder="Enter your order email"
                                value={form.email}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        {error && (
                            <div className="track-error">
                                <FiXCircle />
                                <span>{error}</span>
                            </div>
                        )}

                        <button
                            type="submit"
                            disabled={loading}
                            className="track-submit-btn"
                        >
                            {loading ? (
                                "Searching..."
                            ) : (
                                <>
                                    <FiSearch />
                                    Track Order
                                </>
                            )}
                        </button>

                    </form>
                </div>

                {order && (
                    <div className="tracking-results">

                        <div className="tracking-header">

                            <div>
                                <span>ORDER NUMBER</span>

                                <h2>{order.order_number}</h2>

                                <p>
                                    Placed on {formatDate(order.created_at)}
                                </p>
                            </div>

                            <span
                                className={`order-status-badge ${currentStatus || ""}`}
                            >
                                {currentStatus?.replace("_", " ") || "Unknown"}
                            </span>

                        </div>

                        {/* ORDER PROGRESS */}

                        <div className="tracking-card">

                            <h3>Delivery Progress</h3>

                            <OrderTrackingTimeline
                                status={currentStatus}
                            />

                        </div>

                        {/* SHIPPING INFORMATION */}

                        <div className="tracking-card">

                            <h3>
                                <FiMapPin />
                                Delivery Information
                            </h3>

                            <div className="tracking-details-grid">

                                <div>
                                    <span>Recipient</span>

                                    <strong>
                                        {order.shipping_first_name}{" "}
                                        {order.shipping_last_name}
                                    </strong>
                                </div>

                                <div>
                                    <span>Destination</span>

                                    <strong>
                                        {[
                                            order.shipping_city,
                                            order.shipping_state,
                                            order.shipping_country,
                                        ]
                                            .filter(Boolean)
                                            .join(", ")}
                                    </strong>
                                </div>

                            </div>

                        </div>

                        {/* PAYMENT INFORMATION */}

                        <div className="tracking-card">

                            <h3>
                                <FiCreditCard />
                                Payment Information
                            </h3>

                            <div className="tracking-details-grid">

                                <div>
                                    <span>Payment Status</span>

                                    <strong
                                        className={`payment-status ${order.payment_status || ""}`}
                                    >
                                        {order.payment_status?.replace("_", " ") || "Unavailable"}
                                    </strong>
                                </div>

                                <div>
                                    <span>Order Total</span>

                                    <strong>
                                        {formatCurrency(order.total_amount)}
                                    </strong>
                                </div>

                            </div>

                        </div>

                        {/* ORDERED PRODUCTS */}

                        <div className="tracking-card">

                            <h3>
                                <FiShoppingBag />
                                Items in Your Order
                            </h3>

                            <div className="tracked-products">

                                {order.items?.map((item) => (
                                    <div
                                        className="tracked-product"
                                        key={item.id}
                                    >
                                        <div className="tracked-product-image">

                                            {item.image_url ? (
                                                <img
                                                    src={getProductImageUrl(item.image_url)}
                                                    alt={item.product_name}
                                                />
                                            ) : (
                                                <FiPackage />
                                            )}

                                        </div>

                                        <div className="tracked-product-info">

                                            <strong>
                                                {item.product_name}
                                            </strong>

                                            <span>
                                                Quantity: {item.quantity}
                                            </span>

                                            <span>
                                                {formatCurrency(item.price)} each
                                            </span>

                                        </div>

                                        <strong className="tracked-product-total">
                                            {formatCurrency(item.subtotal)}
                                        </strong>
                                    </div>
                                ))}

                            </div>

                            <div className="tracking-total">

                                <div>
                                    <span>Subtotal</span>

                                    <strong>
                                        {formatCurrency(order.subtotal)}
                                    </strong>
                                </div>

                                <div>
                                    <span>Shipping Fee</span>

                                    <strong>
                                        {formatCurrency(order.shipping_fee)}
                                    </strong>
                                </div>

                                <div>
                                    <span>Discount</span>

                                    <strong>
                                        -{formatCurrency(order.discount)}
                                    </strong>
                                </div>

                                <div className="grand-total">
                                    <span>Total</span>

                                    <strong>
                                        {formatCurrency(order.total_amount)}
                                    </strong>
                                </div>

                            </div>

                        </div>

                    </div>
                )}

                <div className="track-help">
                    <FiClock />

                    <div>
                        <strong>Need help with your order?</strong>

                        <p>
                            Contact our support team if you have questions
                            about your delivery.
                        </p>

                        <Link to="/contact">
                            Contact Us
                        </Link>
                    </div>
                </div>

            </div>
        </div>
    );
};

export default TrackOrder;
