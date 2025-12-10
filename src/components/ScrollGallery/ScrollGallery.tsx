import { useRef } from 'react';
import './ScrollGallery.css';

export interface ScrollGalleryProps {
  /** Array of 4 corner/side images */
  images: [string, string, string, string];
  /** Featured center image that reveals on scroll */
  featuredImage: string;
  /** Optional custom class name */
  className?: string;
  /** Alt text for images */
  altTexts?: {
    images?: [string, string, string, string];
    featured?: string;
  };
}

export const ScrollGallery: React.FC<ScrollGalleryProps> = ({
  images,
  featuredImage,
  className = '',
  altTexts
}) => {
  const containerRef = useRef<HTMLDivElement>(null);

  return (
    <div ref={containerRef} className={`scroll-gallery ${className}`}>
      <main className="scroll-gallery__main" style={{ '--n': 4 } as React.CSSProperties}>
        <img 
          className="scroll-gallery__img scroll-gallery__img--end" 
          src={images[0]} 
          alt={altTexts?.images?.[0] || ''} 
          style={{ '--i': 0 } as React.CSSProperties}
        />
        <img 
          className="scroll-gallery__img scroll-gallery__img--mid" 
          src={images[1]} 
          alt={altTexts?.images?.[1] || ''} 
          style={{ '--i': 1 } as React.CSSProperties}
        />
        <img 
          className="scroll-gallery__img scroll-gallery__img--mid" 
          src={images[2]} 
          alt={altTexts?.images?.[2] || ''} 
          style={{ '--i': 2 } as React.CSSProperties}
        />
        <img 
          className="scroll-gallery__img scroll-gallery__img--end" 
          src={images[3]} 
          alt={altTexts?.images?.[3] || ''} 
          style={{ '--i': 3 } as React.CSSProperties}
        />
        <img 
          className="scroll-gallery__img scroll-gallery__img--feat" 
          src={featuredImage} 
          alt={altTexts?.featured || ''} 
        />
      </main>
    </div>
  );
};

export default ScrollGallery;
