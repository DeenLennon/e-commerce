
import { Link } from "react-router-dom";
import {
  FiMapPin,
  FiTruck,
  FiCalendar,
  FiCreditCard,
  FiPackage,
  FiCheckCircle,
} from "react-icons/fi";

import SupportHero from "../../components/Support/SupportHero";
import SupportSidebar from "../../components/Support/SupportSidebar";
import ContactSupportCard from "../../components/Support/ContactSupportCard";

import "./ShippingInformation.scss";

const shippingSteps = [
  {
    icon: <FiMapPin />,
    title: "Enter your delivery address",
    description:
      "Provide your delivery address during checkout so we can determine the available delivery options for your location.",
  },
  {
    icon: <FiTruck />,
    title: "View your delivery fee",
    description:
      "Your delivery fee is calculated based on your delivery location and displayed during checkout.",
  },
  {
    icon: <FiCalendar />,
    title: "Check your estimated delivery date",
    description:
      "After entering your delivery address, you will be shown an estimated delivery timeframe before completing your order.",
  },
  {
    icon: <FiPackage />,
    title: "Complete your order",
    description:
      "Review your order details, delivery information and total cost before proceeding with payment.",
  },
];

const shippingFeatures = [
  {
    icon: <FiMapPin />,
    title: "Nationwide coverage",
    description:
      "We deliver to customers across Nigeria, making it convenient to shop from wherever you are.",
  },
  {
    icon: <FiCreditCard />,
    title: "Location-based fees",
    description:
      "Delivery charges are calculated according to your delivery location rather than applying one fixed nationwide fee.",
  },
  {
    icon: <FiCalendar />,
    title: "Estimated delivery timeframe",
    description:
      "See your estimated delivery date during checkout after entering your delivery address.",
  },
];

const ShippingInformation = () => {
  return (
    <main className="shipping-page">
      <SupportHero
        eyebrow="DELIVERY INFORMATION"
        title="Shipping Information"
        description="Everything you need to know about getting your DIRECTLINKS orders delivered to your doorstep."
      >
        <Link to="/track-order" className="shipping-hero-button">
          Track your order
        </Link>
      </SupportHero>

      <div className="shipping-layout">
        <SupportSidebar />

        <div className="shipping-content">
          <section className="shipping-intro">
            <span className="shipping-section-label">
              DELIVERY AT DIRECTLINKS
            </span>

            <h2>We deliver across Nigeria</h2>

            <p>
              Wherever you are in Nigeria, you can shop on DIRECTLINKS and
              have your orders delivered to your location. Our delivery
              charges and estimated delivery timeframe are provided during
              checkout based on your delivery address.
            </p>
          </section>

          <section className="shipping-highlight">
            <div className="shipping-highlight-icon">
              <FiTruck />
            </div>

            <div>
              <h3>Nationwide delivery</h3>
              <p>
                DIRECTLINKS offers nationwide delivery across Nigeria.
                Enter your delivery address at checkout to view the
                applicable delivery fee and estimated delivery date.
              </p>
            </div>
          </section>

          <section className="shipping-benefits">
            <div className="shipping-section-heading">
              <span className="shipping-section-label">
                WHAT YOU SHOULD KNOW
              </span>
              <h2>Our delivery policy</h2>
              <p>
                Here is what to expect when placing an order with DIRECTLINKS.
              </p>
            </div>

            <div className="shipping-feature-grid">
              {shippingFeatures.map((feature) => (
                <article className="shipping-feature-card" key={feature.title}>
                  <div className="shipping-feature-icon">
                    {feature.icon}
                  </div>

                  <h3>{feature.title}</h3>
                  <p>{feature.description}</p>
                </article>
              ))}
            </div>
          </section>

          <section className="shipping-process">
            <div className="shipping-section-heading">
              <span className="shipping-section-label">
                HOW IT WORKS
              </span>
              <h2>How to get your order delivered</h2>
              <p>
                Follow these simple steps when placing your order.
              </p>
            </div>

            <div className="shipping-steps">
              {shippingSteps.map((step, index) => (
                <article className="shipping-step" key={step.title}>
                  <div className="shipping-step-number">
                    {index + 1}
                  </div>

                  <div className="shipping-step-icon">
                    {step.icon}
                  </div>

                  <div className="shipping-step-content">
                    <h3>{step.title}</h3>
                    <p>{step.description}</p>
                  </div>
                </article>
              ))}
            </div>
          </section>

          <section className="shipping-notice">
            <FiCheckCircle />

            <div>
              <h3>Review your delivery details before payment</h3>
              <p>
                Always confirm your delivery address, applicable delivery
                fee and estimated delivery timeframe at checkout before
                completing your payment.
              </p>
            </div>
          </section>

          <section className="shipping-help">
            <h2>Need help with delivery?</h2>
            <p>
              If you have questions about shipping or need assistance with
              an existing order, our support team is available to help.
            </p>

            <div className="shipping-help-actions">
              <Link to="/contact" className="shipping-primary-button">
                Contact support
              </Link>

              <Link to="/track-order" className="shipping-secondary-button">
                Track an order
              </Link>
            </div>
          </section>

          <ContactSupportCard />
        </div>
      </div>
    </main>
  );
};

export default ShippingInformation;
