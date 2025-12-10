/**
 * ParallaxHero Component - Usage Example
 * 
 * A scroll-driven parallax hero component with three sections:
 * 1. Hero with zoom-out reveal effect (foreground image zooms to reveal background)
 * 2. Sticky quote section with character-by-character text reveal
 * 3. Final full-width image section
 * 
 * You can use the full ParallaxHero component OR individual sub-components:
 * - HeroZoom: Just the hero with zoom reveal effect
 * - StickyQuote: Just the text reveal section
 * - FullWidthImage: Just the full-width image with vignette
 * 
 * REQUIREMENTS:
 * -------------
 * - GSAP with ScrollTrigger plugin (included in project)
 * - React 18+
 * 
 * USAGE - Full Component:
 * -----------------------
 * 
 * import { ParallaxHero } from '@/components/ParallaxHero';
 * 
 * function MyPage() {
 *   return (
 *     <ParallaxHero
 *       title="Your Title"
 *       backgroundImage="/path/to/background.jpg"
 *       coverImage="/path/to/foreground.png"
 *       quoteText="Your inspiring quote text here..."
 *       finalImage="/path/to/final-image.jpg"
 *     />
 *   );
 * }
 * 
 * 
 * USAGE - Individual Sections:
 * ----------------------------
 * 
 * import { HeroZoom, StickyQuote, FullWidthImage } from '@/components/ParallaxHero';
 * 
 * function MyPage() {
 *   return (
 *     <>
 *       {/* Use just the hero zoom effect *\/}
 *       <HeroZoom
 *         title="Welcome"
 *         backgroundImage="/bg.jpg"
 *         coverImage="/cover.png"
 *       />
 * 
 *       {/* Some other content *\/}
 *       <section>Other content here...</section>
 * 
 *       {/* Use just the sticky quote *\/}
 *       <StickyQuote text="Your quote reveals character by character..." />
 * 
 *       {/* Use just the full-width image *\/}
 *       <FullWidthImage image="/final.jpg" alt="Description" />
 *     </>
 *   );
 * }
 * 
 * 
 * PROPS:
 * ------
 * 
 * ParallaxHero (full component):
 * - title: string - Main title
 * - backgroundImage: string - Background URL (revealed)
 * - coverImage: string - Foreground URL (zooms out)
 * - quoteText: string - Sticky quote text
 * - finalImage: string - Final section image
 * - className?: string - Optional custom class
 * 
 * HeroZoom:
 * - title: string
 * - backgroundImage: string
 * - coverImage: string
 * - className?: string
 * 
 * StickyQuote:
 * - text: string
 * - className?: string
 * 
 * FullWidthImage:
 * - image: string
 * - alt?: string
 * - className?: string
 * 
 */

import React from 'react';
import { 
  ParallaxHero, 
  HeroZoom, 
  StickyQuote, 
  FullWidthImage,
  ParallaxHeroProps 
} from './ParallaxHero';

// ===========================
// Example Data
// ===========================

// Original Hobbiton example (keep as reference)
export const hobbitonExample: ParallaxHeroProps = {
  title: 'Hobbiton',
  backgroundImage: 'https://assets.codepen.io/204808/hobbiton.jpg',
  coverImage: 'https://assets.codepen.io/204808/hobbit-hole.png',
  quoteText: "If ever you are passing my way, don't wait to knock! Tea is at four; but any of you are welcome at any time.",
  finalImage: 'https://assets.codepen.io/204808/hobitton.jpg'
};

// Aptum Global example
export const aptumExample: ParallaxHeroProps = {
  title: 'Aptum Global',
  backgroundImage: 'https://images.unsplash.com/photo-1558171813-4c088753af8f?w=1920&h=1080&fit=crop',
  coverImage: 'https://assets.codepen.io/204808/hobbit-hole.png', // Replace with appropriate image
  quoteText: "Bridging British expertise with Bangladesh's manufacturing excellence. Quality garments, ethical practices, sustainable future.",
  finalImage: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1920&h=1080&fit=crop'
};

// ===========================
// Example Components
// ===========================

/** Full component usage */
export const FullExample: React.FC = () => (
  <ParallaxHero {...hobbitonExample} />
);

/** Using individual sections for more flexibility */
export const ModularExample: React.FC = () => (
  <>
    <HeroZoom
      title="Hobbiton"
      backgroundImage="https://assets.codepen.io/204808/hobbiton.jpg"
      coverImage="https://assets.codepen.io/204808/hobbit-hole.png"
    />
    
    <StickyQuote 
      text="If ever you are passing my way, don't wait to knock! Tea is at four; but any of you are welcome at any time." 
    />
    
    <FullWidthImage 
      image="https://assets.codepen.io/204808/hobitton.jpg" 
      alt="Hobbiton landscape" 
    />
  </>
);

/** Just the quote section */
export const QuoteOnlyExample: React.FC = () => (
  <div style={{ background: '#1f1f1f' }}>
    <StickyQuote 
      text="Quality is not an act, it is a habit. We bring British standards to every garment we produce." 
    />
  </div>
);

/** Just the hero zoom */
export const HeroOnlyExample: React.FC = () => (
  <HeroZoom
    title="Discover"
    backgroundImage="https://images.unsplash.com/photo-1558171813-4c088753af8f?w=1920&h=1080&fit=crop"
    coverImage="https://assets.codepen.io/204808/hobbit-hole.png"
  />
);

// Default export
export default FullExample;
