
import { FiSearch, FiX } from "react-icons/fi";
import "./SupportSearch.scss";

const SupportSearch = ({
    value = "",
    onChange,
    placeholder = "Search for help...",
}) => {
    return (
        <div className="support-search">
            <FiSearch className="support-search-icon" />

            <input
                type="search"
                value={value}
                onChange={(e) => onChange?.(e.target.value)}
                placeholder={placeholder}
                aria-label="Search support content"
            />

            {value && (
                <button
                    type="button"
                    className="support-search-clear"
                    onClick={() => onChange?.("")}
                    aria-label="Clear search"
                >
                    <FiX />
                </button>
            )}
        </div>
    );
};

export default SupportSearch;
