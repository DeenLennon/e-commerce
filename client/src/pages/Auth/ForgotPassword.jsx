
import { useState } from "react";
import { Link } from "react-router-dom";

import api from "../../services/api";

import "./ForgotPassword.scss";

const ForgotPassword = () => {
    const [email, setEmail] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    const handleSubmit = async (event) => {
        event.preventDefault();

        setError("");
        setSuccess("");

        if (!email.trim()) {
            setError("Please enter your email address.");
            return;
        }

        try {
            setLoading(true);

            const response = await api.post(
                "/auth/forgot-password",
                {
                    email: email.trim().toLowerCase(),
                }
            );

            if (response.data.success) {
                setSuccess(
                    response.data.message ||
                    "If an account exists with that email, a password reset link will be sent."
                );

                setEmail("");
            }
        } catch (error) {
            console.error("Forgot password error:", error);

            setError(
                error.response?.data?.message ||
                "Unable to process your request. Please try again."
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="forgot-password-page">
            <div className="forgot-password-card">

                <div className="forgot-password-logo">
                    DL
                </div>

                <div className="forgot-password-header">
                    <h1>Forgot Password?</h1>

                    <p>
                        Don't worry! Enter the email address
                        associated with your account and we'll
                        send you a link to reset your password.
                    </p>
                </div>

                <form onSubmit={handleSubmit}>

                    {error && (
                        <div className="forgot-alert error">
                            {error}
                        </div>
                    )}

                    {success && (
                        <div className="forgot-alert success">
                            {success}
                        </div>
                    )}

                    <div className="forgot-form-group">
                        <label htmlFor="forgot-email">
                            Email Address
                        </label>

                        <input
                            id="forgot-email"
                            type="email"
                            placeholder="Enter your registered email"
                            value={email}
                            onChange={(event) =>
                                setEmail(event.target.value)
                            }
                            autoComplete="email"
                            disabled={loading}
                            required
                        />
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                    >
                        {loading
                            ? "Sending reset link..."
                            : "Send Reset Link"}
                    </button>

                </form>

                <div className="forgot-password-footer">
                    <Link to="/login">
                        ← Back to Sign In
                    </Link>
                </div>

            </div>
        </div>
    );
};

export default ForgotPassword;