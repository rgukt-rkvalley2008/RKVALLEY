"use client";

import React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useApp } from "@/context/AppContext";
import { RGUKT_DATA, Facility } from "@/data/rguktData";
import { ArrowRight } from "lucide-react";

interface CampusGalleryProps {
  hideViewMore?: boolean;
}

export default function CampusGallery({ hideViewMore = false }: CampusGalleryProps) {
  const { openDocModal } = useApp();
  const router = useRouter();

  const handleOpenImage = (f: Facility) => {
    if (f.galleryImages && f.galleryImages.length > 0) {
      router.push(`/gallery/${f.id}`);
      return;
    }

    if (f.id === "branches") {
      router.push(`/gallery/${f.id}`);
      return;
    }

    openDocModal(
      f.title,
      "gallery.jpg",
      <div>
        <img
          src={f.image}
          alt={f.title}
          style={{ width: "100%", borderRadius: "10px", marginBottom: "1rem", maxHeight: "420px", objectFit: "cover" }}
        />
        <p style={{ fontSize: "0.95rem", color: "#475569", lineHeight: 1.6 }}>{f.description}</p>
      </div>
    );
  };

  return (
    <section className="section-padding campus-gallery-section" aria-label="Campus Facilities Gallery">
      <div className="container">
        <div className="section-header-centered">
          <span className="section-tag">Campus Life & Architecture</span>
          <h3 className="section-title">Campus Infrastructure Gallery</h3>
          <p className="section-subtitle">
            Take a visual tour through our sprawling 330-acre academic facilities, laboratories, and sports grounds.
          </p>
        </div>

        <div className="gallery-grid">
          {RGUKT_DATA.campusFacilities.map((f: Facility) => (
            <div 
              key={f.id} 
              className="gallery-card" 
              style={{ cursor: "pointer" }}
              onClick={() => handleOpenImage(f)}
            >
              <img src={f.image} alt={f.title} className="gallery-img" loading="lazy" />
              <div className="gallery-overlay">
                <span className="gallery-tag">{f.category}</span>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", gap: "1rem" }}>
                  <h4 className="gallery-title" style={{ margin: 0 }}>{f.title}</h4>
                  {hideViewMore && (
                    <>
                      {(f.galleryImages && f.galleryImages.length > 0 || f.id === "branches") ? (
                        <Link 
                          href={`/gallery/${f.id}`}
                          className="btn-glass-gallery"
                          onClick={(e) => e.stopPropagation()}
                        >
                          View <ArrowRight size={14} />
                        </Link>
                      ) : (
                        <span 
                          role="button"
                          className="btn-glass-gallery"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleOpenImage(f);
                          }}
                          style={{ cursor: "pointer", display: "inline-flex", alignItems: "center" }}
                        >
                          View <ArrowRight size={14} />
                        </span>
                      )}
                    </>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
        {!hideViewMore && (
          <div style={{ display: "flex", justifyContent: "flex-end", marginTop: "3rem" }}>
            <style>{`
              .view-more-btn {
                background-color: var(--primary-maroon);
                color: #ffffff;
                padding: 0.5rem 1.25rem;
                border-radius: 50px;
                font-weight: 600;
                font-size: 0.875rem;
                text-decoration: none;
                transition: transform 0.3s ease, box-shadow 0.3s ease;
                display: inline-flex;
                align-items: center;
              }
              .view-more-btn:hover {
                transform: translateY(-2px) scale(1.02);
                box-shadow: 0 10px 20px -10px var(--primary-maroon);
              }
              .view-more-btn svg {
                transition: transform 0.3s ease;
              }
              .view-more-btn:hover svg {
                transform: translateX(4px);
              }
            `}</style>
            <Link href="/gallery" className="btn btn-primary view-more-btn">
              View More<ArrowRight size={16} style={{ marginLeft: "4px" }} />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
