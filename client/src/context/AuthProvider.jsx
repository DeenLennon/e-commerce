
import {
    useCallback,
    useEffect,
    useState,
} from "react";

import AuthContext from "./AuthContext";
import api from "../services/api";

const AuthProvider = ({ children }) => {
    // Independent customer and administrator sessions
    const [user, setUser] = useState(null);
    const [admin, setAdmin] = useState(null);

    const [loading, setLoading] = useState(true);
    const [adminLoading, setAdminLoading] = useState(true);

    // =====================================================
    // CUSTOMER: FETCH CURRENT SESSION
    // =====================================================

    const fetchCurrentUser = useCallback(async () => {
        try {
            const response = await api.get("/auth/me");

            if (response.data.success) {
                setUser(
                    response.data.user ||
                    response.data.customer ||
                    null
                );
            } else {
                setUser(null);
            }
        } catch (error) {
            const status = error.response?.status;

            if (status === 401 || status === 403) {
                setUser(null);
            } else {
                console.error(
                    "Unable to verify customer session:",
                    error
                );
            }
        } finally {
            setLoading(false);
        }
    }, []);

    // =====================================================
    // ADMIN: FETCH CURRENT SESSION
    // =====================================================

    const fetchCurrentAdmin = useCallback(async () => {
        try {
            const response = await api.get("/admin/me");

            if (response.data.success) {
                setAdmin(
                    response.data.user ||
                    response.data.admin ||
                    null
                );
            } else {
                setAdmin(null);
            }
        } catch (error) {
            const status = error.response?.status;

            if (status === 401 || status === 403) {
                setAdmin(null);
            } else {
                console.error(
                    "Unable to verify admin session:",
                    error
                );
            }
        } finally {
            setAdminLoading(false);
        }
    }, []);

    // =====================================================
    // CUSTOMER: LOGIN
    // =====================================================

    const login = async (email, password) => {
        const response = await api.post("/auth/login", {
            email,
            password,
        });

        if (response.data.success) {
            setUser(
                response.data.user ||
                response.data.customer ||
                null
            );
        }

        return response.data;
    };

    // =====================================================
    // ADMIN: LOGIN
    // =====================================================

    const loginAdmin = async (email, password) => {
        const response = await api.post("/admin/login", {
            email,
            password,
        });

        if (response.data.success) {
            setAdmin(
                response.data.user ||
                response.data.admin ||
                null
            );
        }

        return response.data;
    };

    // =====================================================
    // CUSTOMER: LOGOUT
    // =====================================================

    const logout = async () => {
        try {
            await api.post("/auth/logout");
        } catch (error) {
            console.error(
                "Customer logout error:",
                error
            );
        } finally {
            setUser(null);
        }
    };

    // =====================================================
    // ADMIN: LOGOUT
    // =====================================================

    const logoutAdmin = async () => {
        try {
            await api.post("/admin/logout");
        } catch (error) {
            console.error(
                "Admin logout error:",
                error
            );
        } finally {
            setAdmin(null);
        }
    };

    // =====================================================
    // INITIAL AUTHENTICATION CHECKS
    // =====================================================

    useEffect(() => {
        fetchCurrentUser();
        fetchCurrentAdmin();
    }, [
        fetchCurrentUser,
        fetchCurrentAdmin,
    ]);

    return (
        <AuthContext.Provider
            value={{
                // Customer authentication
                user,
                loading,
                login,
                logout,
                fetchCurrentUser,

                // Admin authentication
                admin,
                adminLoading,
                loginAdmin,
                logoutAdmin,
                fetchCurrentAdmin,
            }}
        >
            {children}
        </AuthContext.Provider>
    );
};

export default AuthProvider;
