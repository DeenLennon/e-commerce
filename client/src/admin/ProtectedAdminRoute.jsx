
import {
    Navigate,
    Outlet,
    useLocation,
} from "react-router-dom";

import useAuth from "../hooks/useAuth";

const ProtectedAdminRoute = () => {
    const {
        admin,
        adminLoading,
    } = useAuth();

    const location = useLocation();

    // Wait for the admin session check
    if (adminLoading) {
        return (
            <div
                style={{
                    minHeight: "100vh",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "16px",
                }}
            >
                Checking administrator authentication...
            </div>
        );
    }

    // No administrator session
    if (!admin) {
        return (
            <Navigate
                to="/admin/login"
                replace
                state={{ from: location }}
            />
        );
    }

    // Reject non-admin accounts
    if (admin.role !== "admin") {
        return (
            <Navigate
                to="/"
                replace
            />
        );
    }

    return <Outlet />;
};

export default ProtectedAdminRoute;
