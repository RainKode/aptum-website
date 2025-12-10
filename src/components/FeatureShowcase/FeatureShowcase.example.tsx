/**
 * FeatureShowcase Component - Usage Example
 * 
 * This is a reusable React/TSX component for creating an interactive
 * accordion-style feature showcase with animated image transitions.
 * 
 * INSTALLATION:
 * -------------
 * Make sure you have React installed:
 * npm install react react-dom @types/react @types/react-dom
 * 
 * USAGE:
 * ------
 * 
 * 1. Import the component:
 * 
 *    import { FeatureShowcase, FeatureItem } from '@/components/FeatureShowcase';
 *    // or
 *    import FeatureShowcase from '@/components/FeatureShowcase';
 * 
 * 2. Define your features array:
 * 
 *    const features: FeatureItem[] = [
 *      {
 *        title: 'Feature One',
 *        content: 'Description of feature one...',
 *        image: '/path/to/image1.jpg'
 *      },
 *      {
 *        title: 'Feature Two',
 *        content: 'Description of feature two...',
 *        image: '/path/to/image2.jpg'
 *      },
 *      // Add more features...
 *    ];
 * 
 * 3. Use in your JSX:
 * 
 *    <FeatureShowcase features={features} />
 * 
 *    // With optional className for custom styling:
 *    <FeatureShowcase features={features} className="my-custom-class" />
 * 
 * 
 * PROPS:
 * ------
 * - features: FeatureItem[] (required)
 *   Array of feature objects with title, content, and image properties
 * 
 * - className: string (optional)
 *   Additional CSS class for custom styling
 * 
 * 
 * CUSTOMIZATION:
 * --------------
 * You can customize the component by overriding CSS variables:
 * 
 * .feature-showcase {
 *   --speed: 0.5s;           // Animation speed
 *   --width: 300px;          // Content width
 *   --sizing: 56px;          // Button/item height
 *   --background: rgba(...); // Background color
 *   --hover-background: rgba(...); // Hover state color
 *   --distance: 15%;         // Image transition distance
 * }
 * 
 * 
 * EXAMPLE IMPLEMENTATION:
 * -----------------------
 */

import React from 'react';
import { createRoot } from 'react-dom/client';
import { FeatureShowcase, FeatureItem } from './FeatureShowcase';

// Example features data - Aptum Global use case with Unsplash images
const exampleFeatures: FeatureItem[] = [
  {
    title: 'Quality Excellence',
    content: 'Rigorous British standards applied to every garment, from fabric selection to final inspection.',
    image: 'https://images.unsplash.com/photo-1558171813-4c088753af8f?w=800&h=600&fit=crop'
  },
  {
    title: 'Ethical Manufacturing',
    content: 'Zero tolerance for exploitation. We partner only with certified, compliant factories.',
    image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=800&h=600&fit=crop'
  },
  {
    title: 'Transparency',
    content: 'Complete supply chain visibility with real-time updates and full documentation.',
    image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800&h=600&fit=crop'
  },
  {
    title: 'Sustainability',
    content: 'Exclusive partnerships with LEED-certified green factories and eco-friendly materials.',
    image: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=800&h=600&fit=crop'
  },
  {
    title: 'Innovation',
    content: 'Leveraging technology and modern practices to streamline production and reduce waste.',
    image: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=800&h=600&fit=crop'
  },
  {
    title: 'Partnership',
    content: 'Building long-term relationships based on trust, reliability, and mutual success.',
    image: 'https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=800&h=600&fit=crop'
  }
];

// Example App component
const ExampleApp: React.FC = () => {
  return (
    <div style={{ 
      display: 'grid', 
      placeItems: 'center', 
      minHeight: '100vh',
      padding: '2rem'
    }}>
      <FeatureShowcase features={exampleFeatures} />
    </div>
  );
};

// Mount function for standalone usage
export function mountFeatureShowcase(
  container: HTMLElement | string,
  features: FeatureItem[],
  className?: string
) {
  const element = typeof container === 'string' 
    ? document.querySelector(container) 
    : container;
  
  if (!element) {
    console.error('FeatureShowcase: Container not found');
    return;
  }

  const root = createRoot(element);
  root.render(<FeatureShowcase features={features} className={className} />);
  
  return root;
}

export { exampleFeatures, ExampleApp };
export default ExampleApp;
