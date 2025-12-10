// About page specific functionality
import './main';
import '../css/style.css';
import '../css/about.css';
import { createRoot } from 'react-dom/client';
import { createElement } from 'react';
import { FeatureShowcase } from '../components/FeatureShowcase';
import { ParallaxHero } from '../components/ParallaxHero';
import { NumberedFeatures } from '../components/NumberedFeatures';

// Mount React components
document.addEventListener('DOMContentLoaded', () => {
  
  // Mount the ParallaxHero component for the hero section
  const heroContainer = document.getElementById('parallax-hero-root');
  
  if (heroContainer) {
    const heroRoot = createRoot(heroContainer);
    heroRoot.render(
      createElement(ParallaxHero, {
        title: 'Aptum Global',
        backgroundImage: 'https://images.unsplash.com/photo-1558171813-4c088753af8f?w=1920&h=1080&fit=crop',
        coverImage: 'https://assets.codepen.io/204808/hobbit-hole.png',
        quoteText: 'Two decades of excellence connecting British retailers with ethical manufacturing. Quality garments, transparent partnerships, sustainable future.',
        finalImage: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1920&h=1080&fit=crop'
      })
    );
  }

  // Mount the FeatureShowcase component for Core Values section
  const coreValuesContainer = document.getElementById('core-values-component');
  
  if (coreValuesContainer) {
    const features = [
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
    
    const valuesRoot = createRoot(coreValuesContainer);
    valuesRoot.render(createElement(FeatureShowcase, { features }));
  }

  // Mount the NumberedFeatures component for Why Choose Us section
  const whyChooseContainer = document.getElementById('why-choose-us-component');
  
  if (whyChooseContainer) {
    const whyChooseRoot = createRoot(whyChooseContainer);
    whyChooseRoot.render(
      createElement(NumberedFeatures, {
        title: 'Why Leading Retailers Choose Aptum Global',
        features: [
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
        ]
      })
    );
  }
});
