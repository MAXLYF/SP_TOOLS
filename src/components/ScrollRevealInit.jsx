import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const REVEAL_SELECTOR = [
  '.stats-strip-section',
  '.home-categories-section',
  '.why-trust-sp-section',
  '.featured-showcase-section',
  '.home-cta-section',
  '.about-heritage-section',
  '.about-distribution-section',
  '.catalogue-gallery-section',
  '.catalogue-index-section'
].join(', ');

export default function ScrollRevealInit() {
  const { pathname } = useLocation();

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const sectionElements = Array.from(document.querySelectorAll(REVEAL_SELECTOR));
    sectionElements.forEach((el) => {
      el.classList.add('reveal-section');
      if (prefersReduced) el.classList.add('is-visible');
    });

    // Directional image/card animations (alternating left/right/bottom/zoom)
    const directionalElements = [];

    const addDir = (el, cls, delayMs = 0) => {
      if (!el) return;
      el.classList.add(cls);
      if (delayMs > 0) el.style.transitionDelay = `${delayMs}ms`;
      if (prefersReduced) el.classList.add('is-visible');
      directionalElements.push(el);
    };

    // Explore Our Product Range cards: alternate left / right
    document.querySelectorAll('.home-category-card').forEach((el, idx) => {
      addDir(el, idx % 2 === 0 ? 'anim-from-left' : 'anim-from-right', (idx % 5) * 100);
    });

    // Product cards: alternate left / right with subtle stagger
    document.querySelectorAll('.industrial-product-card').forEach((el, idx) => {
      addDir(el, idx % 2 === 0 ? 'anim-from-left' : 'anim-from-right', (idx % 3) * 110);
    });

    // Gallery photo cards: alternate bottom-to-top / zoom-in
    document.querySelectorAll('.gallery-photo-card').forEach((el, idx) => {
      addDir(el, idx % 2 === 0 ? 'anim-from-bottom' : 'anim-zoom-in', (idx % 3) * 100);
    });

    // About Us page: text from left, image card from right
    document.querySelectorAll('.heritage-copy').forEach((el) => addDir(el, 'anim-from-left', 0));
    document.querySelectorAll('.heritage-card-box').forEach((el) => addDir(el, 'anim-from-right', 120));

    const allTargets = [...sectionElements, ...directionalElements];

    if (prefersReduced || typeof IntersectionObserver === 'undefined') {
      allTargets.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -36px 0px' }
    );

    allTargets.forEach((el) => observer.observe(el));

    // Subtle parallax on homepage hero image
    let rafId = null;
    const heroImg = document.querySelector('.hero-featured-image');
    const onScroll = () => {
      if (!heroImg || rafId !== null) return;
      rafId = window.requestAnimationFrame(() => {
        const y = Math.min(window.scrollY * 0.08, 28);
        heroImg.style.transform = `translate3d(0, ${y}px, 0)`;
        rafId = null;
      });
    };

    if (heroImg) {
      window.addEventListener('scroll', onScroll, { passive: true });
    }

    return () => {
      observer.disconnect();
      if (heroImg) window.removeEventListener('scroll', onScroll);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, [pathname]);

  return null;
}
