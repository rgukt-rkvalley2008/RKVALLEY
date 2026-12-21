"use client";

import React, { useState, useEffect } from "react";

const IMAGES = [
  "/images/leadership/director-rkvalley-1.png",
  "/images/leadership/director-rkvalley-2.jpg",
];

export default function RkvDirectorSlider() {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % IMAGES.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  return (
    <>
      {IMAGES.map((src, idx) => (
        <img
          key={src}
          src={src}
          alt="Prof. G. Vijaya Prakash"
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition: "top center",
            opacity: activeIndex === idx ? 1 : 0,
            transition: "opacity 1.4s ease-in-out",
          }}
        />
      ))}

      {/* Subtle bottom gradient for dot contrast */}
      <div
        style={{
          position: "absolute",
          insetInline: 0,
          bottom: 0,
          height: "48px",
          background: "linear-gradient(to top, rgba(15, 23, 42, 0.5), transparent)",
          pointerEvents: "none",
        }}
      />

      {/* Pill dot indicators */}
      <div
        style={{
          position: "absolute",
          bottom: "10px",
          left: "50%",
          transform: "translateX(-50%)",
          display: "flex",
          alignItems: "center",
          gap: "6px",
          padding: "5px 10px",
          borderRadius: "9999px",
          background: "rgba(15, 23, 42, 0.45)",
          backdropFilter: "blur(6px)",
          zIndex: 2,
        }}
      >
        {IMAGES.map((_, idx) => (
          <button
            key={idx}
            type="button"
            aria-label={`Slide ${idx + 1}`}
            onClick={() => setActiveIndex(idx)}
            style={{
              width: activeIndex === idx ? "18px" : "7px",
              height: "7px",
              borderRadius: "9999px",
              border: "none",
              padding: 0,
              cursor: "pointer",
              background: activeIndex === idx ? "#ffffff" : "rgba(255, 255, 255, 0.5)",
              transition: "all 0.3s ease",
            }}
          />
        ))}
      </div>
    </>
  );
}
