
import { Link } from "react-router-dom";
import {
    FiMessageCircle,
    FiPackage,
    FiArrowRight,
} from "react-icons/fi";

import "./ContactSupportCard.scss";

const ContactSupportCard = () => {
    return (
        <section className="contact-support-card">
            <div className="contact-support-heading">
                <span className="contact-support-icon">
                    <FiMessageCircle />
                </span>

                <div>
                    <h3>Still need help?</h3>
                    <p>
                        Our support team is ready to assist you
                        with your DIRECTLINKS experience.
                    </p>
                </div>
            </div>

            <div className="contact-support-actions">
                <Link to="/contact" className="support-action-primary">
                    Contact Support
                    <FiArrowRight />
                </Link>

                <Link to="/track-order" className="support-action-secondary">
                    <FiPackage />
                    Track Your Order
                </Link>
            </div>

            <Link
                to="/my-support-messages"
                className="support-messages-link"
            >
                View your support messages
                <FiArrowRight />
            </Link>
        </section>
    );
};

export default ContactSupportCard;
