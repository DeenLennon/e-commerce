import { useState } from "react";
import { Link } from "react-router-dom";
import {
    FiArrowLeft,
    FiCheckCircle,
    FiLoader,
    FiMail,
    FiShield,
} from "react-icons/fi";

import api from "../../services/api";
import "./AdminForgotPassword.scss";

const AdminForgotPassword = () => {
    const [email, setEmail] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    const handleSubmit = async (event) => {
        event.preventDefault();

        setError("");
        setSuccess("");

        if (!email.trim()) {
            setError("Please enter your administrator email address.");
            return;
        }

        try {
            setLoading(true);

            const response = await api.post(
                "/admin/forgot-password",
                { email: email.trim() }
            );

            setSuccess(
                response.data?.message ||
                "If an active administrator account exists with that email, a password reset link will be sent."
            );
        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Unable to process your request. Please try again."
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <main className="admin-forgot">
            <section className="admin-forgot__card">
                <header className="admin-forgot__header">
                    <Link to="/" className="admin-forgot__brand">
                        <span className="admin-forgot__logo">DL</span>
                        <span>
                            DIRECT
                            <span className="admin-forgot__brand-accent">
                                LINKS
                            </span>
                        </span>
                    </Link>

                    <div className="admin-forgot__icon">
                        <FiShield />
                    </div>

                    <h1>Forgot your password?</h1>

                    <p>
                        Enter the email address associated with your
                        administrator account. We'll send you a link to
                        reset your password.
                    </p>
                </header>

                <div className="admin-forgot__divider" />

                <form
                    className="admin-forgot__form"
                    onSubmit={handleSubmit}
                >
                    {error && (
                        <div
                            className="admin-forgot__message admin-forgot__message--error"
                            role="alert"
                        >
                            {error}
                        </div>
                    )}

                    {success && (
                        <div
                            className="admin-forgot__message admin-forgot__message--success"
                            role="status"
                        >
                            <FiCheckCircle />
                            <span>{success}</span>
                        </div>
                    )}

                    <div className="admin-forgot__field">
                        <label htmlFor="admin-forgot-email">
                            Administrator email
                        </label>

                        <div className="admin-forgot__input-wrap">
                            <FiMail />

                            <input
                                id="admin-forgot-email"
                                type="email"
                                value={email}
                                onChange={(event) =>
                                    setEmail(event.target.value)
                                }
                                placeholder="admin@directlinks.com"
                                autoComplete="email"
                                required
                                disabled={loading}
                            />
                        </div>
                    </div>

                    <button
                        type="submit"
                        className="admin-forgot__submit"
                        disabled={loading}
                    >
                        {loading ? (
                            <>
                                <FiLoader className="admin-forgot__spinner" />
                                Sending request...
                            </>
                        ) : (
                            "Send reset link"
                        )}
                    </button>
                </form>

                <Link
                    to="/admin/login"
                    className="admin-forgot__back"
                >
                    <FiArrowLeft />
                    Back to administrator login
                </Link>

                <footer className="admin-forgot__footer">
                    <FiShield />
                    <span>DIRECTLINKS Administrator Security</span>
                </footer>
            </section>

            <p className="admin-forgot__copyright">
                © {new Date().getFullYear()} DIRECTLINKS. All rights reserved.
            </p>
        </main>
    );
};

export default AdminForgotPassword;