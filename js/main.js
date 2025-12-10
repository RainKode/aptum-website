// ===========================
// GSAP Animations & Interactions
// ===========================

// Register GSAP plugins
gsap.registerPlugin(ScrollTrigger);

// ===========================
// Navigation
// ===========================
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');
const navbar = document.getElementById('navbar');
const navContainer = document.querySelector('.nav-container');
const navLogo = document.querySelector('.logo h1');
const root = document.documentElement;

const isElementVisible = (element) => {
    if (!element) return false;
    const styles = window.getComputedStyle(element);
    return styles.display !== 'none' && styles.visibility !== 'hidden';
};

const getNavGapValue = () => {
    if (!navContainer) return 0;
    const styles = window.getComputedStyle(navContainer);
    const gap = parseFloat(styles.gap || styles.columnGap || 0);
    return Number.isNaN(gap) ? 0 : gap;
};

const getNavContentWidth = () => {
    if (!navContainer) return 0;
    const logoWidth = navLogo ? navLogo.offsetWidth : 0;
    const menuWidth = navMenu ? navMenu.scrollWidth : 0;
    const burgerWidth = isElementVisible(hamburger) ? hamburger.offsetWidth : 0;
    const visibleSegments = 1 + (navMenu ? 1 : 0) + (isElementVisible(hamburger) ? 1 : 0);
    const totalGap = getNavGapValue() * Math.max(0, visibleSegments - 1);
    const intrinsicWidth = logoWidth + menuWidth + burgerWidth + totalGap;
    return intrinsicWidth || navContainer.scrollWidth || window.innerWidth;
};

let lenisInstance = null;

const initSmoothScroll = () => {
    if (typeof Lenis === 'undefined' || lenisInstance) return;

    lenisInstance = new Lenis({
        duration: 1.15,
        easing: (t) => 1 - Math.pow(1 - t, 3),
        smoothWheel: true,
        smoothTouch: false
    });

    lenisInstance.on('scroll', () => {
        ScrollTrigger.update();
    });

    const raf = (time) => {
        lenisInstance.raf(time);
        requestAnimationFrame(raf);
    };

    requestAnimationFrame(raf);
    window.lenisInstance = lenisInstance;
};

initSmoothScroll();
window.addEventListener('load', initSmoothScroll);

const getNavOffset = () => (navContainer ? navContainer.getBoundingClientRect().height + 24 : 0);

const smoothScrollToTarget = (target) => {
    if (!target) return;
    const offset = getNavOffset();
    if (lenisInstance) {
        lenisInstance.scrollTo(target, {
            offset: -offset,
            duration: 1.05
        });
    } else {
        const top = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: 'smooth' });
    }
};

// Mobile menu toggle
hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close menu when clicking on a link
document.querySelectorAll('.nav-menu li a').forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// Navbar scroll/compact effect
const heroSection = document.querySelector('.hero');
let navTicking = false;
let isScrolled = false;

const updateNavbarState = () => {
    const scrollY = window.scrollY;
    const shouldBeScrolled = scrollY > 50;

    if (shouldBeScrolled !== isScrolled) {
        navbar.classList.toggle('scrolled', shouldBeScrolled);
        isScrolled = shouldBeScrolled;
    }
};

const onScroll = () => {
    if (!navTicking) {
        navTicking = true;
        window.requestAnimationFrame(() => {
            updateNavbarState();
            navTicking = false;
        });
    }
};

window.addEventListener('scroll', onScroll, { passive: true });
window.addEventListener('load', updateNavbarState);
window.addEventListener('resize', updateNavbarState);
updateNavbarState();

const navMorphState = {
    progress: 0,
    metrics: null
};
const navLerp = gsap.utils.interpolate;
const clampProgress = gsap.utils.clamp(0, 1);
let navMorphTrigger = null;

const computeNavMetrics = () => {
    const viewportWidth = window.innerWidth;
    const expandedPaddingX = gsap.utils.clamp(24, 72, viewportWidth * 0.04);
    const expanded = {
        width: viewportWidth,
        paddingX: expandedPaddingX,
        paddingY: 22,
        radius: 0,
        borderAlpha: 0,
        bgAlpha: 0.96,
        shadowOffset: 8,
        shadowBlur: 30,
        shadowAlpha: 0.12,
        navOffset: 0,
        gap: 40
    };

    const compactPaddingX = viewportWidth < 1200 ? 28 : 40;
    const contentWidth = getNavContentWidth();
    const rawCompactWidth = contentWidth + compactPaddingX * 2;
    const compactWidth = Math.min(
        Math.max(rawCompactWidth, 360),
        Math.max(viewportWidth - 40, 320)
    );
    const compact = {
        width: compactWidth,
        paddingX: compactPaddingX,
        paddingY: 10,
        radius: 999,
        borderAlpha: 0.08,
        bgAlpha: 0.98,
        shadowOffset: 35,
        shadowBlur: 70,
        shadowAlpha: 0.25,
        navOffset: 12,
        gap: Math.max(24, Math.min(32, getNavGapValue() || 28))
    };

    return { expanded, compact, viewportWidth, isDesktop: viewportWidth >= 969 };
};

const applyNavMorph = (rawProgress = 0) => {
    if (!navbar || !navContainer) return;

    if (!navMorphState.metrics) {
        navMorphState.metrics = computeNavMetrics();
    }

    const progress = clampProgress(rawProgress);
    navMorphState.progress = progress;
    const { expanded, compact, viewportWidth, isDesktop } = navMorphState.metrics;

    if (!isDesktop) {
        navContainer.style.width = '';
        navContainer.style.maxWidth = '';
        navContainer.style.padding = '';
        navContainer.style.margin = '0 auto';
        navContainer.style.borderRadius = '';
        navContainer.style.border = '';
        navContainer.style.background = `rgba(251, 251, 254, ${expanded.bgAlpha})`;
        navContainer.style.boxShadow = `0 ${expanded.shadowOffset}px ${expanded.shadowBlur}px rgba(0, 0, 0, ${expanded.shadowAlpha})`;
        navbar.style.padding = '0';
        navbar.style.backdropFilter = 'none';
        if (navLogo) {
            navLogo.style.transform = 'scale(1)';
            navLogo.style.letterSpacing = '2px';
        }
        if (navMenu) {
            navMenu.style.gap = '';
            navMenu.style.transform = '';
        }
        if (root) {
            root.style.setProperty('--nav-mobile-menu-offset', `${Math.round(navbar.getBoundingClientRect().height)}px`);
        }
        return;
    }

    const currentWidth = navLerp(expanded.width, compact.width, progress);
    const paddingY = navLerp(expanded.paddingY, compact.paddingY, progress);
    const paddingX = navLerp(expanded.paddingX, compact.paddingX, progress);
    const radius = navLerp(expanded.radius, compact.radius, progress);
    const borderAlpha = navLerp(expanded.borderAlpha, compact.borderAlpha, progress);
    const easedProgress = Math.pow(progress, 0.78);
    const bgAlpha = navLerp(expanded.bgAlpha, compact.bgAlpha, easedProgress);
    const shadowOffset = navLerp(expanded.shadowOffset, compact.shadowOffset, progress);
    const shadowBlur = navLerp(expanded.shadowBlur, compact.shadowBlur, progress);
    const shadowAlpha = navLerp(expanded.shadowAlpha, compact.shadowAlpha, progress);
    const navOffset = navLerp(expanded.navOffset, compact.navOffset, progress);
    const gap = navLerp(expanded.gap, compact.gap, progress);

    navContainer.style.width = `${currentWidth}px`;
    navContainer.style.maxWidth = `${currentWidth}px`;
    navContainer.style.padding = `${paddingY}px ${paddingX}px`;
    navContainer.style.margin = '0 auto';
    navContainer.style.borderRadius = `${radius}px`;
    navContainer.style.border = `1px solid rgba(255, 255, 255, ${borderAlpha})`;
    if (bgAlpha <= 0.02) {
        navContainer.style.background = 'transparent';
    } else {
        navContainer.style.background = `rgba(251, 251, 254, ${bgAlpha})`;
    }
    navContainer.style.boxShadow = `0 ${shadowOffset}px ${shadowBlur}px rgba(0, 0, 0, ${shadowAlpha})`;

    navbar.style.padding = `${navOffset}px 0`;
    navbar.style.backdropFilter = 'none';

    if (navLogo) {
        navLogo.style.transformOrigin = 'left center';
        navLogo.style.transform = `scale(${navLerp(1, 0.95, progress)})`;
        navLogo.style.letterSpacing = `${navLerp(2, 1, progress)}px`;
    }

    if (navMenu) {
        navMenu.style.gap = `${gap}px`;
        navMenu.style.transform = 'translateX(0)';
    }

    if (root) {
        root.style.setProperty('--nav-mobile-menu-offset', `${Math.round(navbar.getBoundingClientRect().height)}px`);
    }
};

const initNavMorph = () => {
    if (!navbar || !navContainer) return;

    const mm = gsap.matchMedia();

    const refreshMetrics = () => {
        navMorphState.metrics = computeNavMetrics();
        applyNavMorph(navMorphState.progress);
        if (navMorphTrigger) {
            navMorphTrigger.refresh();
        }
    };

    mm.add('(min-width: 969px)', () => {
        refreshMetrics();

        navMorphTrigger = ScrollTrigger.create({
            trigger: document.body,
            start: 'top top',
            end: () => Math.max((heroSection ? heroSection.offsetHeight : window.innerHeight * 0.5) * 0.6, 220),
            scrub: true,
            onUpdate: (self) => {
                applyNavMorph(self.progress);
            }
        });

        window.addEventListener('resize', refreshMetrics);
        ScrollTrigger.addEventListener('refreshInit', refreshMetrics);

        return () => {
            window.removeEventListener('resize', refreshMetrics);
            ScrollTrigger.removeEventListener('refreshInit', refreshMetrics);
            if (navMorphTrigger) {
                navMorphTrigger.kill();
                navMorphTrigger = null;
            }
            navMorphState.progress = 0;
            refreshMetrics();
        };
    });

    mm.add('(max-width: 968px)', () => {
        if (navMorphTrigger) {
            navMorphTrigger.kill();
            navMorphTrigger = null;
        }
        navMorphState.progress = 0;
        refreshMetrics();
        const handleMobileResize = () => refreshMetrics();
        window.addEventListener('resize', handleMobileResize);
        return () => {
            window.removeEventListener('resize', handleMobileResize);
        };
    });
};

initNavMorph();

// ===========================
// Hero Section Animations
// ===========================
window.addEventListener('load', () => {
    // Hero title animation
    gsap.to('.hero-title', {
        opacity: 1,
        y: 0,
        duration: 1,
        delay: 0.3,
        ease: 'power3.out'
    });

    // Hero subtitle animation
    gsap.to('.hero-subtitle', {
        opacity: 1,
        y: 0,
        duration: 1,
        delay: 0.6,
        ease: 'power3.out'
    });

    // Hero button animation
    gsap.to('.hero-content .btn', {
        opacity: 1,
        y: 0,
        duration: 1,
        delay: 0.9,
        ease: 'power3.out'
    });

    // Scroll indicator animation
    gsap.to('.scroll-indicator', {
        opacity: 0.8,
        duration: 1,
        delay: 1.2,
        ease: 'power3.out'
    });
});

// ===========================
// Mission Section Animation
// ===========================
if (document.querySelector('.mission-overview')) {
    gsap.from('.mission-copy', {
        opacity: 0,
        x: -40,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: {
            trigger: '.mission-overview',
            start: 'top 80%',
            once: true
        }
    });

    gsap.from('.mission-sidebar', {
        opacity: 0,
        x: 40,
        duration: 1,
        ease: 'power3.out',
        delay: 0.1,
        scrollTrigger: {
            trigger: '.mission-overview',
            start: 'top 80%',
            once: true
        }
    });
}

// ===========================
// Section Animations
// ===========================

// Section headers
gsap.utils.toArray('.section-header').forEach(header => {
    gsap.from(header, {
        opacity: 0,
        y: 50,
        duration: 1,
        scrollTrigger: {
            trigger: header,
            start: 'top 85%',
            end: 'bottom 20%',
            toggleActions: 'play none none none'
        }
    });
});

// Difference section content
gsap.from('.difference-text', {
    opacity: 0,
    x: -50,
    duration: 1,
    scrollTrigger: {
        trigger: '.difference-content',
        start: 'top 75%',
        end: 'bottom 20%',
        toggleActions: 'play none none none'
    }
});

gsap.from('.difference-image', {
    opacity: 0,
    x: 50,
    duration: 1,
    scrollTrigger: {
        trigger: '.difference-content',
        start: 'top 75%',
        end: 'bottom 20%',
        toggleActions: 'play none none none'
    }
});

// Mission cards
gsap.utils.toArray('.mission-card').forEach((card, index) => {
    gsap.from(card, {
        opacity: 0,
        y: 50,
        duration: 0.8,
        delay: index * 0.2,
        scrollTrigger: {
            trigger: card,
            start: 'top 85%',
            end: 'bottom 20%',
            toggleActions: 'play none none none'
        }
    });
});

// CTA section
gsap.from('.cta-content', {
    opacity: 0,
    scale: 0.9,
    duration: 1,
    scrollTrigger: {
        trigger: '.cta-section',
        start: 'top 80%',
        end: 'bottom 20%',
        toggleActions: 'play none none none'
    }
});

// ===========================
// Smooth Scroll for Anchor Links
// ===========================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
        const href = anchor.getAttribute('href');
        if (!href) return;
        const target = document.querySelector(href);
        if (target) {
            e.preventDefault();
            smoothScrollToTarget(target);
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        }
    });
});

// ===========================
// Parallax Effect for Hero
// ===========================
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const heroContent = document.querySelector('.hero-content');
    if (heroContent) {
        heroContent.style.transform = `translateY(${scrolled * 0.5}px)`;
        heroContent.style.opacity = 1 - scrolled / 600;
    }
});

// ===========================
// Timeline Animation (About Page)
// ===========================
if (document.querySelector('.timeline')) {
    gsap.utils.toArray('.timeline-item').forEach((item, index) => {
        gsap.to(item, {
            opacity: 1,
            y: 0,
            duration: 0.8,
            delay: index * 0.2,
            scrollTrigger: {
                trigger: item,
                start: 'top 85%',
                end: 'bottom 20%',
                toggleActions: 'play none none none'
            }
        });
    });
}

// ===========================
// Page Load Animation
// ===========================
document.addEventListener('DOMContentLoaded', () => {
    document.body.style.opacity = '0';
    gsap.to('body', {
        opacity: 1,
        duration: 0.5,
        ease: 'power2.inOut'
    });
});

// ===========================
// Box Column 1 Component (Swiper)
// ===========================
if (document.querySelector('.steps')) {
    let swiper = new Swiper('.steps', {
        slidesPerView: 1,
        spaceBetween: 20,
        autoHeight: true,
        pagination: {
            el: '.swiper-pagination',
            clickable: true
        },
        breakpoints: {
            768: {
                slidesPerView: 2
            },
            1024: {
                slidesPerView: 3
            }
        }
    });
}

// ===========================
// Knitwear Showcase Slider
// ===========================
const initKnitwearSlider = (trackId, prevId, nextId, dotsId) => {
    const track = document.getElementById(trackId);
    if (!track) return;

    const wrap = track.parentElement;
    const cards = Array.from(track.children);
    const prev = document.getElementById(prevId);
    const next = document.getElementById(nextId);
    const dotsBox = document.getElementById(dotsId);

    const isMobile = () => matchMedia("(max-width:767px)").matches;

    // Create dots
    if (dotsBox) {
        // Clear existing dots if any (to prevent duplicates if re-initialized)
        dotsBox.innerHTML = '';
        cards.forEach((_, i) => {
            const dot = document.createElement("span");
            dot.className = "knitwear-dot";
            dot.onclick = () => activate(i, true);
            dotsBox.appendChild(dot);
        });
    }

    const dots = dotsBox ? Array.from(dotsBox.children) : [];

    let current = 0;

    function center(i) {
        const card = cards[i];
        if (!card) return;

        const axis = isMobile() ? "top" : "left";
        const size = isMobile() ? "clientHeight" : "clientWidth";
        const start = isMobile() ? card.offsetTop : card.offsetLeft;

        // Adjust scroll position to center the card
        if (isMobile()) {
            card.scrollIntoView({ behavior: "smooth", block: "center" });
        } else {
            wrap.scrollTo({
                left: start - (wrap.clientWidth / 2 - card.clientWidth / 2),
                behavior: "smooth"
            });
        }
    }

    function toggleUI(i) {
        cards.forEach((c, k) => c.toggleAttribute("active", k === i));
        dots.forEach((d, k) => d.classList.toggle("active", k === i));
        if (prev) prev.disabled = i === 0;
        if (next) next.disabled = i === cards.length - 1;
    }

    function activate(i, scroll) {
        if (i < 0 || i >= cards.length) return;
        current = i;
        toggleUI(i);
        if (scroll) center(i);
    }

    function go(step) {
        activate(Math.min(Math.max(current + step, 0), cards.length - 1), true);
    }

    if (prev) prev.onclick = () => go(-1);
    if (next) next.onclick = () => go(1);

    cards.forEach((card, i) => {
        card.addEventListener(
            "mouseenter",
            () => matchMedia("(hover:hover)").matches && activate(i, true)
        );
        card.addEventListener("click", () => activate(i, true));
    });

    let sx = 0,
        sy = 0;

    track.addEventListener(
        "touchstart",
        (e) => {
            sx = e.touches[0].clientX;
            sy = e.touches[0].clientY;
        },
        { passive: true }
    );

    track.addEventListener(
        "touchend",
        (e) => {
            const dx = e.changedTouches[0].clientX - sx;
            const dy = e.changedTouches[0].clientY - sy;
            if (isMobile() ? Math.abs(dy) > 60 : Math.abs(dx) > 60)
                go((isMobile() ? dy : dx) > 0 ? -1 : 1);
        },
        { passive: true }
    );

    if (dotsBox && window.matchMedia("(max-width:767px)").matches) dotsBox.hidden = true;

    // Use a unique event listener for resize to avoid conflicts if possible, 
    // or just let it be. Since it's a closure, 'current' is specific to this instance.
    window.addEventListener("resize", () => center(current));

    // Initialize
    toggleUI(0);
    setTimeout(() => center(0), 100);
};

// Initialize existing slider
initKnitwearSlider("knitwear-track", "knitwear-prev", "knitwear-next", "knitwear-dots");

// Initialize new slider (will run if elements exist)
initKnitwearSlider("knitwear-track-2", "knitwear-prev-2", "knitwear-next-2", "knitwear-dots-2");
