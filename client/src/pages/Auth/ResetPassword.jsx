
import { useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";

import api from "../../services/api";

import "./ResetPassword.scss";

const ResetPassword = () => {
    const navigate = useNavigate();
    const [searchParams] = useSearchParams();

    const token = searchParams.get("token");

    const [formData, setFormData] = useState({
        password: "",
        confirmPassword: "",
    });

    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    const handleChange = (event) => {
        const { name, value } = event.target;

        setFormData((previous) => ({
            ...previous,
            [name]: value,
        }));
    };

    const handleSubmit = async (event) => {
        event.preventDefault();

        setError("");
        setSuccess("");

        if (!token) {
            setError("Invalid password reset link.");
            return;
        }

        if (formData.password.length < 8) {
            setError("Password must contain at least 8 characters.");
            return;
        }

        if (formData.password !== formData.confirmPassword) {
            setError("Passwords do not match.");
            return;
        }

        try {
            setLoading(true);

            const response = await api.post(
                "/auth/reset-password",
                {
                    token,
                    password: formData.password,
                }
            );

            if (response.data.success) {
                setSuccess(
                    response.data.message ||
                    "Your password has been reset successfully."
                );

                setFormData({
                    password: "",
                    confirmPassword: "",
                });

                setTimeout(() => {
                    navigate("/login", { replace: true });
                }, 2000);
            }
        } catch (error) {
            console.error("Reset password error:", error);

            setError(
                error.response?.data?.message ||
                "Unable to reset your password. Please try again."
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="reset-password-page">
            <div className="reset-password-card">

                <div className="reset-password-logo">
                    DL
                </div>

                <div className="reset-password-header">
                    <h1>Create New Password</h1>

                    <p>
                        Choose a strong password for your
                        DIRECTLINKS account.
                    </p>
                </div>

                {!token ? (
                    <div className="reset-alert error">
                        This password reset link is invalid.
                        Please request a new one.

                        <Link to="/forgot-password">
                            Request another reset link
                        </Link>
                    </div>
                ) : (
                    <form onSubmit={handleSubmit}>

                        {error && (
                            <div className="reset-alert error">
                                {error}
                            </div>
                        )}

                        {success && (
                            <div className="reset-alert success">
                                {success}
                            </div>
                        )}

                        <div className="reset-form-group">
                            <label htmlFor="new-password">
                                New Password
                            </label>

                            <div className="reset-password-input">
                                <input
                                    id="new-password"
                                    type={showPassword ? "text" : "password"}
                                    name="password"
                                    value={formData.password}
                                    onChange={handleChange}
                                    placeholder="Enter new password"
                                    autoComplete="new-password"
                                    disabled={loading || !!success}
                                    required
                                />

                                <button
                                    type="button"
                                    onClick={() =>
                                        setShowPassword((previous) => !previous)
                                    }
                                >
                                    {showPassword ? "Hide" : "Show"}
                                </button>
                            </div>

                            <small>
                                Use at least 8 characters.
                            </small>
                        </div>

                        <div className="reset-form-group">
                            <label htmlFor="confirm-password">
                                Confirm New Password
                            </label>

                            <div className="reset-password-input">
                                <input
                                    id="confirm-password"
                                    type={
                                        showConfirmPassword
                                            ? "text"
                                            : "password"
                                    }
                                    name="confirmPassword"
                                    value={formData.confirmPassword}
                                    onChange={handleChange}
                                    placeholder="Confirm new password"
                                    autoComplete="new-password"
                                    disabled={loading || !!success}
                                    required
                                />

                                <button
                                    type="button"
                                    onClick={() =>
                                        setShowConfirmPassword(
                                            (previous) => !previous
                                        )
                                    }
                                >
                                    {showConfirmPassword ? "Hide" : "Show"}
                                </button>
                            </div>
                        </div>

                        <button
                            type="submit"
                            className="reset-submit-button"
                            disabled={loading || !!success}
                        >
                            {loading
                                ? "Resetting password..."
                                : "Reset Password"}
                        </button>

                    </form>
                )}

                <div className="reset-password-footer">
                    <Link to="/login">
                        ← Back to Sign In
                    </Link>
                </div>

            </div>
        </div>
    );
};

export default ResetPassword;
