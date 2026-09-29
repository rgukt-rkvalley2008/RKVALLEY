"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import HeroSection from "@/components/Hero/HeroSection";
import NoticeBoard from "@/components/Notices/NoticeBoard";
import ImportantNews from "@/components/Notices/ImportantNews";

import DepartmentGrid from "@/components/Departments/DepartmentGrid";
import PlacementSection from "@/components/Placements/PlacementSection";
import CampusGallery from "@/components/Gallery/CampusGallery";
import { Tender } from "@/data/rguktData";
import { fetchTenders } from "@/lib/db/tenders";
import { useApp } from "@/context/AppContext";

export default function HomePage() {
  const { openDocModal } = useApp();
  const [tendersData, setTendersData] = useState<Tender[]>([]);
  const [isVideoHovered, setIsVideoHovered] = useState(false);
  const [isLoadingTenders, setIsLoadingTenders] = useState(true);

  useEffect(() => {
    setIsLoadingTenders(true);
    fetchTenders()
      .then(setTendersData)
      .catch(console.error)
      .finally(() => setIsLoadingTenders(false));

    // Global Section Scroll Animation
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("reveal-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -50px 0px" });

    const sections = document.querySelectorAll("section");
    sections.forEach((sec) => {
      // Don't apply to hero to avoid double animations
      if (!sec.classList.contains("hero") && !sec.classList.contains("hero-section")) {
        sec.classList.add("reveal-on-scroll");
        observer.observe(sec);
      }
    });

    return () => observer.disconnect();
  }, []);

  return (
    <>
      {/* 1. Hero Section */}
      <HeroSection />

      {/* Important News Ticker */}
      <ImportantNews />


      {/* 3. Live Notice Board & Urgent Updates */}
      <NoticeBoard />

      {/* 4. About & Video (Merged Side-by-Side) */}
      <section className="section-padding about-section" aria-label="About Institute & Campus Video">
        <div className="container">
          <div className="about-grid">
            
            {/* Left Column: Text Content */}
            <div style={{ display: "flex", flexDirection: "column" }}>
              <div>
                <span className="section-tag">Institutional Heritage</span>
              <h3 className="section-title" style={{ marginBottom: "1rem" }}>
                Empowering Exceptional Talent Through Technology
              </h3>
              <p className="about-content-text">
                Rajiv Gandhi University of Knowledge Technologies (RGUKT) RK Valley was founded in 2008 by the Government of Andhra Pradesh to bridge the urban-rural technological divide. Located in the serene valley of Idupulapaya, Kadapa, the institute combines world-class pedagogy with a 100% residential campus.
              </p>

              <div className="about-features-list">
                <div className="about-feature-item">
                  <div className="about-feature-icon">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
                    </svg>
                  </div>
                  <div>
                    <h5 className="about-feature-title">Merit-Based Rural Inclusion</h5>
                    <p className="about-feature-desc">Special deprivation scoring for rural government school toppers.</p>
                  </div>
                </div>

                <div className="about-feature-item">
                  <div className="about-feature-icon">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <rect x="2" y="3" width="20" height="14" rx="2" ry="2"></rect>
                      <line x1="8" y1="21" x2="16" y2="21"></line>
                      <line x1="12" y1="17" x2="12" y2="21"></line>
                    </svg>
                  </div>
                  <div>
                    <h5 className="about-feature-title">1:1 ICT Computing Model</h5>
                    <p className="about-feature-desc">Individual laptops and high-speed campus-wide 10 Gbps network.</p>
                  </div>
                </div>

                <div className="about-feature-item">
                  <div className="about-feature-icon">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path>
                      <polyline points="9 22 9 12 15 12 15 22"></polyline>
                    </svg>
                  </div>
                  <div>
                    <h5 className="about-feature-title">100% Residential Living</h5>
                    <p className="about-feature-desc">Hygienic mechanized dining, sports arena, and 24x7 healthcare.</p>
                  </div>
                </div>

                <div className="about-feature-item">
                  <div className="about-feature-icon">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"></polyline>
                    </svg>
                  </div>
                  <div>
                    <h5 className="about-feature-title">Industry-Ready Research</h5>
                    <p className="about-feature-desc">Extensive core placements, patent support, and student startups.</p>
                  </div>
                </div>
              </div>
              </div>
              
              <div>
                <style>{`
                  .btn-animated-arrow { transition: transform 0.2s ease-in-out; }
                  .btn:hover .btn-animated-arrow { transform: translateX(4px); }
                `}</style>
                <Link href="/about" className="btn btn-primary" style={{ marginTop: "1rem", display: "inline-flex", alignItems: "center", gap: "0.5rem" }}>
                  Learn More About RGUKT Paradigm
                  <svg className="btn-animated-arrow" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
                </Link>
              </div>
            </div>

            {/* Right Column: Video & Social Networks */}
            <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", height: "100%" }}>
              
              {/* Campus Video */}
              <div>
                <span className="section-tag" style={{ marginBottom: "0.5rem" }}>Campus Life</span>
                <h3 className="section-title" style={{ marginBottom: "1rem" }}>Experience RGUKT RK Valley</h3>
                <div 
                  style={{ 
                    width: "100%", 
                    maxWidth: "520px", 
                    margin: "0 auto", 
                    borderRadius: "16px", 
                    overflow: "hidden", 
                    boxShadow: isVideoHovered ? "var(--shadow-2xl, 0 25px 50px -12px rgba(0, 0, 0, 0.25))" : "var(--shadow-xl)", 
                    aspectRatio: "16/9", 
                    background: "#000",
                    transform: isVideoHovered ? "scale(1.05)" : "scale(1)",
                    transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
                    zIndex: isVideoHovered ? 10 : 1,
                    position: "relative"
                  }}
                  onMouseEnter={() => setIsVideoHovered(true)}
                  onMouseLeave={() => setIsVideoHovered(false)}
                >
                  <iframe 
                    width="100%" 
                    height="100%" 
                    src={`https://www.youtube.com/embed/FjK9tdeIFiM?rel=0${isVideoHovered ? "&autoplay=1&mute=1" : ""}`}
                    title="RGUKT RK Valley Campus Tour" 
                    frameBorder="0" 
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
                    allowFullScreen
                  ></iframe>
                </div>
              </div>

              {/* Social Networks */}
              <div style={{ marginTop: "2.5rem" }}>
                <span className="section-tag" style={{ marginBottom: "0.5rem" }}>Social Networks</span>
                <h3 className="section-title" style={{ marginBottom: "1rem" }}>Join Our Digital Community</h3>
                <div style={{
                  display: "flex",
                  flexWrap: "nowrap",
                  gap: "0.5rem",
                  overflowX: "auto",
                  paddingBottom: "0.5rem",
                  scrollbarWidth: "none", // Firefox
                  msOverflowStyle: "none",  // IE and Edge
                }} className="social-pills-container">
                  <style>{`.social-pills-container::-webkit-scrollbar { display: none; }`}</style>
                  {/* Facebook Pill */}
                  <a href="https://www.facebook.com/share/19PbLCmiBr/" target="_blank" rel="noopener noreferrer" style={{
                    background: "#ffffff", borderRadius: "50px", padding: "0.4rem 0.75rem 0.4rem 0.75rem", display: "flex", alignItems: "center", gap: "0.4rem", textDecoration: "none", color: "#1877F2", boxShadow: "0 1px 3px rgba(0,0,0,0.05)", transition: "all 0.2s", whiteSpace: "nowrap"
                  }} onMouseOver={(e) => { e.currentTarget.style.transform = "translateY(-2px)"; e.currentTarget.style.boxShadow = "0 4px 6px rgba(24, 119, 242, 0.15)"; }} onMouseOut={(e) => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "0 1px 3px rgba(0,0,0,0.05)"; }}>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.469h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.469h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
                    <div style={{ display: "flex", flexDirection: "column" }}>
                      <span style={{ fontSize: "0.8rem", fontWeight: 600, color: "#1e293b", lineHeight: "1" }}>Facebook</span>
                      <span style={{ fontSize: "0.65rem", color: "#64748b", marginTop: "2px" }}>@rguktrkv</span>
                    </div>
                  </a>

                  {/* Twitter Pill */}
                  <a href="https://x.com/RGUKTRKVOFFI" target="_blank" rel="noopener noreferrer" style={{
                    background: "#ffffff", borderRadius: "50px", padding: "0.4rem 0.75rem 0.4rem 0.75rem", display: "flex", alignItems: "center", gap: "0.4rem", textDecoration: "none", color: "#1DA1F2", boxShadow: "0 1px 3px rgba(0,0,0,0.05)", transition: "all 0.2s", whiteSpace: "nowrap"
                  }} onMouseOver={(e) => { e.currentTarget.style.transform = "translateY(-2px)"; e.currentTarget.style.boxShadow = "0 4px 6px rgba(29, 161, 242, 0.15)"; }} onMouseOut={(e) => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "0 1px 3px rgba(0,0,0,0.05)"; }}>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723 10.054 10.054 0 01-3.127 1.184 4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/></svg>
                    <div style={{ display: "flex", flexDirection: "column" }}>
                      <span style={{ fontSize: "0.8rem", fontWeight: 600, color: "#1e293b", lineHeight: "1" }}>Twitter</span>
                      <span style={{ fontSize: "0.65rem", color: "#64748b", marginTop: "2px" }}>@rguktrkv</span>
                    </div>
                  </a>

                  {/* LinkedIn Pill */}
                  <a href="https://www.linkedin.com/school/rgukt-rkv/" target="_blank" rel="noopener noreferrer" style={{
                    background: "#ffffff", borderRadius: "50px", padding: "0.4rem 0.75rem 0.4rem 0.75rem", display: "flex", alignItems: "center", gap: "0.4rem", textDecoration: "none", color: "#0A66C2", boxShadow: "0 1px 3px rgba(0,0,0,0.05)", transition: "all 0.2s", whiteSpace: "nowrap"
                  }} onMouseOver={(e) => { e.currentTarget.style.transform = "translateY(-2px)"; e.currentTarget.style.boxShadow = "0 4px 6px rgba(10, 102, 194, 0.15)"; }} onMouseOut={(e) => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "0 1px 3px rgba(0,0,0,0.05)"; }}>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
                    <div style={{ display: "flex", flexDirection: "column" }}>
                      <span style={{ fontSize: "0.8rem", fontWeight: 600, color: "#1e293b", lineHeight: "1" }}>LinkedIn</span>
                      <span style={{ fontSize: "0.65rem", color: "#64748b", marginTop: "2px" }}>RGUKT RK Valley</span>
                    </div>
                  </a>

                  {/* Youtube Pill */}
                  <a href="https://youtube.com/@adminsocialnetwork?si=mQhKRFaoIE_YA-y6" target="_blank" rel="noopener noreferrer" style={{
                    background: "#ffffff", borderRadius: "50px", padding: "0.4rem 0.75rem 0.4rem 0.75rem", display: "flex", alignItems: "center", gap: "0.4rem", textDecoration: "none", color: "#FF0000", boxShadow: "0 1px 3px rgba(0,0,0,0.05)", transition: "all 0.2s", whiteSpace: "nowrap"
                  }} onMouseOver={(e) => { e.currentTarget.style.transform = "translateY(-2px)"; e.currentTarget.style.boxShadow = "0 4px 6px rgba(255, 0, 0, 0.15)"; }} onMouseOut={(e) => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "0 1px 3px rgba(0,0,0,0.05)"; }}>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>
                    <div style={{ display: "flex", flexDirection: "column" }}>
                      <span style={{ fontSize: "0.8rem", fontWeight: 600, color: "#1e293b", lineHeight: "1" }}>YouTube</span>
                      <span style={{ fontSize: "0.65rem", color: "#64748b", marginTop: "2px" }}>@rguktrkv_official</span>
                    </div>
                  </a>

                  {/* Instagram Pill */}
                  <a href="https://www.instagram.com/rguktrkv_official?utm_source=qr&igsh=NXVrNmlpcjY2ZmM0" target="_blank" rel="noopener noreferrer" style={{
                    background: "#ffffff", borderRadius: "50px", padding: "0.4rem 0.75rem 0.4rem 0.75rem", display: "flex", alignItems: "center", gap: "0.4rem", textDecoration: "none", color: "#E1306C", boxShadow: "0 1px 3px rgba(0,0,0,0.05)", transition: "all 0.2s", whiteSpace: "nowrap"
                  }} onMouseOver={(e) => { e.currentTarget.style.transform = "translateY(-2px)"; e.currentTarget.style.boxShadow = "0 4px 6px rgba(225, 48, 108, 0.15)"; }} onMouseOut={(e) => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "0 1px 3px rgba(0,0,0,0.05)"; }}>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/></svg>
                    <div style={{ display: "flex", flexDirection: "column" }}>
                      <span style={{ fontSize: "0.8rem", fontWeight: 600, color: "#1e293b", lineHeight: "1" }}>Instagram</span>
                      <span style={{ fontSize: "0.65rem", color: "#64748b", marginTop: "2px" }}>@rgukt_rkvalley</span>
                    </div>
                  </a>
              </div>
            </div>
            {/* End Right Column wrapper */}
            </div>

          </div>
        </div>
      </section>

      {/* 6. Academic Departments Showcase */}
      <DepartmentGrid />

      {/* 7. Student Services Dashboard */}
      <section className="section-padding student-services-section" aria-label="Student Services">
        <div className="container">
          <div className="section-header">
            <div>
              <span className="section-tag">Campus Ecosystem</span>
              <h3 className="section-title">Student Services & Welfare</h3>
              <p className="section-subtitle">
                Dedicated 24x7 student amenities supporting academic, physical, and holistic personal growth.
              </p>
            </div>
            <Link href="/students" className="btn btn-primary" style={{ fontSize: "0.85rem", display: "inline-flex", alignItems: "center", gap: "0.5rem" }}>
              Explore Campus Life
              <svg className="btn-animated-arrow" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
            </Link>
          </div>

          <div className="services-grid">
            <div className="service-card">
              <div className="service-icon-wrap">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path><polyline points="9 22 9 12 15 12 15 22"></polyline></svg>
              </div>
              <h4 className="service-title">Hostels & Central Dining</h4>
              <p className="service-desc">Spacious residential blocks with RO water purification, solar heating, and mechanized catering kitchens.</p>
            </div>

            <div className="service-card">
              <div className="service-icon-wrap">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"></path><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"></path></svg>
              </div>
              <h4 className="service-title">Central Digital Library</h4>
              <p className="service-desc">Over 75,000 volumes, IEEE/ScienceDirect e-resources, and a 200-seat 24x7 digital reading wing.</p>
            </div>

            <div className="service-card">
              <div className="service-icon-wrap">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"></circle><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"></path><path d="M2 12h20"></path></svg>
              </div>
              <h4 className="service-title">Sports Stadium & SAC</h4>
              <p className="service-desc">Athletic tracks, indoor basketball/badminton courts, and a robust Student Activity Center.</p>
            </div>

            <div className="service-card">
              <div className="service-icon-wrap">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 12h-4l-3 9L9 3l-3 9H2"></path></svg>
              </div>
              <h4 className="service-title">Campus Hospital</h4>
              <p className="service-desc">30-bed hospital with resident medical officers, emergency ambulance service, and pharmacy.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 8. Placements & Corporate Relations */}
      <PlacementSection />



      {/* 10. Campus Gallery */}
      <CampusGallery />



      {/* 12. Accreditations Bar */}
      <div className="official-links-bar" aria-label="Official Links & Accreditations">
        <div className="container">
          <div className="official-links-grid">
            <a href="https://www.ugc.gov.in" target="_blank" rel="noopener" className="official-link-card">UGC Portal</a>
            <a href="https://www.aicte-india.org" target="_blank" rel="noopener" className="official-link-card">AICTE Approved</a>
            <a href="https://www.naac.gov.in" target="_blank" rel="noopener" className="official-link-card">NAAC Portal</a>
            <a href="https://www.nirfindia.org" target="_blank" rel="noopener" className="official-link-card">NIRF Ranking</a>
            <a href="https://apsche.ap.gov.in" target="_blank" rel="noopener" className="official-link-card">APSCHE AP</a>
            <a href="https://ndl.iitkgp.ac.in" target="_blank" rel="noopener" className="official-link-card">National Digital Library</a>
          </div>
        </div>
      </div>
    </>
  );
}




