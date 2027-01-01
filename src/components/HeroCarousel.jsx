import React, { useState, useEffect } from 'react';

const SLIDES = [
  {
    src: '/images/catalogue/carbide-inserts.jpg',
    fallback: '/images/catalogue/turning-tools.jpg',
    alt: 'CARBRIX Precision Carbide Cutting Inserts'
  },
  {
    src: '/images/catalogue/tool-holders.jpg',
    fallback: '/images/catalogue/turning-tools.jpg',
    alt: 'CARBRIX Precision CNC Tool Holders'
  }
];

export default function HeroCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  // Preload both images
  useEffect(() => {
    SLIDES.forEach((slide) => {
      const img = new Image();
      img.src = slide.src;
    });
  }, []);

  // Auto-rotate every 5s when not hovered
  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev === 0 ? 1 : 0));
    }, 5000);
    return () => clearInterval(timer);
  }, [isPaused]);

  return (
    <div
      className="hero-visual-frame hero-carousel-frame"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div
        className="hero-carousel-track"
        style={{
          transform: `translate3d(0, -${activeIndex * 100}%, 0)`
        }}
      >
        {SLIDES.map((slide, idx) => (
          <div key={slide.src} className="hero-carousel-slide">
            <img
              src={slide.src}
              alt={slide.alt}
              className="hero-featured-image"
              loading={idx === 0 ? 'eager' : 'eager'}
              onError={(e) => {
                e.target.onerror = null;
                e.target.src = slide.fallback;
              }}
            />
          </div>
        ))}
      </div>

      <div className="hero-floating-badge">
        <span className="badge-status-dot"></span>
        <span>ISO 1832 CERTIFIED • 0.005mm TOLERANCE</span>
      </div>

      <div className="hero-carousel-dots" aria-label="Hero slide controls">
        {SLIDES.map((slide, idx) => (
          <button
            key={slide.src}
            type="button"
            className={`hero-carousel-dot ${activeIndex === idx ? 'is-active' : ''}`}
            aria-label={`Show slide ${idx + 1}: ${slide.alt}`}
            aria-current={activeIndex === idx ? 'true' : undefined}
            onClick={() => setActiveIndex(idx)}
          />
        ))}
      </div>
    </div>
  );
}
