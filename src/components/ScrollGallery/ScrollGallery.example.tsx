/**
 * ScrollGallery Component - Usage Example
 * 
 * A scroll-driven image gallery with a stunning clip-path reveal effect.
 * As the user scrolls, corner images animate and a featured center image
 * is revealed through a clip-path animation.
 * 
 * FEATURES:
 * ---------
 * - CSS scroll-driven animations (no JavaScript needed for animation)
 * - 4 corner/side images that translate based on scroll position
 * - Featured image reveals through clip-path inset animation
 * - Sticky positioning for immersive scroll experience
 * - Responsive design
 * 
 * USAGE:
 * ------
 * 
 * import { ScrollGallery } from '@/components/ScrollGallery';
 * 
 * function MyPage() {
 *   return (
 *     <ScrollGallery
 *       images={[
 *         'https://example.com/image1.jpg',
 *         'https://example.com/image2.jpg',
 *         'https://example.com/image3.jpg',
 *         'https://example.com/image4.jpg',
 *       ]}
 *       featuredImage="https://example.com/featured.jpg"
 *     />
 *   );
 * }
 * 
 * 
 * PROPS:
 * ------
 * - images: [string, string, string, string] (required)
 *   Array of exactly 4 image URLs for corners/sides
 *   Order: [top-left/end, top-mid, bottom-mid, bottom-right/end]
 * 
 * - featuredImage: string (required)
 *   URL for the featured center image that reveals on scroll
 * 
 * - className?: string (optional)
 *   Additional CSS class for custom styling
 * 
 * - altTexts?: object (optional)
 *   Alt text for accessibility
 *   {
 *     images?: [string, string, string, string],
 *     featured?: string
 *   }
 * 
 * 
 * HOW IT WORKS:
 * -------------
 * 1. Component takes up 400dvh (4x viewport height) for scroll space
 * 2. Main grid is sticky at top with 100dvh height
 * 3. CSS @property --k animates from 0 to 1 based on scroll progress
 * 4. Corner images translate based on --k value
 * 5. Featured image clip-path reveals from edges to full view
 * 
 * 
 * CUSTOMIZATION:
 * --------------
 * Override CSS variables:
 * 
 * .scroll-gallery__main {
 *   --g: 1em;  // Gap between images
 * }
 * 
 * Change scroll height by modifying:
 * .scroll-gallery {
 *   height: 400dvh;  // Increase for slower scroll, decrease for faster
 * }
 * 
 */

import React from 'react';
import { ScrollGallery, ScrollGalleryProps } from './ScrollGallery';

// Original example with reference images
export const originalExample: ScrollGalleryProps = {
  images: [
    'https://images.unsplash.com/photo-1759776054700-e6912d243d49?w=600',
    'https://images.unsplash.com/photo-1761991062157-df67faab3a23?w=600',
    'https://images.unsplash.com/photo-1760159201322-8a0574c1296c?w=600',
    'https://images.unsplash.com/photo-1762029261747-e9dea65803fb?w=600',
  ],
  featuredImage: 'https://images.unsplash.com/photo-1760867191563-791f803e1bcd?w=1600'
};

// Aptum Global example (fashion/manufacturing theme)
export const aptumExample: ScrollGalleryProps = {
  images: [
    'https://images.unsplash.com/photo-1558171813-4c088753af8f?w=600',
    'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=600',
    'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=600',
    'https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=600',
  ],
  featuredImage: 'https://images.unsplash.com/photo-1445205170230-053b83016050?w=1600',
  altTexts: {
    images: ['Fabric detail', 'Manufacturing', 'Retail store', 'Team collaboration'],
    featured: 'Fashion collection'
  }
};

// Example component
export const ScrollGalleryExample: React.FC = () => (
  <ScrollGallery {...originalExample} />
);

export default ScrollGalleryExample;
