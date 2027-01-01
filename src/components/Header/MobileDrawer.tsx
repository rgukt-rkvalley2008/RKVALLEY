"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useApp } from "@/context/AppContext";
import LanguageDropdown from "./LanguageDropdown";

export default function MobileDrawer() {
  const { isMobileDrawerOpen, closeMobileDrawer, openGpaModal } = useApp();
  const [openAccordions, setOpenAccordions] = useState<{ [key: string]: boolean }>({});

  const toggleAccordion = (key: string) => {
    setOpenAccordions((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <div className={`mobile-drawer-overlay ${isMobileDrawerOpen ? "active" : ""}`} onClick={closeMobileDrawer}>
      <div className="mobile-drawer" onClick={(e) => e.stopPropagation()}>
        <div className="drawer-header">
          <div style={{ display: "flex", alignItems: "center", gap: "0.6rem" }}>
            <img
              src="/images/logo.png"
              alt="RGUKT Logo"
              style={{
                width: "32px",
                height: "32px",
                objectFit: "contain",
                background: "#ffffff",
                borderRadius: "50%",
                padding: "2px",
                border: "1.5px solid var(--accent-gold)"
              }}
            />
            <span className="drawer-title">RGUKT RK Valley</span>
          </div>
          <button onClick={closeMobileDrawer} className="drawer-close" aria-label="Close Navigation">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="18" y1="6" x2="6" y2="18"></line>
              <line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>
          </button>
        </div>
        <div className="drawer-body">
          <ul className="drawer-nav-list">
            <li className="drawer-item" style={{ padding: "0.5rem 1rem", borderBottom: "1px solid var(--border-light)", display: "flex", justifyContent: "space-between", alignItems: "center", gap: "0.75rem" }}>
              <span style={{ fontWeight: 600, color: "var(--primary-dark)" }}>Translate Site:</span>
              <LanguageDropdown variant="drawer" onSelectComplete={closeMobileDrawer} />
            </li>

            <li className="drawer-item">
              <button onClick={() => toggleAccordion("inst")} className="drawer-link" style={{ width: "100%" }}>
                <span>Institute</span>
                <span>{openAccordions["inst"] ? "−" : "+"}</span>
              </button>
              <ul className={`drawer-submenu ${openAccordions["inst"] ? "open" : ""}`}>
                <li><Link href="/about" className="drawer-sublink" onClick={closeMobileDrawer}>About RGUKT</Link></li>
                <li><Link href="/about" className="drawer-sublink" onClick={closeMobileDrawer}>Vision &amp; Mission</Link></li>
                <li><Link href="/administration" className="drawer-sublink" onClick={closeMobileDrawer}>Governing Leadership</Link></li>
              </ul>
            </li>

            <li className="drawer-item">
              <button onClick={() => toggleAccordion("admin")} className="drawer-link" style={{ width: "100%" }}>
                <span>Administration</span>
                <span>{openAccordions["admin"] ? "−" : "+"}</span>
              </button>
              <ul className={`drawer-submenu ${openAccordions["admin"] ? "open" : ""}`}>
                <li><Link href="/institute/governing-council" className="drawer-sublink" onClick={closeMobileDrawer}>Governing Council</Link></li>
                <li><Link href="/administration/academic-council" className="drawer-sublink" onClick={closeMobileDrawer}>Academic Council</Link></li>
                <li><Link href="/administration/chancellor" className="drawer-sublink" onClick={closeMobileDrawer}>Chancellor</Link></li>
                <li><Link href="/administration/vice-chancellor" className="drawer-sublink" onClick={closeMobileDrawer}>Vice Chancellor</Link></li>
                <li><Link href="/administration/registrar" className="drawer-sublink" onClick={closeMobileDrawer}>Registrar</Link></li>
                <li><Link href="/administration/directors" className="drawer-sublink" onClick={closeMobileDrawer}>Director(s)</Link></li>
                <li><Link href="/administration/cao" className="drawer-sublink" onClick={closeMobileDrawer}>Chief Administrative Officer</Link></li>
                <li><Link href="/administration/dean-academics" className="drawer-sublink" onClick={closeMobileDrawer}>Dean Academics</Link></li>
                <li><Link href="/administration/dean-iqac" className="drawer-sublink" onClick={closeMobileDrawer}>Dean IQAC</Link></li>
                <li><Link href="/administration/dean-evaluation" className="drawer-sublink" onClick={closeMobileDrawer}>Dean Evaluation</Link></li>
                <li><Link href="/administration/dean-eitp" className="drawer-sublink" onClick={closeMobileDrawer}>Dean EITP</Link></li>
                <li><Link href="/administration/director" className="drawer-sublink" onClick={closeMobileDrawer}>Campus Director</Link></li>
                <li><Link href="/administration/ao" className="drawer-sublink" onClick={closeMobileDrawer}>Administrative Officer</Link></li>
                <li><Link href="/administration/fo" className="drawer-sublink" onClick={closeMobileDrawer}>Finance Officer</Link></li>
                <li><Link href="/administration/establishment" className="drawer-sublink" onClick={closeMobileDrawer}>Establishment Section</Link></li>
                <li><Link href="/administration/dosw" className="drawer-sublink" onClick={closeMobileDrawer}>Dean of Students Welfare</Link></li>
                <li><Link href="/administration/coe" className="drawer-sublink" onClick={closeMobileDrawer}>Controller of Examinations</Link></li>
                <li><Link href="/administration/communication-directory" className="drawer-sublink" onClick={closeMobileDrawer}>Communication Directory</Link></li>
              </ul>
            </li>

            <li className="drawer-item">
              <button onClick={() => toggleAccordion("acad")} className="drawer-link" style={{ width: "100%" }}>
                <span>Academics</span>
                <span>{openAccordions["acad"] ? "−" : "+"}</span>
              </button>
              <ul className={`drawer-submenu ${openAccordions["acad"] ? "open" : ""}`}>
                <li><Link href="/academics" className="drawer-sublink" onClick={closeMobileDrawer}>6-Year Integrated B.Tech</Link></li>
                <li><Link href="/academics/academic-audit-reports" className="drawer-sublink" onClick={closeMobileDrawer}>Academic Audit Reports</Link></li>
                <li><Link href="/academics/faculty-ethics" className="drawer-sublink" onClick={closeMobileDrawer}>Faculty Ethics</Link></li>
                <li><Link href="/academics/academic-programmes" className="drawer-sublink" onClick={closeMobileDrawer}>Academic Programmes</Link></li>
                <li><Link href="/academics/academic-regulations" className="drawer-sublink" onClick={closeMobileDrawer}>Academic Regulations</Link></li>
                <li><Link href="/academics/academic-calendar" className="drawer-sublink" onClick={closeMobileDrawer}>Academic Calendar</Link></li>
                <li><Link href="/curriculum" className="drawer-sublink" onClick={closeMobileDrawer}>Curricula</Link></li>
                <li><Link href="/academics/departments" className="drawer-sublink" onClick={closeMobileDrawer}>Departments</Link></li>
                <li><Link href="/academics/examinations" className="drawer-sublink" onClick={closeMobileDrawer}>Examinations</Link></li>
                <li><Link href="/erp" className="drawer-sublink" onClick={closeMobileDrawer}>ERP</Link></li>
              </ul>
            </li>

            <li className="drawer-item">
              <button onClick={() => toggleAccordion("students")} className="drawer-link" style={{ width: "100%" }}>
                <span>Students</span>
                <span>{openAccordions["students"] ? "−" : "+"}</span>
              </button>
              <ul className={`drawer-submenu ${openAccordions["students"] ? "open" : ""}`}>
                <li><Link href="/students/education" className="drawer-sublink" onClick={closeMobileDrawer}>Education at RGUKT</Link></li>
                <li><Link href="/placements" className="drawer-sublink" onClick={closeMobileDrawer}>Career Development Cell</Link></li>
                <li><Link href="/students/clubs" className="drawer-sublink" onClick={closeMobileDrawer}>Clubs</Link></li>
                <li><Link href="/students#incubation" className="drawer-sublink" onClick={closeMobileDrawer}>Incubation Cell</Link></li>
                <li><Link href="/students#international-desk" className="drawer-sublink" onClick={closeMobileDrawer}>International Desk</Link></li>
                <li><Link href="/students/antiragging" className="drawer-sublink" onClick={closeMobileDrawer}>Anti Ragging</Link></li>
                <li><Link href="/grievance#womens-cell" className="drawer-sublink" onClick={closeMobileDrawer}>Women&apos;s Cell</Link></li>
                <li><Link href="/students#welfare-office" className="drawer-sublink" onClick={closeMobileDrawer}>Students' Welfare Office</Link></li>
                <li><Link href="/students#alumni-association" className="drawer-sublink" onClick={closeMobileDrawer}>Alumni Association</Link></li>
                <li><a href="http://alumni.rguktrkv.ac.in/" target="_blank" rel="noopener noreferrer" className="drawer-sublink" onClick={closeMobileDrawer}>Alumni Portal</a></li>
              </ul>
            </li>
            <li className="drawer-item">
              <Link href="/placements" className="drawer-link" onClick={closeMobileDrawer}>EITP &amp; CDPC</Link>
            </li>
            <li className="drawer-item">
              <button onClick={() => toggleAccordion("research")} className="drawer-link" style={{ width: "100%" }}>
                <span>Research</span>
                <span>{openAccordions["research"] ? "−" : "+"}</span>
              </button>
              <ul className={`drawer-submenu ${openAccordions["research"] ? "open" : ""}`}>
                <li><Link href="/research/vision" className="drawer-sublink" onClick={closeMobileDrawer}>Vision</Link></li>
                <li><Link href="/research/research-head" className="drawer-sublink" onClick={closeMobileDrawer}>Research Head</Link></li>
                <li><Link href="/research/ethics-for-research" className="drawer-sublink" onClick={closeMobileDrawer}>Ethics for Research</Link></li>
                <li><Link href="/research/thrust-areas" className="drawer-sublink" onClick={closeMobileDrawer}>Thrust Areas</Link></li>
                <li><Link href="/research/research-guidelines" className="drawer-sublink" onClick={closeMobileDrawer}>Research Guidelines</Link></li>
                <li><Link href="/research/collaboration-mous" className="drawer-sublink" onClick={closeMobileDrawer}>Collaboration MoU&apos;s</Link></li>
                <li><Link href="/research/patent" className="drawer-sublink" onClick={closeMobileDrawer}>Patent</Link></li>
                <li><Link href="/research/research-and-advisory-committee" className="drawer-sublink" onClick={closeMobileDrawer}>Research and Advisory Committee</Link></li>
                <li><Link href="/research/dr-ysr-memorial-lecture-series" className="drawer-sublink" onClick={closeMobileDrawer}>Dr.YSR Memorial Lecture Series</Link></li>
                <li><Link href="/research/1st-memorial-lecture" className="drawer-sublink" onClick={closeMobileDrawer}>1st Memorial Lecture</Link></li>
                <li><Link href="/research/2nd-memorial-lecture" className="drawer-sublink" onClick={closeMobileDrawer}>2nd Memorial Lecture</Link></li>
                <li><Link href="/research/3rd-memorial-lecture" className="drawer-sublink" onClick={closeMobileDrawer}>3rd Memorial Lecture</Link></li>
              </ul>
            </li>
            <li className="drawer-item">
              <Link href="/tenders" className="drawer-link" onClick={closeMobileDrawer}>Tenders</Link>
            </li>
            <li className="drawer-item">
              <Link href="/careers" className="drawer-link" onClick={closeMobileDrawer}>Career</Link>
            </li>
            <li className="drawer-item">
              <Link href="/contact" className="drawer-link" onClick={closeMobileDrawer}>Contact Us</Link>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
