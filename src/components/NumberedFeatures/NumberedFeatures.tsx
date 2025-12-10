import './NumberedFeatures.css';

export interface FeatureCardItem {
  number: string;
  title: string;
  description: string;
}

export interface NumberedFeaturesProps {
  /** Section title */
  title: string;
  /** Array of feature cards */
  features: FeatureCardItem[];
  /** Optional custom class name */
  className?: string;
}

export const NumberedFeatures: React.FC<NumberedFeaturesProps> = ({
  title,
  features,
  className = ''
}) => {
  return (
    <section className={`numbered-features ${className}`}>
      <div className="numbered-features__container">
        <div className="numbered-features__header">
          <h2 className="numbered-features__title">{title}</h2>
          <div className="numbered-features__line"></div>
        </div>
        <div className="numbered-features__grid">
          {features.map((feature, index) => (
            <div key={index} className="numbered-features__card">
              <span className="numbered-features__number">{feature.number}</span>
              <h3 className="numbered-features__card-title">{feature.title}</h3>
              <p className="numbered-features__card-desc">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default NumberedFeatures;
