"use client";

import React, { useState, useEffect } from "react";

const IMAGES = [
  "/images/leadership/exec-1.jpg",
  "/images/leadership/exec-2.jpg",
];

export default function ExecutiveLeadershipSlider() {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % IMAGES.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div
      style={{
        display: "inline-flex",
        flexDirection: "column",
        width: "260px",
        background: "#ffffff",
        borderRadius: "16px",
        overflow: "hidden",
        border: "1px solid #e2e8f0",
        boxShadow: "0 10px 30px -8px rgba(15, 23, 42, 0.12)",
      }}
    >
      <div
        style={{
          position: "relative",
          width: "100%",
          aspectRatio: "4 / 4.6",
          background: "#f1f5f9",
          overflow: "hidden",
        }}
      >
        {IMAGES.map((src, idx) => (
          <img
            key={src}
            src={src}
            alt="Prof. Maddali Lakshmi Narayana Rao"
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
            height: "52px",
            background: "linear-gradient(to top, rgba(15, 23, 42, 0.55), transparent)",
            pointerEvents: "none",
          }}
        />

        {/* Pill dot indicators */}
        <div
          style={{
            position: "absolute",
            bottom: "12px",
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
      </div>

      <div
        style={{
          padding: "1rem 1.1rem 1.15rem",
          textAlign: "center",
          borderTop: "3px solid var(--primary-maroon)",
          background: "#ffffff",
        }}
      >
        <p
          style={{
            margin: 0,
            fontWeight: 700,
            color: "#0f172a",
            fontSize: "0.98rem",
            lineHeight: 1.4,
          }}
        >
          Prof. Maddali Lakshmi Narayana Rao
        </p>
      </div>
    </div>
  );
}
