
import { NavLink } from "react-router-dom";
import {
    FiHome,
    FiHelpCircle,
    FiTruck,
    FiRefreshCw,
    FiPackage,
    FiMessageCircle,
    FiInbox,
} from "react-icons/fi";

import "./SupportSidebar.scss";

const supportLinks = [
    {
        label: "Help Center",
        path: "/help",
        icon: FiHome,
        end: true,
    },
    {
        label: "Frequently Asked Questions",
        path: "/faq",
        icon: FiHelpCircle,
    },
    {
        label: "Shipping Information",
        path: "/shipping",
        icon: FiTruck,
    },
    {
        label: "Returns & Refunds",
        path: "/returns",
        icon: FiRefreshCw,
    },
    {
        label: "Track Your Order",
        path: "/track-order",
        icon: FiPackage,
    },
    {
        label: "Contact Support",
        path: "/contact",
        icon: FiMessageCircle,
    },
    {
        label: "My Support Messages",
        path: "/my-support-messages",
        icon: FiInbox,
    },
];

const SupportSidebar = () => {
    return (
        <aside className="support-sidebar">
            <div className="support-sidebar-heading">
                <h3>Support Resources</h3>
                <p>How can we help you?</p>
            </div>

            <nav className="support-sidebar-nav">
                {supportLinks.map((link) => {
                    const Icon = link.icon;

                    return (
                        <NavLink
                            key={link.path}
                            to={link.path}
                            end={link.end}
                            className={({ isActive }) =>
                                `support-sidebar-link ${
                                    isActive ? "active" : ""
                                }`
                            }
                        >
                            <Icon />
                            <span>{link.label}</span>
                        </NavLink>
                    );
                })}
            </nav>
        </aside>
    );
};

export default SupportSidebar;
