
import { useState } from "react";
import { FiChevronDown } from "react-icons/fi";
import "./FAQAccordion.scss";

const FAQAccordion = ({
    items = [],
    allowMultiple = false,
}) => {
    const [openItems, setOpenItems] = useState([]);

    const toggleItem = (index) => {
        setOpenItems((previous) => {
            if (previous.includes(index)) {
                return previous.filter((item) => item !== index);
            }

            return allowMultiple
                ? [...previous, index]
                : [index];
        });
    };

    if (!items.length) {
        return (
            <div className="faq-empty">
                No frequently asked questions found.
            </div>
        );
    }

    return (
        <div className="faq-accordion">
            {items.map((item, index) => {
                const isOpen = openItems.includes(index);
                const answerId = `faq-answer-${index}`;

                return (
                    <div
                        className={`faq-accordion-item ${
                            isOpen ? "open" : ""
                        }`}
                        key={item.id ?? index}
                    >
                        <button
                            type="button"
                            className="faq-question"
                            aria-expanded={isOpen}
                            aria-controls={answerId}
                            onClick={() => toggleItem(index)}
                        >
                            <span>{item.question}</span>

                            <FiChevronDown
                                className="faq-chevron"
                            />
                        </button>

                        <div
                            id={answerId}
                            className="faq-answer-wrapper"
                            hidden={!isOpen}
                        >
                            <div className="faq-answer">
                                {item.answer}
                            </div>
                        </div>
                    </div>
                );
            })}
        </div>
    );
};

export default FAQAccordion;
