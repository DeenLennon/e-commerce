
import {
    FiShoppingBag,
    FiPackage,
    FiTruck,
    FiCheckCircle,
    FiXCircle,
} from "react-icons/fi";

import "./OrderTrackingTimeline.scss";

const statuses = [
    {
        value: "pending",
        label: "Order Placed",
        description: "Your order has been received.",
        icon: FiShoppingBag,
    },
    {
        value: "processing",
        label: "Processing",
        description: "Your order is being prepared.",
        icon: FiPackage,
    },
    {
        value: "shipped",
        label: "Shipped",
        description: "Your order is on its way.",
        icon: FiTruck,
    },
    {
        value: "delivered",
        label: "Delivered",
        description: "Your order has been delivered.",
        icon: FiCheckCircle,
    },
];

const OrderTrackingTimeline = ({ status }) => {
    const currentStatus = status?.toLowerCase();
    const currentIndex = statuses.findIndex(
        (item) => item.value === currentStatus
    );

    if (currentStatus === "cancelled") {
        return (
            <div className="order-timeline-cancelled">
                <FiXCircle />

                <div>
                    <strong>Order Cancelled</strong>
                    <p>
                        This order has been cancelled.
                        Contact our support team if you need assistance.
                    </p>
                </div>
            </div>
        );
    }

    if (currentIndex === -1) {
        return (
            <div className="order-timeline-unknown">
                <p>
                    Current order status:
                    {" "}
                    <strong>{status || "Unavailable"}</strong>
                </p>
                <p>
                    Please contact support if you need clarification
                    about your order.
                </p>
            </div>
        );
    }

    return (
        <div className="order-tracking-timeline">
            {statuses.map((item, index) => {
                const Icon = item.icon;
                const completed = currentIndex >= index;
                const active = currentIndex === index;

                return (
                    <div
                        className={`order-timeline-step ${
                            completed ? "completed" : ""
                        } ${active ? "active" : ""}`}
                        key={item.value}
                    >
                        <div className="order-timeline-icon">
                            <Icon />
                        </div>

                        <div className="order-timeline-info">
                            <strong>{item.label}</strong>
                            <p>{item.description}</p>
                        </div>
                    </div>
                );
            })}
        </div>
    );
};

export default OrderTrackingTimeline;
