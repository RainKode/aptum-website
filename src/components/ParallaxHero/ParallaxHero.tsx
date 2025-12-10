import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './ParallaxHero.css';

// Register GSAP plugins
gsap.registerPlugin(ScrollTrigger);

/* ===========================
   Sub-Components for flexible usage
   =========================== */

export interface HeroZoomProps {
  /** Main title displayed over the hero */
  title: string;
  /** Background image URL (blurred initially, reveals on scroll) */
  backgroundImage: string;
  /** Foreground/cover image URL (zooms out on scroll to reveal background) */
  coverImage: string;
  /** Optional custom class name */
  className?: string;
}

export interface StickyQuoteProps {
  /** Quote or text for the sticky reveal section */
  text: string;
  /** Optional custom class name */
  className?: string;
}

export interface FullWidthImageProps {
  /** Image URL */
  image: string;
  /** Alt text */
  alt?: string;
  /** Optional custom class name */
  className?: string;
}

export interface ParallaxHeroProps {
  /** Main title displayed over the hero */
  title: string;
  /** Background image URL (blurred initially, reveals on scroll) */
  backgroundImage: string;
  /** Foreground/cover image URL (zooms out on scroll to reveal background) */
  coverImage: string;
  /** Quote or text for the sticky reveal section */
  quoteText: string;
  /** Final full-width image at the bottom */
  finalImage: string;
  /** Optional custom class name */
  className?: string;
}

/* ===========================
   HeroZoom - Standalone hero with zoom reveal
   =========================== */
export const HeroZoom: React.FC<HeroZoomProps> = ({
  title,
  backgroundImage,
  coverImage,
  className = ''
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const uniqueId = useRef(`hero-${Math.random().toString(36).substr(2, 9)}`);

  useEffect(() => {
    const id = uniqueId.current;
    const ctx = gsap.context(() => {
      gsap
        .timeline({
          scrollTrigger: {
            trigger: `[data-hero-id="${id}"] .parallax-hero__hero-container`,
            start: 'top top',
            end: '+=150%',
            pin: true,
            scrub: 1
          }
        })
        .to(`[data-hero-id="${id}"] .parallax-hero__cover-img`, {
          scale: 2,
          z: 350,
          transformOrigin: 'center center',
          ease: 'power1.inOut'
        })
        .to(
          `[data-hero-id="${id}"] .parallax-hero__cover`,
          {
            '--overlay-opacity': 0,
            ease: 'power1.inOut'
          },
          '<'
        )
        .to(
          `[data-hero-id="${id}"] .parallax-hero__bg`,
          {
            scale: 1.1,
            filter: 'blur(0px) brightness(1)',
            ease: 'power1.inOut'
          },
          '<'
        )
        .to(
          `[data-hero-id="${id}"] .parallax-hero__title`,
          {
            scale: 1,
            xPercent: -50,
            yPercent: -50,
            opacity: 1,
            filter: 'blur(0px)',
            ease: 'power1.inOut'
          },
          '<'
        );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className={`parallax-hero ${className}`} data-hero-id={uniqueId.current}>
      <div className="parallax-hero__hero-container">
        <section className="parallax-hero__hero">
          <div className="parallax-hero__content">
            <div 
              className="parallax-hero__bg" 
              style={{ backgroundImage: `url(${backgroundImage})` }}
            />
            <h1 className="parallax-hero__title">{title}</h1>
          </div>
          <div className="parallax-hero__cover">
            <img 
              className="parallax-hero__cover-img" 
              src={coverImage} 
              alt="" 
            />
          </div>
        </section>
      </div>
    </div>
  );
};

/* ===========================
   StickyQuote - Standalone sticky text reveal section
   =========================== */
export const StickyQuote: React.FC<StickyQuoteProps> = ({
  text,
  className = ''
}) => {
  const sectionRef = useRef<HTMLElement>(null);
  const quoteRef = useRef<HTMLParagraphElement>(null);
  const uniqueId = useRef(`quote-${Math.random().toString(36).substr(2, 9)}`);
  const [isInitialized, setIsInitialized] = useState(false);

  useEffect(() => {
    const id = uniqueId.current;
    const quoteElement = quoteRef.current;
    
    if (!quoteElement || isInitialized) return;

    // Split text into characters
    const textContent = text;
    quoteElement.innerHTML = textContent
      .split('')
      .map(char => `<span class="parallax-hero__char">${char === ' ' ? '&nbsp;' : char}</span>`)
      .join('');

    setIsInitialized(true);

    const chars = quoteElement.querySelectorAll('.parallax-hero__char');
    gsap.set(chars, { opacity: 0.2, y: 0 });

    const ctx = gsap.context(() => {
      gsap
        .timeline({
          scrollTrigger: {
            trigger: `[data-quote-id="${id}"]`,
            pin: true,
            start: 'center center',
            end: '+=1500',
            scrub: 1
          }
        })
        .to(chars, {
          opacity: 1,
          duration: 1,
          ease: 'none',
          stagger: 1
        })
        .to({}, { duration: 10 })
        .to(`[data-quote-id="${id}"] .parallax-hero__quote`, {
          opacity: 0,
          scale: 1.2,
          duration: 50
        });
    }, sectionRef);

    return () => ctx.revert();
  }, [text, isInitialized]);

  return (
    <section 
      ref={sectionRef} 
      className={`parallax-hero__section-stick ${className}`}
      data-quote-id={uniqueId.current}
    >
      <p ref={quoteRef} className="parallax-hero__quote">
        {text}
      </p>
    </section>
  );
};

/* ===========================
   FullWidthImage - Standalone full-width image with vignette
   =========================== */
export const FullWidthImage: React.FC<FullWidthImageProps> = ({
  image,
  alt = '',
  className = ''
}) => {
  return (
    <section className={`parallax-hero__final ${className}`}>
      <img 
        className="parallax-hero__final-img" 
        src={image} 
        alt={alt} 
      />
    </section>
  );
};

/* ===========================
   ParallaxHero - Complete component with all three sections
   =========================== */
export const ParallaxHero: React.FC<ParallaxHeroProps> = ({
  title,
  backgroundImage,
  coverImage,
  quoteText,
  finalImage,
  className = ''
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const quoteRef = useRef<HTMLParagraphElement>(null);
  const uniqueId = useRef(`parallax-${Math.random().toString(36).substr(2, 9)}`);
  const [isInitialized, setIsInitialized] = useState(false);

  useEffect(() => {
    const id = uniqueId.current;
    const quoteElement = quoteRef.current;

    const ctx = gsap.context(() => {
      // Hero parallax zoom animation
      gsap
        .timeline({
          scrollTrigger: {
            trigger: `[data-parallax-id="${id}"] .parallax-hero__hero-container`,
            start: 'top top',
            end: '+=150%',
            pin: true,
            scrub: 1
          }
        })
        .to(`[data-parallax-id="${id}"] .parallax-hero__cover-img`, {
          scale: 2,
          z: 350,
          transformOrigin: 'center center',
          ease: 'power1.inOut'
        })
        .to(
          `[data-parallax-id="${id}"] .parallax-hero__cover`,
          {
            '--overlay-opacity': 0,
            ease: 'power1.inOut'
          },
          '<'
        )
        .to(
          `[data-parallax-id="${id}"] .parallax-hero__bg`,
          {
            scale: 1.1,
            filter: 'blur(0px) brightness(1)',
            ease: 'power1.inOut'
          },
          '<'
        )
        .to(
          `[data-parallax-id="${id}"] .parallax-hero__title`,
          {
            scale: 1,
            xPercent: -50,
            yPercent: -50,
            opacity: 1,
            filter: 'blur(0px)',
            ease: 'power1.inOut'
          },
          '<'
        );

      // Text reveal animation
      if (quoteElement && !isInitialized) {
        quoteElement.innerHTML = quoteText
          .split('')
          .map(char => `<span class="parallax-hero__char">${char === ' ' ? '&nbsp;' : char}</span>`)
          .join('');

        setIsInitialized(true);

        const chars = quoteElement.querySelectorAll('.parallax-hero__char');
        gsap.set(chars, { opacity: 0.2, y: 0 });

        gsap
          .timeline({
            scrollTrigger: {
              trigger: `[data-parallax-id="${id}"] .parallax-hero__section-stick`,
              pin: true,
              start: 'center center',
              end: '+=1500',
              scrub: 1
            }
          })
          .to(chars, {
            opacity: 1,
            duration: 1,
            ease: 'none',
            stagger: 1
          })
          .to({}, { duration: 10 })
          .to(`[data-parallax-id="${id}"] .parallax-hero__quote`, {
            opacity: 0,
            scale: 1.2,
            duration: 50
          });
      }
    }, containerRef);

    return () => ctx.revert();
  }, [quoteText, isInitialized]);

  return (
    <div ref={containerRef} className={`parallax-hero ${className}`} data-parallax-id={uniqueId.current}>
      {/* Hero Section with Zoom Effect */}
      <div className="parallax-hero__hero-container">
        <section className="parallax-hero__hero">
          <div className="parallax-hero__content">
            <div 
              className="parallax-hero__bg" 
              style={{ backgroundImage: `url(${backgroundImage})` }}
            />
            <h1 className="parallax-hero__title">{title}</h1>
          </div>
          <div className="parallax-hero__cover">
            <img 
              className="parallax-hero__cover-img" 
              src={coverImage} 
              alt="" 
            />
          </div>
        </section>
      </div>

      {/* Sticky Quote Section */}
      <section className="parallax-hero__section-stick">
        <p ref={quoteRef} className="parallax-hero__quote">
          {quoteText}
        </p>
      </section>

      {/* Final Image Section */}
      <section className="parallax-hero__final">
        <img 
          className="parallax-hero__final-img" 
          src={finalImage} 
          alt="" 
        />
      </section>
    </div>
  );
};

export default ParallaxHero;
