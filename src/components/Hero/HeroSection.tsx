"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { HERO_HIGHLIGHTS } from "@/data/heroHighlightsData";

export default function HeroSection() {
  const router = useRouter();
  const [activeSlide, setActiveSlide] = useState(0);

  const slides = HERO_HIGHLIGHTS;

  const nextSlide = () => setActiveSlide((prev) => (prev + 1) % slides.length);
  const prevSlide = () => setActiveSlide((prev) => (prev - 1 + slides.length) % slides.length);

  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    const slideTimer = setInterval(nextSlide, 6000);
    return () => clearInterval(slideTimer);
  }, [slides.length]);

  const handleHeroClick = () => {
    const current = slides[activeSlide];
    if (current?.slug) {
      router.push(`/highlights/${current.slug}`);
    }
  };

  return (
    <section 
      className="hero-section" 
      aria-label="University Hero Overview" 
      style={{ alignItems: "flex-end", paddingBottom: "6rem", cursor: "pointer" }}
      onClick={handleHeroClick}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="hero-bg-slider">
        {slides.map((slide, idx) => (
          <div 
            key={slide.slug}
            className={`hero-bg-slide ${slide.slideClass} ${activeSlide === idx ? 'active' : ''}`}
            style={{
              opacity: activeSlide === idx ? 1 : 0,
              transform: activeSlide === idx ? 'scale(1)' : 'scale(1.05)',
              transition: 'opacity 1.5s ease-in-out, transform 6s linear',
              animation: 'none'
            }}
          ></div>
        ))}
      </div>
      <div className="hero-overlay" style={{ backgroundImage: "linear-gradient(180deg, rgba(15, 23, 42, 0.25) 0%, rgba(15, 23, 42, 0.65) 100%)" }}></div>

      {/* Navigation Arrows */}
      <button 
        onClick={(e) => { e.stopPropagation(); prevSlide(); }}
        style={{ 
          position: "absolute", left: "2rem", top: "50%", transform: "translateY(-50%)", zIndex: 20, 
          background: "rgba(0,0,0,0.4)", color: "#fff", border: "1px solid rgba(255,255,255,0.2)", 
          borderRadius: "50%", width: "48px", height: "48px", display: "flex", alignItems: "center", justifyContent: "center", 
          cursor: "pointer", transition: "all 0.3s ease",
          opacity: isHovered ? 1 : 0,
          visibility: isHovered ? "visible" : "hidden"
        }}
        aria-label="Previous Slide"
        onMouseOver={(e) => e.currentTarget.style.background = "rgba(0,0,0,0.7)"}
        onMouseOut={(e) => e.currentTarget.style.background = "rgba(0,0,0,0.4)"}
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="15 18 9 12 15 6"></polyline></svg>
      </button>

      <button 
        onClick={(e) => { e.stopPropagation(); nextSlide(); }}
        style={{ 
          position: "absolute", right: "2rem", top: "50%", transform: "translateY(-50%)", zIndex: 20, 
          background: "rgba(0,0,0,0.4)", color: "#fff", border: "1px solid rgba(255,255,255,0.2)", 
          borderRadius: "50%", width: "48px", height: "48px", display: "flex", alignItems: "center", justifyContent: "center", 
          cursor: "pointer", transition: "all 0.3s ease",
          opacity: isHovered ? 1 : 0,
          visibility: isHovered ? "visible" : "hidden"
        }}
        aria-label="Next Slide"
        onMouseOver={(e) => e.currentTarget.style.background = "rgba(0,0,0,0.7)"}
        onMouseOut={(e) => e.currentTarget.style.background = "rgba(0,0,0,0.4)"}
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="9 18 15 12 9 6"></polyline></svg>
      </button>
      
      {/* Dots Indicator */}
      <div style={{ position: "absolute", bottom: "3rem", right: "3rem", zIndex: 20, display: "flex", gap: "0.5rem" }}>
        {slides.map((_, idx) => (
          <button
            key={idx}
            onClick={(e) => { e.stopPropagation(); setActiveSlide(idx); }}
            style={{ 
              width: activeSlide === idx ? "24px" : "8px", 
              height: "8px", 
              borderRadius: "4px", 
              background: activeSlide === idx ? "#ef4444" : "rgba(255,255,255,0.5)", 
              border: "none", 
              cursor: "pointer",
              transition: "all 0.3s ease"
            }}
            aria-label={`Go to slide ${idx + 1}`}
          />
        ))}
      </div>
      
      <div className="container" style={{ position: "absolute", zIndex: 10, bottom: "1rem", left: 0, right: 0 }}>
        <div className="hero-content">
          <div style={{ display: 'grid', width: "100%" }}>
            {slides.map((slide, idx) => (
              <div 
                key={idx}
                style={{
                  gridArea: '1 / 1',
                  maxWidth: '820px',
                  marginLeft: slide.slug === 'upsc-awareness-program' ? 'auto' : '0',
                  textAlign: slide.slug === 'upsc-awareness-program' ? 'right' : 'left',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'flex-start',
                  opacity: activeSlide === idx ? 1 : 0,
                  transform: activeSlide === idx ? 'translateY(0) scale(1)' : 'translateY(30px) scale(0.97)',
                  filter: activeSlide === idx ? 'blur(0px)' : 'blur(10px)',
                  visibility: activeSlide === idx ? 'visible' : 'hidden',
                  transition: 'all 1.2s cubic-bezier(0.16, 1, 0.3, 1)',
                  pointerEvents: activeSlide === idx ? 'auto' : 'none'
                }}
              >


                <h2 className="hero-title" style={{ fontSize: "clamp(1.5rem, 3vw, 2.5rem)", marginBottom: "0.25rem", lineHeight: "1.1" }}>
                  {(() => {
                    const parts = slide.title.split(slide.accentWord);
                    if (parts.length < 2) return slide.title;
                    return (
                      <>
                        {parts[0]}
                        <span>{slide.accentWord}</span>
                        {parts.slice(1).join(slide.accentWord)}
                      </>
                    );
                  })()}
                </h2>

                <p className="hero-subtitle" style={{ whiteSpace: 'pre-line', fontSize: "0.95rem", marginBottom: "0", maxWidth: "600px" }}>
                  {slide.subtitle}
                </p>
              </div>
            ))}
          </div>

        </div>
      </div>
      
    </section>
  );
}
