"use client";

import React, { useState } from "react";
import { RGUKT_DATA, Facility } from "@/data/rguktData";
import { ArrowLeft } from "lucide-react";

export default function BranchesGallery({ facility }: { facility: Facility }) {
  const engineeringBranches = RGUKT_DATA.departments
    .filter(d => d.category === "Engineering" && d.id !== "aiml")
    .sort((a, b) => a.name.localeCompare(b.name));
  const [activeBranch, setActiveBranch] = useState<string | null>(null);

  // Since we don't have distinct images for each department yet,
  // we'll use placeholder images or shared campus images.
  const branchImages: Record<string, { src: string, title: string }[]> = {
    "aiml": [
      { src: "/images/computing_lab.jpg", title: "AI & Computing Lab" },
      { src: "/images/campus_hero.jpg", title: "AI Department Block" }
    ],
    "che": [
      { src: "/images/library.jpeg", title: "Chemical Dept Reference Library" },
      { src: "/images/campus_aerial.jpg", title: "Chemical Block Aerial View" }
    ],
    "ce": [
      { src: "/images/full_1.png", title: "Civil Engineering Structures" },
      { src: "/images/img_full_2.png", title: "Civil Department" }
    ],
    "cse": [
      { src: "/images/computing_lab.jpg", title: "Advanced Computing Center" },
      { src: "/images/campus_image.png", title: "CSE Block" }
    ],
    "eee": [
      { src: "/images/full_3.png", title: "EEE Labs Overview" },
      { src: "/images/campus_hero.jpg", title: "EEE Academic Block" }
    ],
    "ece": [
      { src: "/images/computing_lab.jpg", title: "Electronics Lab" },
      { src: "/images/campus_aerial.jpg", title: "ECE Department Area" }
    ],
    "me": [
      { src: "/images/sports_complex.jpg", title: "Mechanical Workshops Area" },
      { src: "/images/full_1.png", title: "ME Department" }
    ],
    "mme": [
      { src: "/images/campus_hero.jpg", title: "Metallurgy Block" },
      { src: "/images/library.jpeg", title: "Material Science Lab Area" }
    ]
  };

  const getBranchThumbnail = (branchId: string) => {
    return branchImages[branchId]?.[0]?.src || "/images/campus_hero.jpg";
  };

  const currentImages = activeBranch ? (branchImages[activeBranch] || [
    { src: "/images/campus_hero.jpg", title: "Department Block" }
  ]) : [];

  const selectedBranchData = activeBranch ? engineeringBranches.find(b => b.id === activeBranch) : null;

  return (
    <section className="section-padding">
      <div className="container">
        
        {!activeBranch ? (
          <>
            <div className="section-header-centered" style={{ marginBottom: "3rem" }}>
              <span className="section-tag">{facility.category}</span>
              <h1 className="section-title">{facility.title}</h1>
              <p className="section-subtitle" style={{ maxWidth: "800px", margin: "0 auto" }}>
                {facility.description}
              </p>
            </div>

            <div className="gallery-grid">
              {engineeringBranches.map(branch => (
                <div 
                  key={branch.id} 
                  className="gallery-card" 
                  style={{ cursor: "pointer" }}
                  onClick={() => setActiveBranch(branch.id)}
                >
                  <img src={getBranchThumbnail(branch.id)} alt={branch.name} className="gallery-img" loading="lazy" />
                  <div className="gallery-overlay">
                    <span className="gallery-tag">{branch.code}</span>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", gap: "1rem" }}>
                      <h4 className="gallery-title" style={{ margin: 0 }}>{branch.name}</h4>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </>
        ) : (
          <>
            <div style={{ marginBottom: "2rem" }}>
              <button 
                onClick={() => setActiveBranch(null)}
                style={{ 
                  display: "inline-flex", 
                  alignItems: "center", 
                  gap: "0.5rem", 
                  background: "transparent", 
                  border: "none", 
                  color: "var(--primary-maroon)", 
                  fontWeight: "600", 
                  cursor: "pointer",
                  fontSize: "1rem",
                  padding: "0"
                }}
              >
                <ArrowLeft size={18} /> Back to Branches
              </button>
            </div>

            <div className="section-header-centered" style={{ marginBottom: "3rem" }}>
              <span className="section-tag">{selectedBranchData?.code}</span>
              <h1 className="section-title">{selectedBranchData?.name} Gallery</h1>
              <p className="section-subtitle" style={{ maxWidth: "800px", margin: "0 auto" }}>
                Explore the facilities, laboratories, and infrastructure of the {selectedBranchData?.name} department.
              </p>
            </div>

            <style dangerouslySetInnerHTML={{__html: `
              .gallery-img-container {
                position: relative;
                border-radius: 12px;
                overflow: hidden;
                box-shadow: var(--shadow-md);
                cursor: pointer;
              }
              .gallery-img-inner {
                width: 100%;
                height: 250px;
                object-fit: cover;
                display: block;
                transition: transform 0.4s ease;
              }
              .gallery-img-container:hover .gallery-img-inner {
                transform: scale(1.05);
              }
              .gallery-overlay-inner {
                position: absolute;
                inset: 0;
                background: linear-gradient(to top, rgba(80, 0, 10, 0.9) 0%, rgba(0, 0, 0, 0.4) 40%, transparent 100%);
                display: flex;
                flex-direction: column;
                justify-content: flex-end;
                align-items: flex-start;
                padding: 1.5rem;
                opacity: 0;
                transition: opacity 0.4s ease;
              }
              .gallery-img-container:hover .gallery-overlay-inner {
                opacity: 1;
              }
              .gallery-overlay-content {
                transform: translateY(15px);
                transition: transform 0.4s ease;
              }
              .gallery-img-container:hover .gallery-overlay-content {
                transform: translateY(0);
              }
              .gallery-overlay-category {
                color: #d4af37;
                font-size: 0.85rem;
                font-weight: 700;
                text-transform: uppercase;
                letter-spacing: 1px;
                margin-bottom: 0.25rem;
              }
              .gallery-overlay-title-inner {
                color: white;
                font-size: 1.25rem;
                font-weight: 700;
                margin: 0;
              }
            `}} />

            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(350px, 1fr))", gap: "1.5rem" }}>
              {currentImages.map((img, idx) => (
                <div key={idx} className="gallery-img-container">
                  <img 
                    src={img.src} 
                    alt={img.title} 
                    className="gallery-img-inner"
                    loading="lazy" 
                  />
                  <div className="gallery-overlay-inner">
                    <div className="gallery-overlay-content">
                      <div className="gallery-overlay-category">
                        {selectedBranchData?.code}
                      </div>
                      <h3 className="gallery-overlay-title-inner">
                        {img.title}
                      </h3>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </section>
  );
}
