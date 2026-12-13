import { useState } from "react";
import {
    FiMail,
    FiMessageCircle,
    FiSend,
    FiPackage,
    FiHelpCircle,
    FiCheckCircle,
    FiAlertCircle,
} from "react-icons/fi";

import { submitContactMessage } from "../../services/supportService";
import "./Supports.scss";

const initialForm = {
    name: "",
    email: "",
    subject: "",
    message: "",
};

const ContactUs = () => {
    const [form, setForm] = useState(initialForm);
    const [loading, setLoading] = useState(false);
    const [feedback, setFeedback] = useState(null);

    const handleChange = (e) => {
        const { name, value } = e.target;

        setForm((previous) => ({
            ...previous,
            [name]: value,
        }));

        if (feedback) setFeedback(null);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setFeedback(null);
        setLoading(true);

        try {
            const response = await submitContactMessage(form);

            if (!response.success) {
                throw new Error(
                    response.message || "Unable to submit your message."
                );
            }

            setFeedback({
                type: "success",
                message: response.message,
            });

            setForm(initialForm);
        } catch (error) {
            setFeedback({
                type: "error",
                message:
                    error.response?.data?.message ||
                    error.message ||
                    "Something went wrong. Please try again.",
            });
        } finally {
            setLoading(false);
        }
    };

    return (
        <main className="support-page contact-page">
            <section className="support-hero">
                <div className="support-hero-content">
                    <span className="support-eyebrow">
                        WE ARE HERE TO HELP
                    </span>

                    <h1>Contact Us</h1>

                    <p>
                        Have a question, need assistance, or want to share
                        feedback? Send us a message and our support team
                        will get back to you.
                    </p>
                </div>
            </section>

            <div className="support-container">
                <div className="contact-layout">
                    {/* CONTACT INFORMATION */}

                    <aside className="contact-information">
                        <span className="contact-section-label">
                            CUSTOMER SUPPORT
                        </span>

                        <h2>How can we help you?</h2>

                        <p className="contact-intro">
                            We're committed to making your shopping
                            experience with DIRECTLINKS as smooth as possible.
                            Choose a support resource or send us a message.
                        </p>

                        <div className="contact-info-item">
                            <div className="contact-info-icon">
                                <FiMessageCircle />
                            </div>

                            <div>
                                <strong>General enquiries</strong>
                                <p>
                                    Send us your questions, feedback,
                                    and suggestions.
                                </p>
                            </div>
                        </div>

                        <div className="contact-info-item">
                            <div className="contact-info-icon">
                                <FiPackage />
                            </div>

                            <div>
                                <strong>Order assistance</strong>
                                <p>
                                    Need an update about an existing order?
                                    Visit our tracking page.
                                </p>
                                <a href="/track-order">
                                    Track your order
                                </a>
                            </div>
                        </div>

                        <div className="contact-info-item">
                            <div className="contact-info-icon">
                                <FiHelpCircle />
                            </div>

                            <div>
                                <strong>Help and FAQs</strong>
                                <p>
                                    Find answers to common shopping
                                    questions.
                                </p>
                                <a href="/faq">Visit FAQs</a>
                            </div>
                        </div>

                        <div className="contact-info-note">
                            <FiMail />
                            <p>
                                Please provide a valid email address so
                                our team can respond to your enquiry.
                            </p>
                        </div>
                    </aside>

                    {/* CONTACT FORM */}

                    <section className="contact-form-card">
                        <div className="contact-form-heading">
                            <h2>Send us a message</h2>
                            <p>
                                Fill in the details below and we'll receive
                                your enquiry.
                            </p>
                        </div>

                        {feedback && (
                            <div
                                className={`contact-feedback ${feedback.type}`}
                                role="alert"
                            >
                                {feedback.type === "success" ? (
                                    <FiCheckCircle />
                                ) : (
                                    <FiAlertCircle />
                                )}

                                <span>{feedback.message}</span>
                            </div>
                        )}

                        <form onSubmit={handleSubmit}>
                            <div className="contact-form-grid">
                                <div className="support-form-group">
                                    <label htmlFor="contact-name">
                                        Full Name *
                                    </label>

                                    <input
                                        id="contact-name"
                                        type="text"
                                        name="name"
                                        placeholder="Enter your full name"
                                        value={form.name}
                                        onChange={handleChange}
                                        maxLength={150}
                                        autoComplete="name"
                                        required
                                    />
                                </div>

                                <div className="support-form-group">
                                    <label htmlFor="contact-email">
                                        Email Address *
                                    </label>

                                    <input
                                        id="contact-email"
                                        type="email"
                                        name="email"
                                        placeholder="Enter your email"
                                        value={form.email}
                                        onChange={handleChange}
                                        maxLength={191}
                                        autoComplete="email"
                                        required
                                    />
                                </div>
                            </div>

                            <div className="support-form-group">
                                <label htmlFor="contact-subject">
                                    Subject *
                                </label>

                                <input
                                    id="contact-subject"
                                    type="text"
                                    name="subject"
                                    placeholder="What is your enquiry about?"
                                    value={form.subject}
                                    onChange={handleChange}
                                    maxLength={200}
                                    required
                                />
                            </div>

                            <div className="support-form-group">
                                <label htmlFor="contact-message">
                                    Your Message *
                                </label>

                                <textarea
                                    id="contact-message"
                                    name="message"
                                    placeholder="Describe how we can help you..."
                                    value={form.message}
                                    onChange={handleChange}
                                    maxLength={10000}
                                    rows={7}
                                    required
                                />
                            </div>

                            <button
                                type="submit"
                                className="contact-submit-btn"
                                disabled={loading}
                            >
                                {loading ? (
                                    "Submitting..."
                                ) : (
                                    <>
                                        <FiSend />
                                        Send Message
                                    </>
                                )}
                            </button>

                            <p className="contact-privacy-note">
                                Your information will only be used to
                                respond to your enquiry.
                            </p>
                        </form>
                    </section>
                </div>
            </div>
        </main>
    );
};

export default ContactUs;