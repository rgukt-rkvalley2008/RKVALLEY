import React from "react";
import { notFound } from "next/navigation";
import { RGUKT_DATA, Facility } from "@/data/rguktData";
import Breadcrumb from "@/components/Common/Breadcrumb";
import BranchesGallery from "@/components/Gallery/BranchesGallery";

interface Props {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({ params }: Props) {
  const p = await params;
  const facility = RGUKT_DATA.campusFacilities.find((f: Facility) => f.id === p.id);
  if (!facility) return { title: "Gallery Not Found" };
  
  return {
    title: `${facility.title} | RGUKT RK Valley`,
    description: facility.description,
  };
}

export default async function FacilityGalleryPage({ params }: Props) {
  const p = await params;
  const facility = RGUKT_DATA.campusFacilities.find((f: Facility) => f.id === p.id);
  
  if (!facility || (!facility.galleryImages?.length && facility.id !== "branches")) {
    notFound();
  }

  if (facility.id === "branches") {
    return (
      <main className="page-main">
        <Breadcrumb title={facility.title} category="Campus Gallery" />
        <BranchesGallery facility={facility} />
      </main>
    );
  }

  return (
    <main className="page-main">
      <Breadcrumb title={facility.title} category="Campus Gallery" />
      
      <section className="section-padding">
        <div className="container">
          <div className="section-header-centered" style={{ marginBottom: "3rem" }}>
            <span className="section-tag">{facility.category}</span>
            <h1 className="section-title">{facility.title}</h1>
            <p className="section-subtitle" style={{ maxWidth: "800px", margin: "0 auto" }}>
              {facility.description}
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
            .gallery-img {
              width: 100%;
              height: 250px;
              object-fit: cover;
              display: block;
              transition: transform 0.4s ease;
            }
            .gallery-img-container:hover .gallery-img {
              transform: scale(1.05);
            }
            .gallery-overlay {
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
            .gallery-img-container:hover .gallery-overlay {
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
            .gallery-overlay-title {
              color: white;
              font-size: 1.25rem;
              font-weight: 700;
              margin: 0;
            }
            .gallery-number-badge {
              position: absolute;
              top: 10px;
              left: 10px;
              background: rgba(0, 0, 0, 0.8);
              color: white;
              font-size: 1rem;
              font-weight: bold;
              padding: 0.25rem 0.75rem;
              border-radius: 20px;
              z-index: 10;
              border: 2px solid #d4af37;
            }
          `}} />

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(350px, 1fr))", gap: "1.5rem" }}>
            {facility.galleryImages?.map((img, idx) => {
              // Custom text mapping for specific images
              let displayTitle = facility.id === 'aerial' ? "330+ Acres of RKV Campus" : facility.title;
              let displayCategory = facility.category.toUpperCase();

              // Custom titles for SAC images
              if (facility.id === 'sports') {
                const num = idx + 1;
                if (num >= 1 && num <= 3) {
                  displayTitle = "Outside View of SAC";
                } else if (num === 4) {
                  displayTitle = "Entrance of SAC";
                } else if (num >= 5 && num <= 8) {
                  displayTitle = "Inside View of SAC";
                } else if (num >= 9 && num <= 10) {
                  displayTitle = "Table Tennis";
                } else if (num >= 11 && num <= 17) {
                  displayTitle = "Basketball Court";
                }
              }

              // Custom titles for Computer Center images
              if (facility.id === 'computing') {
                const num = idx + 1;
                if (num === 2 || num === 3) {
                  displayTitle = "Lab - 01";
                } else if (num === 4 || num === 5) {
                  displayTitle = "Lab - 02";
                } else if (num >= 6 && num <= 9) {
                  displayTitle = "Mini Seminar Hall";
                } else if (num === 10) {
                  displayTitle = "Open Area";
                } else if (num >= 11 && num <= 13) {
                  displayTitle = "Hall 3";
                } else if (num >= 14 && num <= 16) {
                  displayTitle = "Hall 4";
                }
              }

              // Images 4, 5, and 10 (indices 3, 4, and 9) are the engineering gates
              const isGateImage = facility.id === 'aerial' && (idx === 3 || idx === 4 || idx === 9); 

              if (isGateImage) {
                displayTitle = "Gate - 01";
                displayCategory = "ENGINEERING GATE";
              } else if (facility.id === 'aerial' && idx === 11) {
                displayTitle = "A view from Gate - 01";
                displayCategory = "ENGINEERING GATE";
              } else if (facility.id === 'aerial' && (idx === 5 || idx === 6 || idx === 7)) {
                displayTitle = "A View from outside of the central library";
              }

              return (
                <div key={idx} className="gallery-img-container">
                  <div className="gallery-number-badge">{idx + 1}</div>
                  <img 
                    src={img} 
                    alt={`${facility.title} - Image ${idx + 1}`} 
                    className="gallery-img"
                    loading="lazy" 
                  />
                  <div className="gallery-overlay">
                    <div className="gallery-overlay-content">
                      <div className="gallery-overlay-category">{displayCategory}</div>
                      <h3 className="gallery-overlay-title">
                        {displayTitle}
                      </h3>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </main>
  );
}
