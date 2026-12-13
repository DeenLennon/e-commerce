
import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { FiArrowRight } from "react-icons/fi";

import SupportHero from "../../components/Support/SupportHero";
import SupportSearch from "../../components/Support/SupportSearch";
import SupportSidebar from "../../components/Support/SupportSidebar";
import FAQAccordion from "../../components/Support/FAQAccordion";
import ContactSupportCard from "../../components/Support/ContactSupportCard";

import "./FAQ.scss";

const faqCategories = [
    "All Questions",
    "Orders",
    "Payments",
    "Shipping",
    "Returns",
    "Account",
];

const faqData = [
    {
        id: 1,
        category: "Orders",
        question: "How do I place an order?",
        answer:
            "Browse the products available on DIRECTLINKS, select the product you want, add it to your shopping cart and proceed to checkout. Follow the checkout instructions to complete your purchase.",
    },
    {
        id: 2,
        category: "Orders",
        question: "How can I track my order?",
        answer: (
            <>
                Visit our <Link to="/track-order">Track Your Order</Link> page.
                Enter your order number and the email address used when
                placing your order to view the available tracking information.
            </>
        ),
    },
    {
        id: 3,
        category: "Orders",
        question: "Can I cancel an order after placing it?",
        answer:
            "Order cancellation depends on the current order status. Contact our support team as soon as possible to request assistance.",
    },
    {
        id: 4,
        category: "Payments",
        question: "What payment methods can I use?",
        answer:
            "Available payment options are displayed during checkout. Select an available option and follow the instructions to complete your payment.",
    },
    {
        id: 5,
        category: "Payments",
        question: "What happens if my payment fails?",
        answer:
            "If a payment fails, check your payment details and transaction status before attempting another payment. If you have been debited without a successful order confirmation, contact our support team with your transaction details.",
    },
    {
        id: 6,
        category: "Payments",
        question: "How do I know if my payment was successful?",
        answer:
            "After a successful payment, you should receive an order confirmation. You can also check your order details and payment status through your account.",
    },
    {
        id: 7,
        category: "Shipping",
        question: "How long does delivery take?",
        answer: (
            <>
                Delivery time depends on the delivery destination and
                shipping arrangements. See our{" "}
                <Link to="/shipping">Shipping Information</Link> page
                for more details.
            </>
        ),
    },
    {
        id: 8,
        category: "Shipping",
        question: "Can I track my delivery?",
        answer: (
            <>
                Yes. Use the <Link to="/track-order">order tracking page</Link>
                {" "}to view the latest available information about your order.
            </>
        ),
    },
    {
        id: 9,
        category: "Shipping",
        question: "What should I do if my order is delayed?",
        answer:
            "Check your order tracking information first. If the status has not changed or you need further assistance, contact our support team.",
    },
    {
        id: 10,
        category: "Returns",
        question: "Can I return a product?",
        answer: (
            <>
                Return eligibility depends on the applicable return policy.
                Visit our <Link to="/returns">Returns & Refunds</Link> page
                for the requirements and procedure.
            </>
        ),
    },
    {
        id: 11,
        category: "Returns",
        question: "How do I request a refund?",
        answer:
            "Contact our support team with your order details and the reason for your refund request. The request will be reviewed according to the applicable refund policy.",
    },
    {
        id: 12,
        category: "Account",
        question: "How do I create a DIRECTLINKS account?",
        answer: (
            <>
                Visit the <Link to="/register">registration page</Link>,
                provide the required details and follow the instructions
                to create your account.
            </>
        ),
    },
    {
        id: 13,
        category: "Account",
        question: "I forgot my password. What should I do?",
        answer: (
            <>
                Visit the <Link to="/forgot-password">Forgot Password</Link>
                {" "}page and follow the instructions to reset your password.
            </>
        ),
    },
    {
        id: 14,
        category: "Account",
        question: "How do I update my profile information?",
        answer: (
            <>
                Sign in to your account and visit your{" "}
                <Link to="/profile">profile page</Link> to manage your
                available account information.
            </>
        ),
    },
];

const FAQ = () => {
    const [search, setSearch] = useState("");
    const [activeCategory, setActiveCategory] = useState("All Questions");

    const filteredFAQs = useMemo(() => {
        const query = search.trim().toLowerCase();

        return faqData.filter((faq) => {
            const matchesCategory =
                activeCategory === "All Questions" ||
                faq.category === activeCategory;

            const matchesSearch =
                !query ||
                `${faq.question} ${faq.category}`
                    .toLowerCase()
                    .includes(query);

            return matchesCategory && matchesSearch;
        });
    }, [search, activeCategory]);

    const categoryCounts = useMemo(() => {
        return faqCategories.reduce((counts, category) => {
            counts[category] =
                category === "All Questions"
                    ? faqData.length
                    : faqData.filter(
                        (faq) => faq.category === category
                    ).length;

            return counts;
        }, {});
    }, []);

    return (
        <main className="support-page faq-page">

            <SupportHero
                eyebrow="HELP & INFORMATION"
                title="Frequently Asked Questions"
                description="Find quick answers to common questions about shopping, payments, orders and your DIRECTLINKS account."
            >
                <SupportSearch
                    value={search}
                    onChange={setSearch}
                    placeholder="Search frequently asked questions..."
                />
            </SupportHero>

            <div className="support-container">

                <div className="faq-page-layout">

                    <SupportSidebar />

                    <div className="faq-main-content">

                        <section className="faq-content-section">

                            <div className="faq-page-heading">
                                <span>HELP DESK</span>
                                <h2>How can we help?</h2>
                                <p>
                                    Browse questions by category or search
                                    for the information you need.
                                </p>
                            </div>

                            {/* CATEGORY FILTERS */}

                            <div className="faq-category-filters">

                                {faqCategories.map((category) => (
                                    <button
                                        type="button"
                                        key={category}
                                        className={
                                            activeCategory === category
                                                ? "active"
                                                : ""
                                        }
                                        onClick={() => setActiveCategory(category)}
                                    >
                                        {category}

                                        <span>
                                            {categoryCounts[category]}
                                        </span>
                                    </button>
                                ))}

                            </div>

                            {/* FAQ RESULTS */}

                            <div className="faq-results-heading">
                                <h3>
                                    {activeCategory === "All Questions"
                                        ? "All Questions"
                                        : activeCategory}
                                </h3>

                                <span>
                                    {filteredFAQs.length} questions
                                </span>
                            </div>

                            {filteredFAQs.length > 0 ? (
                                <FAQAccordion
                                    items={filteredFAQs}
                                    allowMultiple={false}
                                />
                            ) : (
                                <div className="faq-no-results">
                                    <h3>No matching questions found</h3>

                                    <p>
                                        Try another search term or choose
                                        a different category.
                                    </p>

                                    <button
                                        type="button"
                                        onClick={() => {
                                            setSearch("");
                                            setActiveCategory("All Questions");
                                        }}
                                    >
                                        Clear filters
                                    </button>
                                </div>
                            )}

                        </section>

                        {/* SHIPPING AND RETURNS SHORTCUTS */}

                        <section className="faq-extra-links">

                            <Link to="/shipping">
                                <div>
                                    <strong>Shipping Information</strong>
                                    <p>
                                        Learn about delivery and shipping.
                                    </p>
                                </div>

                                <FiArrowRight />
                            </Link>

                            <Link to="/returns">
                                <div>
                                    <strong>Returns & Refunds</strong>
                                    <p>
                                        Learn about returns and refunds.
                                    </p>
                                </div>

                                <FiArrowRight />
                            </Link>

                        </section>

                        <ContactSupportCard />

                    </div>

                </div>

            </div>

        </main>
    );
};

export default FAQ;
