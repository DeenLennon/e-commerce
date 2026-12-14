
import useAuth from "../../hooks/useAuth";

import { useState, useEffect, useRef } from "react";
import { NavLink, Outlet, useNavigate, useLocation, } from "react-router-dom";
import { FiGrid, FiBox, FiShoppingBag, FiTag, FiUsers, FiSettings, FiLogOut, FiMenu, FiX, FiSearch, FiBell, FiMessageSquare } from "react-icons/fi";
import "./AdminLayout.scss";

import {
    getNotifications,
    markNotificationAsRead as markNotificationAsReadApi,
    markAllNotificationsAsRead as markAllNotificationsAsReadApi,
    clearNotifications as clearNotificationsApi,
} from "../../services/notificationService";

import { searchAdmin } from "../../services/adminService";

const AdminLayout = () => {
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const navigate = useNavigate();

    const location = useLocation();

    const [searchQuery, setSearchQuery] = useState("");
    const [searchResults, setSearchResults] = useState(null);
    const [searchLoading, setSearchLoading] = useState(false);
    const [searchError, setSearchError] = useState("");
    const [searchOpen, setSearchOpen] = useState(false);

    const { admin, logoutAdmin } = useAuth();

    const [notificationOpen, setNotificationOpen] = useState(false);

    const notificationRef = useRef(null);

    const [notifications, setNotifications] = useState([]);
    const [notificationLoading, setNotificationLoading] = useState(true);
    const [notificationError, setNotificationError] = useState("");


    const navigation = [
        {
            label: "Dashboard",
            icon: FiGrid,
            path: "/admin",
            end: true,
        },
        {
            label: "Products",
            icon: FiBox,
            path: "/admin/products",
        },
        {
            label: "Categories",
            icon: FiTag,
            path: "/admin/categories",
        },
        {
            label: "Orders",
            icon: FiShoppingBag,
            path: "/admin/orders",
        },
        {
            label: "Customers",
            icon: FiUsers,
            path: "/admin/customers",
        },
        {
            label: "Support Messages",
            icon: FiMessageSquare,
            path: "/admin/support-messages",
        },
    ];

    const getSearchScope = () => {
        const path = location.pathname;

        if (path.startsWith("/admin/products")) return "products";
        if (path.startsWith("/admin/categories")) return "categories";
        if (path.startsWith("/admin/orders")) return "orders";
        if (path.startsWith("/admin/customers")) return "customers";

        if (path.startsWith("/admin/support-messages")) {
            return "support";
        }

        // Dashboard and other admin pages use global search.
        return "all";
    };

    const searchScope = getSearchScope();

    const handleLogout = async () => {
        await logoutAdmin();
        navigate("/admin/login", { replace: true });
    };

    const unreadCount = notifications.filter(
        (notification) => !Number(notification.is_read)
    ).length;

    const markAsRead = async (id) => {
        try {
            await markNotificationAsReadApi(id);

            setNotifications((previous) =>
                previous.map((notification) =>
                    notification.id === id
                        ? { ...notification, is_read: 1 }
                        : notification
                )
            );
        } catch (error) {
            console.error("Mark notification as read error:", error);
            setNotificationError("Unable to update notification.");
        }
    };

    const markAllAsRead = async () => {
        try {
            await markAllNotificationsAsReadApi();

            setNotifications((previous) =>
                previous.map((notification) => ({
                    ...notification,
                    is_read: 1,
                }))
            );

            setNotificationError("");
        } catch (error) {
            console.error("Mark all as read error:", error);
            setNotificationError("Unable to update notifications.");
        }
    };

    const handleClearNotifications = async () => {
        try {
            await clearNotificationsApi();
            setNotifications([]);
            setNotificationError("");
        } catch (error) {
            console.error("Clear notifications error:", error);
            setNotificationError("Unable to clear notifications.");
        }
    };

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (
                notificationRef.current &&
                !notificationRef.current.contains(event.target)
            ) {
                setNotificationOpen(false);
            }
        };

        document.addEventListener("mousedown", handleClickOutside);

        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, []);

    useEffect(() => {
        let cancelled = false;

        const fetchNotifications = async () => {
            try {
                const response = await getNotifications();

                if (!cancelled) {
                    setNotifications(response.data || []);
                    setNotificationError("");
                }
            } catch (error) {
                if (!cancelled) {
                    console.error("Fetch notifications error:", error);
                    setNotificationError(
                        "Unable to load notifications."
                    );
                }
            } finally {
                if (!cancelled) {
                    setNotificationLoading(false);
                }
            }
        };

        fetchNotifications();

        // Refresh periodically until Socket.IO is implemented.
        const intervalId = setInterval(fetchNotifications, 30000);

        return () => {
            cancelled = true;
            clearInterval(intervalId);
        };
    }, []);

    useEffect(() => {
        const query = searchQuery.trim();

        if (!query) {
            setSearchResults(null);
            setSearchLoading(false);
            setSearchError("");
            return;
        }

        let cancelled = false;

        const timeoutId = setTimeout(async () => {
            try {
                setSearchLoading(true);
                setSearchError("");

                const response = await searchAdmin(query, searchScope);

                if (!cancelled) {
                    setSearchResults(response.results);
                    setSearchOpen(true);
                }
            } catch (error) {
                if (!cancelled) {
                    console.error("Admin search error:", error);

                    setSearchError(
                        error.response?.data?.message ||
                        "Unable to search. Please try again."
                    );

                    setSearchResults(null);
                }
            } finally {
                if (!cancelled) {
                    setSearchLoading(false);
                }
            }
        }, 350);

        return () => {
            cancelled = true;
            clearTimeout(timeoutId);
        };
    }, [searchQuery, searchScope]);

    const formatSearchCurrency = (amount) => {
        return new Intl.NumberFormat("en-NG", {
            style: "currency",
            currency: "NGN",
            maximumFractionDigits: 0,
        }).format(Number(amount) || 0);
    };

    const searchSections = [
        {
            key: "products",
            title: "Products",
            path: "/admin/products",
            getName: (item) => item.name,
            getDescription: (item) =>
                `${item.sku || "No SKU"} · ${item.category_name || "Uncategorised"}`,
        },
        {
            key: "categories",
            title: "Categories",
            path: "/admin/categories",
            getName: (item) => item.name,
            getDescription: (item) =>
                `${item.product_count} products`,
        },
        {
            key: "customers",
            title: "Customers",
            path: "/admin/customers",
            getName: (item) =>
                `${item.first_name} ${item.last_name}`,
            getDescription: (item) => item.email,
        },
        {
            key: "orders",
            title: "Orders",
            path: "/admin/orders",
            getName: (item) =>
                item.order_number || `Order #${item.id}`,
            getDescription: (item) =>
                `${item.order_status} · ${formatSearchCurrency(item.total_amount)}`,
        },
        {
            key: "supportMessages",
            title: "Support Messages",
            path: "/admin/support-messages",
            getName: (item) => item.subject,
            getDescription: (item) =>
                `${item.name} · ${item.email}`,
        },
    ];


    const handleSearchResultClick = (section, item) => {
        setSearchOpen(false);
        setSearchQuery("");
        setSearchResults(null);

        switch (section) {
            case "products":
                navigate(`/admin/products/${item.id}/edit`);
                break;

            case "categories":
                navigate("/admin/categories");
                break;

            case "orders":
                navigate("/admin/orders", {
                    state: {
                        openOrderId: item.id,
                    },
                });
                break;

            case "customers":
                navigate("/admin/customers", {
                    state: {
                        openCustomerId: item.id,
                    },
                });
                break;

            case "supportMessages":
                navigate("/admin/support-messages", {
                    state: { openSupportMessageId: item.id },
                });
                break;

            default:
                break;
        }
    };


    const totalSearchResults = searchResults
        ? Object.values(searchResults).reduce(
            (total, items) => total + items.length,
            0
        )
        : 0;

    return (
        <div className="admin-layout">
            {/* Mobile Overlay */}
            {sidebarOpen && (
                <div
                    className="sidebar-overlay"
                    onClick={() => setSidebarOpen(false)}
                />
            )}

            {/* Sidebar */}
            <aside
                className={`admin-sidebar ${sidebarOpen ? "sidebar-open" : ""
                    }`}
            >
                {/* Logo */}
                <div className="admin-logo">
                    <div className="logo-mark">DL</div>

                    <div className="logo-text">
                        <strong>DirectLinks</strong>
                        <span>ADMIN PANEL</span>
                    </div>

                    <button
                        type="button"
                        className="mobile-close"
                        onClick={() => setSidebarOpen(false)}
                    >
                        <FiX />
                    </button>
                </div>

                {/* Navigation */}
                <nav className="admin-navigation">
                    <span className="navigation-title">
                        MAIN MENU
                    </span>

                    {navigation.map((item) => (
                        <NavLink
                            key={item.path}
                            to={item.path}
                            end={item.end}
                            onClick={() => setSidebarOpen(false)}
                            className={({ isActive }) =>
                                `admin-nav-link ${isActive ? "active" : ""}`
                            }
                        >
                            <span className="nav-icon">
                                <item.icon />
                            </span>

                            <span>{item.label}</span>
                        </NavLink>
                    ))}
                </nav>

                {/* Bottom Navigation */}
                <div className="sidebar-bottom">
                    <span className="navigation-title">
                        ACCOUNT
                    </span>
                    <NavLink
                        to="/admin/settings"
                        onClick={() => setSidebarOpen(false)}
                        className={({ isActive }) =>
                            `sidebar-action ${isActive ? "active" : ""}`
                        }
                    >
                        <span className="nav-icon">
                            <FiSettings />
                        </span>

                        <span>Settings</span>
                    </NavLink>

                    <button
                        type="button"
                        className="sidebar-action logout"
                        onClick={handleLogout}
                    >
                        <span className="nav-icon">
                            <FiLogOut />
                        </span>
                        <span>Logout</span>
                    </button>
                </div>
            </aside>

            {/* Main Area */}
            <div className="admin-main">
                {/* Topbar */}
                <header className="admin-topbar">
                    <div className="topbar-left">
                        <button
                            type="button"
                            className="mobile-menu-button"
                            onClick={() => setSidebarOpen(true)}
                        >
                            <FiMenu />
                        </button>

                        <div className="admin-search-wrapper">
                            <div className="admin-search">
                                <FiSearch className="srch" />

                                <input
                                    type="text"
                                    value={searchQuery}
                                    placeholder={
                                        searchScope === "all"
                                            ? "Search everything..."
                                            : `Search ${searchScope.replace("-", " ")}...`
                                    }
                                    onChange={(e) => {
                                        setSearchQuery(e.target.value);
                                        setSearchOpen(true);
                                    }}
                                    onFocus={() => {
                                        if (searchQuery.trim()) {
                                            setSearchOpen(true);
                                        }
                                    }}
                                    onKeyDown={(e) => {
                                        if (e.key === "Escape") {
                                            setSearchOpen(false);
                                        }
                                    }}
                                />

                                {searchQuery && (
                                    <button
                                        type="button"
                                        className="admin-search-clear"
                                        onClick={() => {
                                            setSearchQuery("");
                                            setSearchResults(null);
                                            setSearchOpen(false);
                                        }}
                                        aria-label="Clear search"
                                    >
                                        <FiX />
                                    </button>
                                )}
                            </div>

                            {searchOpen && searchQuery.trim() && (
                                <div className="admin-search-dropdown">

                                    {searchLoading && (
                                        <div className="admin-search-message">
                                            Searching...
                                        </div>
                                    )}

                                    {searchError && (
                                        <div className="admin-search-message error">
                                            {searchError}
                                        </div>
                                    )}

                                    {!searchLoading && !searchError && searchResults && (
                                        <>
                                            <div className="admin-search-summary">
                                                {totalSearchResults} result
                                                {totalSearchResults !== 1 ? "s" : ""} found
                                            </div>

                                            {totalSearchResults === 0 ? (
                                                <div className="admin-search-message">
                                                    No results found for "{searchQuery}".
                                                </div>
                                            ) : (
                                                searchSections.map((section) => {
                                                    const items =
                                                        searchResults[section.key] || [];

                                                    if (items.length === 0) return null;

                                                    return (
                                                        <div
                                                            className="admin-search-section"
                                                            key={section.key}
                                                        >
                                                            <h4>{section.title}</h4>

                                                            {items.map((item) => (
                                                                <button
                                                                    type="button"
                                                                    className="admin-search-result"
                                                                    key={item.id}
                                                                    onClick={() =>
                                                                        handleSearchResultClick(
                                                                            section.key,
                                                                            item
                                                                        )
                                                                    }
                                                                >
                                                                    <span className="admin-search-result-info">
                                                                        <strong>
                                                                            {section.getName(item)}
                                                                        </strong>

                                                                        <small>
                                                                            {section.getDescription(item)}
                                                                        </small>

                                                                        {section.key === "products" && (
                                                                            <span className="admin-search-analytics">
                                                                                <span>
                                                                                    Sold: {item.units_sold}
                                                                                </span>

                                                                                <span>
                                                                                    Revenue: {
                                                                                        formatSearchCurrency(
                                                                                            item.revenue
                                                                                        )
                                                                                    }
                                                                                </span>

                                                                                <span>
                                                                                    Stock: {
                                                                                        item.stock_quantity
                                                                                    }
                                                                                </span>
                                                                            </span>
                                                                        )}
                                                                    </span>
                                                                </button>
                                                            ))}
                                                        </div>
                                                    );
                                                })
                                            )}
                                        </>
                                    )}
                                </div>
                            )}
                        </div>

                    </div>

                    <div className="topbar-right">

                        <div className="notification-wrapper" ref={notificationRef}>
                            <button
                                type="button"
                                className="notification-button"
                                title="Notifications"
                                aria-label={`Notifications, ${unreadCount} unread`}
                                aria-expanded={notificationOpen}
                                onClick={() =>
                                    setNotificationOpen((previous) => !previous)
                                }
                            >
                                <FiBell />

                                {unreadCount > 0 && (
                                    <span className="notification-badge">
                                        {unreadCount > 9 ? "9+" : unreadCount}
                                    </span>
                                )}
                            </button>

                            {notificationOpen && (
                                <div className="notification-dropdown">
                                    <div className="notification-header">
                                        <div>
                                            <h3>Notifications</h3>
                                            <span>
                                                {unreadCount} unread
                                            </span>
                                        </div>

                                        <button
                                            type="button"
                                            onClick={markAllAsRead}
                                            disabled={unreadCount === 0}
                                        >
                                            Mark all read
                                        </button>
                                    </div>

                                    <div className="notification-list">
                                        {notificationLoading ? (
                                            <p className="notification-status">
                                                Loading notifications...
                                            </p>
                                        ) : notificationError ? (
                                            <p className="notification-status">
                                                {notificationError}
                                            </p>
                                        ) : notifications.length === 0 ? (
                                            <div className="notification-empty">
                                                <FiBell />
                                                <p>No notifications yet</p>
                                            </div>
                                        ) : (
                                            notifications.map((notification) => (
                                                <button
                                                    type="button"
                                                    key={notification.id}
                                                    className={`notification-item ${Number(notification.is_read) ? "read" : "unread"
                                                        }`}
                                                    onClick={() => markAsRead(notification.id)}
                                                >
                                                    <span className="notification-indicator" />

                                                    <span className="notification-details">
                                                        <strong>{notification.title}</strong>

                                                        <span>{notification.message}</span>

                                                        <small>
                                                            {new Date(
                                                                notification.created_at
                                                            ).toLocaleString()}
                                                        </small>
                                                    </span>
                                                </button>
                                            ))
                                        )}
                                    </div>


                                    {notifications.length > 0 && (
                                        <div className="notification-footer">
                                            <button
                                                type="button"
                                                onClick={handleClearNotifications}
                                            >
                                                Clear all notifications
                                            </button>
                                        </div>
                                    )}
                                </div>
                            )}
                        </div>


                        <div className="admin-profile">
                            <div className="admin-avatar">
                                {admin?.first_name?.charAt(0)}
                                {admin?.last_name?.charAt(0)}
                            </div>

                            <div className="admin-profile-info">
                                <strong>
                                    {admin?.first_name} {admin?.last_name}
                                </strong>

                                <span>
                                    {admin?.role}
                                </span>
                            </div>
                        </div>
                    </div>
                </header>

                {/* Page Content */}
                <main className="admin-content">
                    <Outlet />
                </main>
            </div>
        </div>
    );
};

export default AdminLayout;