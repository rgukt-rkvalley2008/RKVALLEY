"use client";

import React from "react";

export default function RegistrarPage() {
  return (
    <div
      className="container"
      style={{ padding: "4rem 1rem", width: "100%", margin: "0 auto", minHeight: "80vh" }}
    >
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "2rem", flexWrap: "wrap", gap: "1rem" }}>
        <h1 style={{ color: "var(--primary-dark)", fontSize: "2.2rem", fontWeight: 800, margin: 0 }}>
          Registrar
        </h1>
      </div>

      {/* Section 1: About Card */}
      <div style={{ background: "#ffffff", padding: "2.5rem 3rem", borderRadius: "12px", boxShadow: "0 4px 15px rgba(0,0,0,0.05)", border: "1px solid #e2e8f0", lineHeight: 1.75, color: "#334155", fontSize: "1.05rem", marginBottom: "2rem" }}>
        <h2 style={{ color: "var(--primary-maroon)", fontSize: "1.45rem", marginTop: 0, marginBottom: "1rem", fontWeight: 700 }}>
          About the Registrar
        </h2>
        <p style={{ fontSize: "1.05rem", color: "#334155", lineHeight: 1.75, marginBottom: "0" }}>
          Prof. Amarendra Kumar Sandra is a distinguished academician, transportation engineering specialist, and senior administrator serving as the Registrar of Rajiv Gandhi University of Knowledge Technologies, Andhra Pradesh (RGUKT-AP). Bringing over two decades of extensive leadership across university administration, doctoral teaching, and large-scale infrastructure consultancy, Prof. Sandra directs central administrative operations, statutory council secretariats, regulatory compliance, and inter-campus coordination across Nuzvid, RK Valley, Srikakulam, and Ongole constituent institutes.
        </p>
      </div>

      {/* Section 2: Registrar Profile & Contact Cards */}
      <div style={{ display: "flex", flexWrap: "wrap", gap: "2rem", alignItems: "flex-start" }}>
        {/* Photo Card */}
        <div
          style={{
            display: "inline-flex",
            flexDirection: "column",
            width: "260px",
            maxWidth: "100%",
            background: "#ffffff",
            borderRadius: "16px",
            overflow: "hidden",
            border: "1px solid #e2e8f0",
            boxShadow: "0 10px 30px -8px rgba(15, 23, 42, 0.12)",
            flexShrink: 0,
          }}
        >
          <div style={{ width: "100%", aspectRatio: "4 / 4.6", background: "#f1f5f9", overflow: "hidden" }}>
            <img
              src="/images/leadership/registrar-amarendra-kumar-sandra.jpg"
              alt="Prof. Amarendra Kumar Sandra"
              style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "top center" }}
            />
          </div>
          <div style={{ padding: "1rem 1.1rem 1.15rem", textAlign: "center", borderTop: "3px solid var(--primary-maroon)", background: "#ffffff" }}>
            <p style={{ margin: 0, fontWeight: 700, color: "#0f172a", fontSize: "0.98rem", lineHeight: 1.4 }}>
              Prof. Amarendra Kumar Sandra
            </p>
          </div>
        </div>

        {/* Details & Contact Card */}
        <div
          style={{
            flex: 1,
            minWidth: "280px",
            background: "#ffffff",
            padding: "2.25rem 2.5rem",
            borderRadius: "12px",
            border: "1px solid #e2e8f0",
            boxShadow: "0 4px 15px rgba(0,0,0,0.05)",
            lineHeight: 1.65,
            color: "#334155",
          }}
        >
          <h2 style={{ color: "var(--primary-dark)", fontSize: "1.6rem", fontWeight: 800, margin: "0 0 0.35rem 0" }}>
            Prof. Amarendra Kumar Sandra
          </h2>
          <p style={{ color: "var(--primary-maroon)", fontSize: "1.02rem", fontWeight: 700, margin: "0 0 0.35rem 0" }}>
            Registrar (FAC), RGUKT-AP
          </p>
          <p style={{ color: "#64748b", fontSize: "0.98rem", margin: 0, lineHeight: 1.55 }}>
            Professor, Department of Civil Engineering (Transportation Engineering Specialization)
          </p>

          <hr style={{ border: "none", borderTop: "1px solid #e2e8f0", margin: "1.5rem 0" }} />

          <h3 style={{ color: "var(--primary-dark)", fontSize: "1.2rem", fontWeight: 700, margin: "0 0 1rem 0" }}>
            Contact Details
          </h3>
          <div style={{ display: "flex", flexDirection: "column", gap: "0.65rem", fontSize: "0.98rem", color: "#334155" }}>
            <div>
              <strong style={{ color: "#0f172a" }}>Email:</strong>{" "}
              <a href="mailto:registrar@rgukt.in" style={{ color: "var(--primary-maroon)", textDecoration: "none", fontWeight: 600 }}>
                registrar@rgukt.in
              </a>
            </div>
            <div>
              <strong style={{ color: "#0f172a" }}>Phone:</strong>{" "}
              <a href="tel:+918632344702" style={{ color: "var(--primary-maroon)", textDecoration: "none", fontWeight: 600 }}>
                +91-863-2344702
              </a>
              {" / "}
              <a href="tel:+918656235147" style={{ color: "var(--primary-maroon)", textDecoration: "none", fontWeight: 600 }}>
                +91-8656-235147
              </a>
            </div>
            <div>
              <strong style={{ color: "#0f172a" }}>Office:</strong>{" "}
              I3 Block, RGUKT-AP Central Administrative Office, Andhra Pradesh
            </div>
          </div>
        </div>
      </div>

      {/* Section 3: Academic Qualifications Card */}
      <div
        style={{
          background: "#ffffff",
          padding: "2.5rem 3rem",
          borderRadius: "12px",
          boxShadow: "0 4px 15px rgba(0,0,0,0.05)",
          border: "1px solid #e2e8f0",
          lineHeight: 1.75,
          color: "#334155",
          fontSize: "1.02rem",
          marginTop: "2rem",
        }}
      >
        <h2
          style={{
            color: "var(--primary-maroon)",
            fontSize: "1.45rem",
            marginTop: 0,
            marginBottom: "1.25rem",
            fontWeight: 700,
            display: "flex",
            alignItems: "center",
            gap: "0.75rem",
          }}
        >
          <span
            style={{
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              width: "36px",
              height: "36px",
              borderRadius: "10px",
              background: "#f8ecee",
              color: "var(--primary-maroon)",
              flexShrink: 0,
            }}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
              <circle cx="9" cy="7" r="4" />
              <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
              <path d="M16 3.13a4 4 0 0 1 0 7.75" />
            </svg>
          </span>
          Academic Qualifications
        </h2>
        <ul style={{ margin: 0, paddingLeft: "1.35rem", display: "flex", flexDirection: "column", gap: "0.7rem", color: "#334155" }}>
          <li>
            Doctor of Philosophy (Ph.D.) in Transportation Engineering (2008) &mdash; Birla Institute of Technology and Science (BITS), Pilani, Rajasthan.
          </li>
          <li>
            Master of Technology (M.Tech.) in Transportation Engineering (2003) &mdash; Indian Institute of Technology (IIT), Kharagpur in collaboration with TU-Darmstadt, Germany.
          </li>
          <li>
            Bachelor of Technology (B.Tech.) in Civil Engineering (2001) &mdash; National Institute of Technology (NIT), Warangal.
          </li>
          <li>
            Prestigious Academic Honors: Recipient of the Dr. Shanker Dayal Sharma Gold Medal for Best All-Rounder and the Institute Silver Medal for Department Topper at IIT Kharagpur.
          </li>
        </ul>
      </div>

      {/* Section 4: Professional Experience Card */}
      <div
        style={{
          background: "#ffffff",
          padding: "2.5rem 3rem",
          borderRadius: "12px",
          boxShadow: "0 4px 15px rgba(0,0,0,0.05)",
          border: "1px solid #e2e8f0",
          lineHeight: 1.75,
          color: "#334155",
          fontSize: "1.02rem",
          marginTop: "2rem",
        }}
      >
        <h2
          style={{
            color: "var(--primary-maroon)",
            fontSize: "1.45rem",
            marginTop: 0,
            marginBottom: "1.25rem",
            fontWeight: 700,
            display: "flex",
            alignItems: "center",
            gap: "0.75rem",
          }}
        >
          <span
            style={{
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              width: "36px",
              height: "36px",
              borderRadius: "10px",
              background: "#f8ecee",
              color: "var(--primary-maroon)",
              flexShrink: 0,
            }}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
              <circle cx="9" cy="7" r="4" />
              <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
              <path d="M16 3.13a4 4 0 0 1 0 7.75" />
            </svg>
          </span>
          Professional Experience
        </h2>
        <ul style={{ margin: 0, paddingLeft: "1.35rem", display: "flex", flexDirection: "column", gap: "0.7rem", color: "#334155" }}>
          <li>
            Professor, Department of Civil Engineering, RGUKT Andhra Pradesh.
          </li>
          <li>
            Convenor, RGUKT Centralized State Admissions (spearheading merit-based admissions for rural engineering talents).
          </li>
          <li>
            Administrative Officer, RGUKT RK Valley Campus.
          </li>
          <li>
            Over 20+ years of high-impact career spanning academic governance, institutional accreditation, and industry leadership with GMR Infrastructure, L&amp;T-Ramboll, and HBS Infra Engineering.
          </li>
        </ul>
      </div>

      {/* Section 5: Statutory Responsibilities Card */}
      <div
        style={{
          background: "#ffffff",
          padding: "2.5rem 3rem",
          borderRadius: "12px",
          boxShadow: "0 4px 15px rgba(0,0,0,0.05)",
          border: "1px solid #e2e8f0",
          lineHeight: 1.75,
          color: "#334155",
          fontSize: "1.02rem",
          marginTop: "2rem",
        }}
      >
        <h2
          style={{
            color: "var(--primary-maroon)",
            fontSize: "1.45rem",
            marginTop: 0,
            marginBottom: "1.25rem",
            fontWeight: 700,
            display: "flex",
            alignItems: "center",
            gap: "0.75rem",
          }}
        >
          <span
            style={{
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              width: "36px",
              height: "36px",
              borderRadius: "10px",
              background: "#f8ecee",
              color: "var(--primary-maroon)",
              flexShrink: 0,
            }}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
              <circle cx="9" cy="7" r="4" />
              <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
              <path d="M16 3.13a4 4 0 0 1 0 7.75" />
            </svg>
          </span>
          Statutory Responsibilities
        </h2>
        <ul style={{ margin: 0, paddingLeft: "1.35rem", display: "flex", flexDirection: "column", gap: "0.7rem", color: "#334155" }}>
          <li>
            Custodian of University Records: Holds official custody of university records, common seal, statutes, ordinances, and registers under Section 16 of RGUKT Act 18 of 2008.
          </li>
          <li>
            Statutory Councils Secretariat: Manages the secretariat, official records, agenda drafting, and resolutions for the Governing Council and Academic Council.
          </li>
          <li>
            University Administration &amp; Establishment: Superintends central establishment, service matters, university notifications, circulars, and official proceedings.
          </li>
          <li>
            Regulatory &amp; Statutory Compliance: Ensures strict compliance with UGC, AICTE, and Andhra Pradesh State Government directives.
          </li>
          <li>
            Academic &amp; Student Coordination: Coordinates state admissions counseling, examination logistics, degree certification, and inter-campus synchronization.
          </li>
        </ul>
      </div>

      {/* Section 6: Research & Consultancy Card */}
      <div
        style={{
          background: "#ffffff",
          padding: "2.5rem 3rem",
          borderRadius: "12px",
          boxShadow: "0 4px 15px rgba(0,0,0,0.05)",
          border: "1px solid #e2e8f0",
          lineHeight: 1.75,
          color: "#334155",
          fontSize: "1.02rem",
          marginTop: "2rem",
        }}
      >
        <h2
          style={{
            color: "var(--primary-maroon)",
            fontSize: "1.45rem",
            marginTop: 0,
            marginBottom: "1.25rem",
            fontWeight: 700,
            display: "flex",
            alignItems: "center",
            gap: "0.75rem",
          }}
        >
          <span
            style={{
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              width: "36px",
              height: "36px",
              borderRadius: "10px",
              background: "#f8ecee",
              color: "var(--primary-maroon)",
              flexShrink: 0,
            }}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
              <circle cx="9" cy="7" r="4" />
              <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
              <path d="M16 3.13a4 4 0 0 1 0 7.75" />
            </svg>
          </span>
          Research &amp; Consultancy
        </h2>
        <ul style={{ margin: 0, paddingLeft: "1.35rem", display: "flex", flexDirection: "column", gap: "0.7rem", color: "#334155" }}>
          <li>
            Specialization: Pavement engineering, highway materials characterization, traffic engineering, airport pavement analysis, and sustainable urban transportation planning.
          </li>
          <li>
            50+ Major Consultancy Engagements: Successfully executed over 50 transportation, pavement design, and highway consultancy assignments for state and national infrastructure bodies.
          </li>
          <li>
            Scholarly Research: Authored numerous peer-reviewed research papers in high-impact international and national transportation engineering journals and conference proceedings.
          </li>
        </ul>
      </div>

      {/* Section 7: Recent Engagements Card */}
      <div
        style={{
          background: "#ffffff",
          padding: "2.5rem 3rem",
          borderRadius: "12px",
          boxShadow: "0 4px 15px rgba(0,0,0,0.05)",
          border: "1px solid #e2e8f0",
          lineHeight: 1.75,
          color: "#334155",
          fontSize: "1.02rem",
          marginTop: "2rem",
        }}
      >
        <h2
          style={{
            color: "var(--primary-maroon)",
            fontSize: "1.45rem",
            marginTop: 0,
            marginBottom: "1.25rem",
            fontWeight: 700,
            display: "flex",
            alignItems: "center",
            gap: "0.75rem",
          }}
        >
          <span
            style={{
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              width: "36px",
              height: "36px",
              borderRadius: "10px",
              background: "#f8ecee",
              color: "var(--primary-maroon)",
              flexShrink: 0,
            }}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
              <circle cx="9" cy="7" r="4" />
              <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
              <path d="M16 3.13a4 4 0 0 1 0 7.75" />
            </svg>
          </span>
          Recent Engagements
        </h2>
        <ul style={{ margin: 0, paddingLeft: "1.35rem", display: "flex", flexDirection: "column", gap: "0.7rem", color: "#334155" }}>
          <li>
            Felicitated and mentored GATE-2026 meritorious high-rankers across RGUKT constituent campuses.
          </li>
          <li>
            Chaired central admission committee meetings and reviewed standardized entrance counseling procedures.
          </li>
          <li>
            Coordinated statutory university convocations, honorary medal conferments, and annual administrative reviews.
          </li>
        </ul>
      </div>

      {/* Section 8: Documents Card */}
      <div
        style={{
          background: "#ffffff",
          padding: "2.5rem 3rem",
          borderRadius: "12px",
          boxShadow: "0 4px 15px rgba(0,0,0,0.05)",
          border: "1px solid #e2e8f0",
          lineHeight: 1.6,
          color: "#334155",
          marginTop: "2rem",
        }}
      >
        <h2
          style={{
            color: "var(--primary-dark)",
            fontSize: "1.45rem",
            marginTop: 0,
            marginBottom: "1.25rem",
            fontWeight: 800,
          }}
        >
          Documents
        </h2>
        <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
          {[
            {
              title: "Prof. Amarendra Kumar Sandra Profile & Administrative Dossier",
              meta: "Official Dossier • 970 KB",
              href: "/pdfdoc/registrar/amarendra-kumar-sandra-profile.pdf",
            },
            {
              title: "RGUKT Statutory Framework & Governance Statutes",
              meta: "Statutory Document • 218 KB",
              href: "/pdfdoc/registrar/rgukt-statutory-framework.pdf",
            },
            {
              title: "RGUKT Act 18 of 2008 (Official Legislative Act)",
              meta: "Official Act • 4.4 KB",
              href: "https://www.rgukt.in/docs/governance/rgukt-act-2008.pdf",
            },
          ].map((doc) => (
            <a
              key={doc.title}
              href={doc.href}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: "1rem",
                padding: "1.1rem 1.35rem",
                background: "#ffffff",
                borderRadius: "10px",
                border: "1px solid #e2e8f0",
                textDecoration: "none",
                transition: "box-shadow 0.2s ease, border-color 0.2s ease",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: "1.1rem", minWidth: 0 }}>
                <span
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                    width: "44px",
                    height: "44px",
                    borderRadius: "8px",
                    background: "var(--primary-maroon, #800517)",
                    color: "#ffffff",
                    fontWeight: 800,
                    fontSize: "0.78rem",
                    letterSpacing: "0.04em",
                    flexShrink: 0,
                  }}
                >
                  PDF
                </span>
                <div style={{ minWidth: 0 }}>
                  <div style={{ color: "var(--primary-dark, #0f172a)", fontWeight: 700, fontSize: "1rem", lineHeight: 1.35 }}>
                    {doc.title}
                  </div>
                  <div style={{ color: "#64748b", fontSize: "0.86rem", marginTop: "0.15rem" }}>
                    {doc.meta}
                  </div>
                </div>
              </div>
              <span
                aria-hidden="true"
                style={{
                  color: "var(--primary-maroon, #800517)",
                  display: "inline-flex",
                  alignItems: "center",
                  flexShrink: 0,
                }}
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 5v14" />
                  <path d="m19 12-7 7-7-7" />
                </svg>
              </span>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
