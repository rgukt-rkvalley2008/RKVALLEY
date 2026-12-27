"use client";

import React, { useEffect, useState } from "react";

export interface ExecutiveLeadershipImage {
  src: string;
  alt: string;
  objectPosition?: string;
}

interface ExecutiveLeadershipCardProps {
  name: string;
  images: ExecutiveLeadershipImage[];
  intervalMs?: number;
}

export default function ExecutiveLeadershipCard({
  name,
  images,
  intervalMs = 4000,
}: ExecutiveLeadershipCardProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (images.length <= 1) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % images.length);
    }, intervalMs);
    return () => window.clearInterval(timer);
  }, [images.length, intervalMs]);

  return (
    <div style={{ width: "215px", maxWidth: "100%", textAlign: "center" }}>
      <div
        style={{
          position: "relative",
          width: "100%",
          height: "255px",
          borderRadius: "12px",
          overflow: "hidden",
          border: "2px solid var(--primary-maroon, #800517)",
          background: "#f8fafc",
          boxShadow: "0 4px 12px rgba(0, 0, 0, 0.08)",
        }}
      >
        {images.map((img, idx) => (
          <img
            key={idx}
            src={img.src}
            alt={img.alt}
            style={{
              position: "absolute",
              inset: 0,
              width: "100%",
              height: "100%",
              objectFit: "cover",
              objectPosition: img.objectPosition || "center top",
              opacity: idx === activeIndex ? 1 : 0,
              transition: "opacity 1s ease-in-out",
            }}
          />
        ))}

        {images.length > 1 && (
          <div
            style={{
              position: "absolute",
              bottom: "10px",
              left: "50%",
              transform: "translateX(-50%)",
              display: "flex",
              alignItems: "center",
              gap: "6px",
              zIndex: 2,
            }}
          >
            {images.map((_, idx) => (
              <button
                key={idx}
                type="button"
                aria-label={`Show photo ${idx + 1} of ${name}`}
                aria-current={idx === activeIndex ? "true" : undefined}
                onClick={() => setActiveIndex(idx)}
                style={{
                  width: idx === activeIndex ? "9px" : "7px",
                  height: idx === activeIndex ? "9px" : "7px",
                  padding: 0,
                  borderRadius: "50%",
                  border: "none",
                  background:
                    idx === activeIndex
                      ? "#ffffff"
                      : "rgba(255, 255, 255, 0.65)",
                  boxShadow: "0 1px 3px rgba(0, 0, 0, 0.45)",
                  cursor: "pointer",
                  transition: "all 0.3s ease",
                }}
              />
            ))}
          </div>
        )}
      </div>

      <h3
        style={{
          color: "var(--primary-dark, #0f172a)",
          fontSize: "1.02rem",
          fontWeight: 700,
          lineHeight: 1.35,
          margin: "0.85rem 0 0 0",
        }}
      >
        {name}
      </h3>
    </div>
  );
}
