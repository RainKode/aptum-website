import { useEffect, useRef, useState } from 'react';
import './FeatureShowcase.css';

export interface FeatureItem {
  title: string;
  content: string;
  image: string;
}

export interface FeatureShowcaseProps {
  features: FeatureItem[];
  className?: string;
}

const PlusIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="size-6">
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v6m3-3H9m12 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
  </svg>
);

const ChevronIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="size-6">
    <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 15.75 7.5-7.5 7.5 7.5" />
  </svg>
);

const CloseIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="size-6">
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
  </svg>
);

export const FeatureShowcase: React.FC<FeatureShowcaseProps> = ({ features, className = '' }) => {
  const sectionRef = useRef<HTMLElement>(null);
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const [checkingDetails, setCheckingDetails] = useState(false);

  const handleToggle = (index: number) => {
    if (openIndex === index) {
      setOpenIndex(null);
      setCheckingDetails(false);
    } else {
      setOpenIndex(index);
      // Delay setting checkingDetails to allow animations to settle
      setTimeout(() => setCheckingDetails(true), 500);
    }
  };

  const handleNext = () => {
    if (openIndex !== null) {
      const nextIndex = (openIndex + 1) % features.length;
      setOpenIndex(nextIndex);
    }
  };

  const handlePrevious = () => {
    if (openIndex !== null) {
      const prevIndex = (openIndex - 1 + features.length) % features.length;
      setOpenIndex(prevIndex);
    }
  };

  const handleExit = () => {
    setOpenIndex(null);
    setCheckingDetails(false);
  };

  useEffect(() => {
    if (openIndex === null) {
      setCheckingDetails(false);
    }
  }, [openIndex]);

  return (
    <section 
      ref={sectionRef}
      className={`feature-showcase ${className}`}
      data-checking-details={checkingDetails}
      data-has-open={openIndex !== null}
    >
      <div className="feature-showcase__column feature-showcase__column--details">
        {features.map((feature, index) => (
          <div 
            key={index}
            className={`feature-showcase__details ${openIndex === index ? 'feature-showcase__details--open' : ''}`}
            data-index={index}
            style={{ '--index': index } as React.CSSProperties}
          >
            <button
              className="feature-showcase__summary"
              onClick={() => handleToggle(index)}
              aria-expanded={openIndex === index}
            >
              <PlusIcon />
              <span>{feature.title}</span>
            </button>
            <div className="feature-showcase__content">
              <p>{feature.content}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="feature-showcase__column feature-showcase__column--images">
        {features.map((feature, index) => (
          <div 
            key={index}
            className="feature-showcase__img-block"
            data-active={openIndex === index || (openIndex === null && index === 0)}
            data-visible={openIndex === index - 1 || (openIndex === null && index === 0)}
          >
            <div className="feature-showcase__img-wrapper">
              <img src={feature.image} alt={feature.title} />
            </div>
          </div>
        ))}
      </div>

      <button 
        className="feature-showcase__nav-btn feature-showcase__nav-btn--next"
        onClick={handleNext}
        aria-hidden="true"
        tabIndex={-1}
        data-visible={openIndex !== null}
      >
        <ChevronIcon />
      </button>

      <button 
        className="feature-showcase__nav-btn feature-showcase__nav-btn--previous"
        onClick={handlePrevious}
        aria-hidden="true"
        tabIndex={-1}
        data-visible={openIndex !== null}
      >
        <ChevronIcon />
      </button>

      <button 
        className="feature-showcase__nav-btn feature-showcase__nav-btn--exit"
        onClick={handleExit}
        aria-hidden="true"
        tabIndex={-1}
        data-visible={openIndex !== null}
      >
        <CloseIcon />
      </button>
    </section>
  );
};

export default FeatureShowcase;
