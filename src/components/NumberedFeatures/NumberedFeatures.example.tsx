/**
 * NumberedFeatures Component - Usage Example
 * 
 * A "Why Choose Us" style section with numbered feature cards.
 * Clean, minimal design with large faded numbers and hover effects.
 * 
 * USAGE:
 * ------
 * 
 * import { NumberedFeatures } from '@/components/NumberedFeatures';
 * 
 * const features = [
 *   {
 *     number: '01',
 *     title: 'Feature Title',
 *     description: 'Feature description text...'
 *   },
 *   // ... more features
 * ];
 * 
 * <NumberedFeatures 
 *   title="Why Choose Us"
 *   features={features}
 * />
 * 
 * 
 * PROPS:
 * ------
 * - title: string - Section heading
 * - features: FeatureCardItem[] - Array of feature cards
 * - className?: string - Optional custom class
 * 
 * FeatureCardItem:
 * - number: string - Display number (e.g., '01', '02')
 * - title: string - Card title
 * - description: string - Card description
 */

import React from 'react';
import { NumberedFeatures, NumberedFeaturesProps, FeatureCardItem } from './NumberedFeatures';

// Aptum Global "Why Choose Us" example
export const aptumFeatures: FeatureCardItem[] = [
  {
    number: '01',
    title: 'UK Heritage & Expertise',
    description: '20+ years of British garment industry experience ensures world-class quality standards and compliance.'
  },
  {
    number: '02',
    title: 'Bangladesh Production Power',
    description: "Direct access to the world's 2nd largest RMG exporter with unmatched capacity and cost efficiency."
  },
  {
    number: '03',
    title: 'Verified Supply Chain',
    description: 'Every vendor thoroughly vetted with BSCI, WRAP, and LEED certifications ensuring ethical practices.'
  },
  {
    number: '04',
    title: 'End-to-End Management',
    description: 'From design to delivery, we handle every aspect so you can focus on your brand.'
  }
];

export const aptumExample: NumberedFeaturesProps = {
  title: 'Why Leading Retailers Choose Aptum Global',
  features: aptumFeatures
};

// Example component
export const NumberedFeaturesExample: React.FC = () => (
  <NumberedFeatures {...aptumExample} />
);

export default NumberedFeaturesExample;
