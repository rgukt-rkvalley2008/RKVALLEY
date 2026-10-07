"use client";

import React, { useState } from "react";
import Link from "next/link";
import { RGUKT_DATA, Department } from "@/data/rguktData";
import { ArrowRight } from "lucide-react";

export default function DepartmentGrid() {
  const depts = RGUKT_DATA.departments.filter(d => d.category === "Engineering").slice(0, 8);

  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = React.useRef<HTMLElement>(null);

  React.useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1, rootMargin: "0px 0px -50px 0px" }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="section-padding" style={{ background: "#ffffff" }} aria-label="Academic Departments">
      <div className="container">
        <style>{`
          .popup-card {
            opacity: 0;
            transform: translateY(60px);
            transition: opacity 1s cubic-bezier(0.2, 0.8, 0.2, 1), transform 1s cubic-bezier(0.2, 0.8, 0.2, 1);
          }
          .popup-card.visible {
            opacity: 1;
            transform: translateY(0);
          }
        `}</style>
        
        <div className="section-header-centered">
          <span className="section-tag">Academics & Research</span>
          <h3 className="section-title">Academic Departments</h3>
          <p className="section-subtitle">
            13 specialized engineering, scientific, and humanities departments fostering world-class technical education.
          </p>
        </div>

        <div style={{ 
          display: "grid", 
          gridTemplateColumns: "repeat(4, 1fr)", 
          gap: "1.5rem" 
        }}>
          {depts.map((d: Department, idx: number) => {
            const isYellow = false;
            const borderLeftStyle = "4px solid var(--accent-royal) !important";
            const iconBg = "#fee2e2";
            const iconColor = "var(--accent-royal)";
            const badgeColor = "var(--accent-royal)";
            const badgeBg = "#fdf2f4";
            const badgeBorder = "#fecdd3";
            const titleColor = "var(--accent-royal)";
            const exploreColor = "var(--accent-royal)";
            const cardClass = "department-card dept-card-red";

            return (
              <div
                key={d.id}
                className={`${cardClass} popup-card ${isVisible ? "visible" : ""}`}
                style={{
                  borderLeft: borderLeftStyle,
                  transitionDelay: `${idx * 0.05}s`
                }}
              >
                <div className="dept-header">
                  <div
                    className="dept-icon-box"
                    style={{
                      background: iconBg,
                      color: iconColor
                    }}
                  >
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <polyline points="16 18 22 12 16 6"></polyline>
                      <polyline points="8 6 2 12 8 18"></polyline>
                    </svg>
                  </div>
                  <span
                    className="dept-code-badge"
                    style={{
                      color: badgeColor,
                      background: badgeBg,
                      borderColor: badgeBorder
                    }}
                  >
                    {d.code}
                  </span>
                </div>
                <h4
                  className="dept-title"
                  style={{ color: titleColor }}
                >
                  {d.name}
                </h4>
                <p className="dept-overview">{d.overview}</p>
                <div className="dept-meta-pills">
                  <span><strong>{d.facultyCount}</strong> Faculty</span> • 
                  <span><strong>{d.labsCount}</strong> Labs</span> • 
                  <span><strong>{d.studentCount}</strong> Students</span>
                </div>
                <div className="dept-action-row">
                  <span style={{ fontSize: "0.75rem", color: "#64748b" }}>HOD: {d.hod.split(",")[0]}</span>
                  <Link
                    href={`/departments/${d.id}`}
                    className="btn-dept-explore"
                    style={{ color: exploreColor }}
                  >
                    Explore <ArrowRight size={16} style={{ display: "inline-block", marginLeft: "4px", verticalAlign: "middle" }} />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
        <div style={{ display: "flex", justifyContent: "flex-end", marginTop: "3rem" }}>
          <Link href="/departments" className="view-all-deps-btn">
            View All Departments
            <svg className="view-all-arrow" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ transition: "transform 0.2s ease-in-out" }}>
              <line x1="5" y1="12" x2="19" y2="12"></line>
              <polyline points="12 5 19 12 12 19"></polyline>
            </svg>
          </Link>
        </div>
      </div>
    </section>
  );
}
