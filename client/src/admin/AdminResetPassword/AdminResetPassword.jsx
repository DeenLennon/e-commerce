import { useState } from "react";
import {
    Link,
    useNavigate,
    useSearchParams,
} from "react-router-dom";

import {
    FiArrowLeft,
    FiCheckCircle,
    FiEye,
    FiEyeOff,
    FiLock,
    FiLoader,
    FiShield,
} from "react-icons/fi";

import api from "../../services/api";
import "./AdminResetPassword.scss";

const AdminResetPassword = () => {
    const navigate = useNavigate();
    const [searchParams] = useSearchParams();

    const token = searchParams.get("token") || "";

    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    const handleSubmit = async (event) => {
        event.preventDefault();

        setError("");
        setSuccess("");

        if (!token || !/^[a-f0-9]{64}$/i.test(token)) {
            setError("This password reset link is invalid or incomplete.");
            return;
        }

        if (password.length < 8 || password.length > 72) {
            setError("Password must contain between 8 and 72 characters.");
            return;
        }

        if (password !== confirmPassword) {
            setError("Your passwords do not match.");
            return;
        }

        try {
            setLoading(true);

            const response = await api.post(
                "/admin/reset-password",
                {
                    token,
                    password,
                }
            );

            setSuccess(
                response.data?.message ||
                "Your administrator password has been reset successfully."
            );

            // Give the user time to read the success message.
            setTimeout(() => {
                navigate("/admin/login", { replace: true });
            }, 2000);
        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Unable to reset your password. Please try again."
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <main className="admin-reset">
            <section className="admin-reset__card">
                <header className="admin-reset__header">
                    <Link to="/" className="admin-reset__brand">
                        <span className="admin-reset__logo">DL</span>
                        <span>
                            DIRECT
                            <span className="admin-reset__brand-accent">
                                LINKS
                            </span>
                        </span>
                    </Link>

                    <div className="admin-reset__icon">
                        <FiShield />
                    </div>

                    <h1>Create a new password</h1>

                    <p>
                        Choose a strong password for your administrator
                        account.
                    </p>
                </header>

                <div className="admin-reset__divider" />

                {!token ? (
                    <div
                        className="admin-reset__message admin-reset__message--error"
                        role="alert"
                    >
                        This password reset link is invalid or incomplete.
                        Please request a new reset link.
                    </div>
                ) : (
                    <form
                        className="admin-reset__form"
                        onSubmit={handleSubmit}
                    >
                        {error && (
                            <div
                                className="admin-reset__message admin-reset__message--error"
                                role="alert"
                            >
                                {error}
                            </div>
                        )}

                        {success && (
                            <div
                                className="admin-reset__message admin-reset__message--success"
                                role="status"
                            >
                                <FiCheckCircle />
                                <span>{success} Redirecting to login...</span>
                            </div>
                        )}

                        <div className="admin-reset__field">
                            <label htmlFor="admin-new-password">
                                New password
                            </label>

                            <div className="admin-reset__input-wrap">
                                <FiLock />

                                <input
                                    id="admin-new-password"
                                    type={showPassword ? "text" : "password"}
                                    value={password}
                                    onChange={(event) =>
                                        setPassword(event.target.value)
                                    }
                                    placeholder="Enter your new password"
                                    autoComplete="new-password"
                                    minLength={8}
                                    maxLength={72}
                                    required
                                    disabled={loading || Boolean(success)}
                                />

                                <button
                                    type="button"
                                    className="admin-reset__toggle"
                                    onClick={() =>
                                        setShowPassword((value) => !value)
                                    }
                                    aria-label={
                                        showPassword
                                            ? "Hide password"
                                            : "Show password"
                                    }
                                    disabled={loading}
                                >
                                    {showPassword ? <FiEyeOff /> : <FiEye />}
                                </button>
                            </div>

                            <small>
                                Use between 8 and 72 characters.
                            </small>
                        </div>

                        <div className="admin-reset__field">
                            <label htmlFor="admin-confirm-password">
                                Confirm new password
                            </label>

                            <div className="admin-reset__input-wrap">
                                <FiLock />

                                <input
                                    id="admin-confirm-password"
                                    type={
                                        showConfirmPassword
                                            ? "text"
                                            : "password"
                                    }
                                    value={confirmPassword}
                                    onChange={(event) =>
                                        setConfirmPassword(event.target.value)
                                    }
                                    placeholder="Confirm your new password"
                                    autoComplete="new-password"
                                    required
                                    disabled={loading || Boolean(success)}
                                />

                                <button
                                    type="button"
                                    className="admin-reset__toggle"
                                    onClick={() =>
                                        setShowConfirmPassword((value) => !value)
                                    }
                                    aria-label={
                                        showConfirmPassword
                                            ? "Hide password"
                                            : "Show password"
                                    }
                                    disabled={loading}
                                >
                                    {showConfirmPassword
                                        ? <FiEyeOff />
                                        : <FiEye />}
                                </button>
                            </div>
                        </div>

                        <button
                            type="submit"
                            className="admin-reset__submit"
                            disabled={loading || Boolean(success)}
                        >
                            {loading ? (
                                <>
                                    <FiLoader className="admin-reset__spinner" />
                                    Resetting password...
                                </>
                            ) : (
                                "Reset administrator password"
                            )}
                        </button>
                    </form>
                )}

                <Link
                    to="/admin/login"
                    className="admin-reset__back"
                >
                    <FiArrowLeft />
                    Back to administrator login
                </Link>

                <footer className="admin-reset__footer">
                    <FiShield />
                    <span>DIRECTLINKS Administrator Security</span>
                </footer>
            </section>

            <p className="admin-reset__copyright">
                © {new Date().getFullYear()} DIRECTLINKS. All rights reserved.
            </p>
        </main>
    );
};

export default AdminResetPassword;