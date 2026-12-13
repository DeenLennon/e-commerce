
import "./SupportHero.scss";

const SupportHero = ({
    eyebrow = "DIRECTLINKS SUPPORT",
    title,
    description,
    children,
}) => {
    return (
        <section className="support-hero">
            <div className="support-hero-content">
                <span className="support-eyebrow">
                    {eyebrow}
                </span>

                <h1>{title}</h1>

                {description && <p>{description}</p>}

                {children && (
                    <div className="support-hero-extra">
                        {children}
                    </div>
                )}
            </div>
        </section>
    );
};

export default SupportHero;
