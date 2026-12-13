
import { useMemo, useState } from "react";
import { Link } from "react-router-dom";

import {
    FiPackage,
    FiTruck,
    FiRefreshCw,
    FiCreditCard,
    FiUser,
    FiMessageCircle,
    FiArrowRight,
    FiShoppingBag,
} from "react-icons/fi";

import SupportHero from "../../components/Support/SupportHero";
import SupportSearch from "../../components/Support/SupportSearch";
import SupportSidebar from "../../components/Support/SupportSidebar";
import FAQAccordion from "../../components/Support/FAQAccordion";
import ContactSupportCard from "../../components/Support/ContactSupportCard";

import "./HelpCenter.scss";

const categories = [
    {
        title: "Orders & Purchases",
        description: "Learn how to place and manage your orders.",
        icon: FiShoppingBag,
        link: "/track-order",
    },
    {
        title: "Shipping & Delivery",
        description: "Delivery methods, fees and tracking information.",
        icon: FiTruck,
        link: "/shipping",
    },
    {
        title: "Returns & Refunds",
        description: "Find out how returns and refunds work.",
        icon: FiRefreshCw,
        link: "/returns",
    },
    {
        title: "Payments",
        description: "Questions about payments and transactions.",
        icon: FiCreditCard,
        link: "/faq",
    },
    {
        title: "Account & Profile",
        description: "Manage your account and personal information.",
        icon: FiUser,
        link: "/faq",
    },
    {
        title: "Contact Support",
        description: "Get help from our customer support team.",
        icon: FiMessageCircle,
        link: "/contact",
    },
];

const popularFAQs = [
    {
        id: 1,
        category: "Orders",
        question: "How can I track my order?",
        answer: (
            <>
                Visit our <Link to="/track-order">Track Your Order</Link> page.
                Enter your order number and the email address used during
                checkout to view your order's current status.
            </>
        ),
    },
    {
        id: 2,
        category: "Orders",
        question: "How do I place an order?",
        answer:
            "Browse our products, select the product you want, add it to your cart and proceed to checkout to complete your purchase.",
    },
    {
        id: 3,
        category: "Shipping",
        question: "How long does delivery take?",
        answer: (
            <>
                Delivery times depend on your location and the applicable
                shipping arrangements. Visit our{" "}
                <Link to="/shipping">Shipping Information</Link> page for
                further details.
            </>
        ),
    },
    {
        id: 4,
        category: "Payments",
        question: "What payment methods are accepted?",
        answer:
            "Available payment methods are displayed during checkout. Follow the payment instructions provided to complete your order.",
    },
    {
        id: 5,
        category: "Returns",
        question: "How can I request a refund?",
        answer: (
            <>
                Visit our <Link to="/returns">Returns & Refunds</Link> page
                to review the return process and eligibility requirements.
            </>
        ),
    },
    {
        id: 6,
        category: "Support",
        question: "How can I contact customer support?",
        answer: (
            <>
                You can submit an enquiry through our{" "}
                <Link to="/contact">Contact Us</Link> page. You can also
                view your existing support conversations from{" "}
                <Link to="/my-support-messages">My Support Messages</Link>.
            </>
        ),
    },
];

const HelpCenter = () => {
    const [search, setSearch] = useState("");

    const filteredCategories = useMemo(() => {
        const query = search.trim().toLowerCase();

        if (!query) return categories;

        return categories.filter((category) =>
            `${category.title} ${category.description}`
                .toLowerCase()
                .includes(query)
        );
    }, [search]);

    const filteredFAQs = useMemo(() => {
        const query = search.trim().toLowerCase();

        if (!query) return popularFAQs;

        return popularFAQs.filter((faq) =>
            `${faq.question} ${faq.category} ${String(faq.answer)}`
                .toLowerCase()
                .includes(query)
        );
    }, [search]);

    return (
        <main className="support-page help-center-page">

            <SupportHero
                eyebrow="DIRECTLINKS CUSTOMER CARE"
                title="How can we help you?"
                description="Find answers, explore helpful resources or get in touch with our customer support team."
            >
                <SupportSearch
                    value={search}
                    onChange={setSearch}
                    placeholder="Search for orders, shipping, refunds..."
                />
            </SupportHero>

            <div className="support-container">

                <div className="help-center-layout">

                    <SupportSidebar />

                    <div className="help-center-main">

                        {/* SUPPORT CATEGORIES */}

                        <section className="help-section">

                            <div className="help-section-heading">
                                <div>
                                    <span>HELP RESOURCES</span>
                                    <h2>Browse Help Topics</h2>
                                    <p>
                                        Select a topic to find the assistance
                                        you need.
                                    </p>
                                </div>
                            </div>

                            {filteredCategories.length > 0 ? (
                                <div className="support-category-grid">

                                    {filteredCategories.map((category) => {
                                        const Icon = category.icon;

                                        return (
                                            <Link
                                                to={category.link}
                                                className="support-category-card"
                                                key={category.title}
                                            >
                                                <div className="support-category-icon">
                                                    <Icon />
                                                </div>

                                                <h3>{category.title}</h3>

                                                <p>
                                                    {category.description}
                                                </p>

                                                <span className="support-category-link">
                                                    Explore
                                                    <FiArrowRight />
                                                </span>
                                            </Link>
                                        );
                                    })}

                                </div>
                            ) : (
                                <p className="help-no-results">
                                    No support topics match your search.
                                </p>
                            )}

                        </section>

                        {/* POPULAR QUESTIONS */}

                        <section className="help-section">

                            <div className="help-section-heading">
                                <div>
                                    <span>QUICK ANSWERS</span>
                                    <h2>Popular Questions</h2>
                                    <p>
                                        Answers to some of the most common
                                        customer questions.
                                    </p>
                                </div>

                                <Link
                                    to="/faq"
                                    className="help-view-all"
                                >
                                    View all FAQs
                                    <FiArrowRight />
                                </Link>
                            </div>

                            <FAQAccordion items={filteredFAQs} />

                        </section>

                        {/* ORDER TRACKING PROMO */}

                        <section className="help-order-banner">

                            <div className="help-order-icon">
                                <FiPackage />
                            </div>

                            <div className="help-order-content">
                                <h3>Waiting for your order?</h3>

                                <p>
                                    Check your delivery progress and see
                                    the latest available order information.
                                </p>
                            </div>

                            <Link
                                to="/track-order"
                                className="help-order-button"
                            >
                                Track Order
                                <FiArrowRight />
                            </Link>

                        </section>

                        {/* CONTACT SUPPORT */}

                        <ContactSupportCard />

                    </div>

                </div>

            </div>

        </main>
    );
};

export default HelpCenter;
