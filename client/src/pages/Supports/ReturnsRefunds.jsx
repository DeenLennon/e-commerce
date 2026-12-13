
import { Link } from "react-router-dom";
import {
  FiPackage,
  FiCalendar,
  FiCheckCircle,
  FiAlertCircle,
  FiRefreshCw,
  FiMessageCircle,
} from "react-icons/fi";

import SupportHero from "../../components/Support/SupportHero";
import SupportSidebar from "../../components/Support/SupportSidebar";
import ContactSupportCard from "../../components/Support/ContactSupportCard";

import "./ReturnsRefunds.scss";

const returnConditions = [
  {
    icon: <FiCalendar />,
    title: "Request within 7 days",
    description:
      "Return requests must be submitted within 7 days after the product has been delivered.",
  },
  {
    icon: <FiPackage />,
    title: "Products must be unused",
    description:
      "Products submitted for return must be unused and kept in their original condition.",
  },
  {
    icon: <FiCheckCircle />,
    title: "Original packaging required",
    description:
      "Products must be returned with their original packaging.",
  },
];

const returnSteps = [
  {
    number: "01",
    title: "Contact our support team",
    description:
      "Reach out to DIRECTLINKS support with your order details and explain why you want to return the product.",
  },
  {
    number: "02",
    title: "Submit your return request",
    description:
      "Make sure your request is submitted within 7 days after delivery.",
  },
  {
    number: "03",
    title: "Product inspection",
    description:
      "The returned product will be inspected to confirm that it meets our return conditions.",
  },
  {
    number: "04",
    title: "Return outcome",
    description:
      "Our support team will communicate the outcome of your return request and any applicable refund arrangements.",
  },
];

const ReturnsRefunds = () => {
  return (
    <main className="returns-page">
      <SupportHero
        eyebrow="RETURNS & REFUNDS"
        title="Shop with confidence"
        description="Find out how to request a return and what conditions apply when returning products purchased from DIRECTLINKS."
      >
        <Link to="/contact" className="returns-hero-button">
          Contact support
        </Link>
      </SupportHero>

      <div className="returns-layout">
        <SupportSidebar />

        <div className="returns-content">
          <section className="returns-intro">
            <span className="returns-section-label">
              OUR RETURN POLICY
            </span>

            <h2>Our commitment to you</h2>

            <p>
              At DIRECTLINKS, we want you to have a positive shopping
              experience. If you need to return a product, you can submit
              a return request within 7 days after delivery, provided the
              product meets our return conditions.
            </p>
          </section>

          <section className="returns-highlight">
            <div className="returns-highlight-icon">
              <FiRefreshCw />
            </div>

            <div>
              <span>RETURN REQUEST WINDOW</span>
              <h2>7 days after delivery</h2>
              <p>
                Make sure you contact our support team within 7 days
                of receiving your order if you wish to request a return.
              </p>
            </div>
          </section>

          <section className="returns-conditions">
            <div className="returns-section-heading">
              <span className="returns-section-label">
                BEFORE REQUESTING A RETURN
              </span>

              <h2>Return conditions</h2>

              <p>
                Please ensure that your product meets these requirements
                before submitting a return request.
              </p>
            </div>

            <div className="returns-condition-grid">
              {returnConditions.map((condition) => (
                <article
                  className="returns-condition-card"
                  key={condition.title}
                >
                  <div className="returns-condition-icon">
                    {condition.icon}
                  </div>

                  <h3>{condition.title}</h3>
                  <p>{condition.description}</p>
                </article>
              ))}
            </div>
          </section>

          <section className="returns-process">
            <div className="returns-section-heading">
              <span className="returns-section-label">
                THE RETURN PROCESS
              </span>

              <h2>How to request a return</h2>

              <p>
                Follow these steps if you need to return a product.
              </p>
            </div>

            <div className="returns-steps">
              {returnSteps.map((step) => (
                <article className="returns-step" key={step.number}>
                  <div className="returns-step-number">
                    {step.number}
                  </div>

                  <div className="returns-step-details">
                    <h3>{step.title}</h3>
                    <p>{step.description}</p>
                  </div>
                </article>
              ))}
            </div>
          </section>

          <section className="returns-refunds-info">
            <div className="returns-refunds-icon">
              <FiAlertCircle />
            </div>

            <div>
              <h3>What about refunds?</h3>

              <p>
                Refund arrangements depend on the outcome of the return
                inspection. Please contact our support team for guidance
                on your specific order and the applicable refund process.
              </p>
            </div>
          </section>

          <section className="returns-help">
            <div className="returns-help-icon">
              <FiMessageCircle />
            </div>

            <div className="returns-help-text">
              <h2>Need help with a return?</h2>

              <p>
                Our support team can help you understand the return
                process and assist with your request.
              </p>

              <div className="returns-help-actions">
                <Link to="/contact" className="returns-primary-button">
                  Contact support
                </Link>

                <Link
                  to="/my-support-messages"
                  className="returns-secondary-button"
                >
                  My support messages
                </Link>
              </div>
            </div>
          </section>

          <ContactSupportCard />
        </div>
      </div>
    </main>
  );
};

export default ReturnsRefunds;
