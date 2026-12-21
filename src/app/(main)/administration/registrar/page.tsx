import React from "react";
import Breadcrumb from "@/components/Common/Breadcrumb";

export default function RegistrarPage() {
  return (
    <div className="page-view-container">
      <Breadcrumb title="Registrar" category="Administration" />

      <div className="container">
        {/* Hero Profile Card */}
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "2rem",
            alignItems: "flex-start",
            padding: "2rem",
            background: "#ffffff",
            borderRadius: "16px",
            border: "1px solid #e2e8f0",
            boxShadow: "0 10px 30px -8px rgba(15, 23, 42, 0.08)",
            marginBottom: "2rem",
          }}
        >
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
              flexShrink: 0,
            }}
          >
            <div style={{ width: "100%", aspectRatio: "4 / 4.6", background: "#f1f5f9", overflow: "hidden" }}>
              <img
                src="/images/leadership/amarendra-kumar-sandra.jpg"
                alt="Prof. Amarendra Kumar Sandra"
                style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center 75%" }}
              />
            </div>
            <div
              style={{
                padding: "1rem 1.1rem 1.15rem",
                textAlign: "center",
                borderTop: "3px solid var(--primary-maroon)",
                background: "#ffffff",
              }}
            >
              <p style={{ margin: 0, fontWeight: 700, color: "#0f172a", fontSize: "0.98rem", lineHeight: 1.4 }}>
                Prof. Amarendra Kumar Sandra
              </p>
            </div>
          </div>

          <div style={{ flex: 1, minWidth: "280px" }}>
            <span
              style={{
                display: "inline-block",
                padding: "0.3rem 0.75rem",
                borderRadius: "9999px",
                background: "#f8ecee",
                color: "var(--primary-maroon)",
                fontSize: "0.75rem",
                fontWeight: 700,
                letterSpacing: "0.06em",
                textTransform: "uppercase",
                marginBottom: "0.75rem",
              }}
            >
              Registrar
            </span>
            <h2
              style={{
                color: "#0f172a",
                fontSize: "1.75rem",
                fontWeight: 800,
                margin: "0 0 0.35rem 0",
                lineHeight: 1.25,
              }}
            >
              Prof. Amarendra Kumar Sandra
            </h2>
            <p style={{ color: "var(--primary-maroon)", fontSize: "1rem", fontWeight: 600, margin: "0 0 0.25rem 0" }}>
              Registrar (FAC), RGUKT-AP
            </p>
            <p style={{ color: "#64748b", fontSize: "0.92rem", margin: "0 0 1.25rem 0" }}>
              Professor, Department of Civil Engineering (Transportation Engineering Specialization)
            </p>
            <p
              style={{
                color: "#334155",
                fontSize: "1.02rem",
                lineHeight: 1.8,
                margin: "0 0 1.5rem 0",
                paddingTop: "1.25rem",
                borderTop: "1px solid #f1f5f9",
              }}
            >
              Prof. Amarendra Kumar Sandra is a distinguished academician, transportation engineering specialist, and senior administrator serving as the Registrar of Rajiv Gandhi University of Knowledge Technologies, Andhra Pradesh (RGUKT-AP). Bringing over two decades of extensive leadership across university administration, doctoral teaching, and large-scale infrastructure consultancy, Prof. Sandra directs central administrative operations, statutory council secretariats, regulatory compliance, and inter-campus coordination across Nuzvid, RK Valley, Srikakulam, and Ongole constituent institutes.
            </p>

            {/* Contact Details */}
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(210px, 1fr))",
                gap: "0.85rem",
              }}
            >
              <a
                href="mailto:registrar@rgukt.in"
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "0.75rem",
                  padding: "0.85rem 1rem",
                  background: "#f8fafc",
                  borderRadius: "12px",
                  border: "1px solid #e2e8f0",
                  textDecoration: "none",
                }}
              >
                <span style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", width: "34px", height: "34px", borderRadius: "8px", background: "#f8ecee", color: "var(--primary-maroon)", flexShrink: 0 }}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" /><polyline points="22,6 12,13 2,6" /></svg>
                </span>
                <div style={{ minWidth: 0 }}>
                  <div style={{ fontSize: "0.72rem", fontWeight: 700, color: "#64748b", textTransform: "uppercase", letterSpacing: "0.04em" }}>Email</div>
                  <div style={{ fontSize: "0.9rem", fontWeight: 600, color: "var(--primary-maroon)", overflow: "hidden", textOverflow: "ellipsis" }}>registrar@rgukt.in</div>
                </div>
              </a>

              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "0.75rem",
                  padding: "0.85rem 1rem",
                  background: "#f8fafc",
                  borderRadius: "12px",
                  border: "1px solid #e2e8f0",
                }}
              >
                <span style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", width: "34px", height: "34px", borderRadius: "8px", background: "#f8ecee", color: "var(--primary-maroon)", flexShrink: 0 }}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" /></svg>
                </span>
                <div>
                  <div style={{ fontSize: "0.72rem", fontWeight: 700, color: "#64748b", textTransform: "uppercase", letterSpacing: "0.04em" }}>Phone</div>
                  <div style={{ fontSize: "0.9rem", fontWeight: 600, color: "#0f172a" }}>+91-863-2344702 / +91-8656-235147</div>
                </div>
              </div>

              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "0.75rem",
                  padding: "0.85rem 1rem",
                  background: "#f8fafc",
                  borderRadius: "12px",
                  border: "1px solid #e2e8f0",
                }}
              >
                <span style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", width: "34px", height: "34px", borderRadius: "8px", background: "#f8ecee", color: "var(--primary-maroon)", flexShrink: 0 }}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" /><circle cx="12" cy="10" r="3" /></svg>
                </span>
                <div>
                  <div style={{ fontSize: "0.72rem", fontWeight: 700, color: "#64748b", textTransform: "uppercase", letterSpacing: "0.04em" }}>Office</div>
                  <div style={{ fontSize: "0.9rem", fontWeight: 600, color: "#0f172a" }}>I3 Block, RGUKT-AP Central Administrative Office, AP</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Academic Qualifications */}
        <div
          style={{
            padding: "2rem",
            background: "#ffffff",
            borderRadius: "16px",
            border: "1px solid #e2e8f0",
            boxShadow: "0 10px 30px -8px rgba(15, 23, 42, 0.08)",
            marginBottom: "2rem",
          }}
        >
          <h2 style={{ color: "var(--primary-maroon)", fontSize: "1.45rem", fontWeight: 700, marginBottom: "1.25rem" }}>
            Academic Qualifications
          </h2>
          <ul style={{ margin: 0, paddingLeft: "1.25rem", display: "flex", flexDirection: "column", gap: "0.75rem", color: "#334155", fontSize: "1.02rem", lineHeight: 1.7 }}>
            <li><strong style={{ color: "#0f172a" }}>Doctor of Philosophy (Ph.D.) in Transportation Engineering (2008)</strong> — Birla Institute of Technology and Science (BITS), Pilani, Rajasthan.</li>
            <li><strong style={{ color: "#0f172a" }}>Master of Technology (M.Tech.) in Transportation Engineering (2003)</strong> — Indian Institute of Technology (IIT), Kharagpur in collaboration with TU-Darmstadt, Germany.</li>
            <li><strong style={{ color: "#0f172a" }}>Bachelor of Technology (B.Tech.) in Civil Engineering (2001)</strong> — National Institute of Technology (NIT), Warangal.</li>
            <li><strong style={{ color: "#0f172a" }}>Prestigious Academic Honors:</strong> Recipient of the Dr. Shanker Dayal Sharma Gold Medal for Best All-Rounder and the Institute Silver Medal for Department Topper at IIT Kharagpur.</li>
          </ul>
        </div>

        {/* Professional Experience */}
        <div
          style={{
            padding: "2rem",
            background: "#ffffff",
            borderRadius: "16px",
            border: "1px solid #e2e8f0",
            boxShadow: "0 10px 30px -8px rgba(15, 23, 42, 0.08)",
            marginBottom: "2rem",
          }}
        >
          <h2 style={{ color: "var(--primary-maroon)", fontSize: "1.45rem", fontWeight: 700, marginBottom: "1.25rem" }}>
            Professional Experience
          </h2>
          <ul style={{ margin: 0, paddingLeft: "1.25rem", display: "flex", flexDirection: "column", gap: "0.75rem", color: "#334155", fontSize: "1.02rem", lineHeight: 1.7 }}>
            <li>Professor, Department of Civil Engineering, RGUKT Andhra Pradesh.</li>
            <li>Convenor, RGUKT Centralized State Admissions (spearheading merit-based admissions for rural engineering talents).</li>
            <li>Administrative Officer, RGUKT RK Valley Campus.</li>
            <li>Over 20+ years of high-impact career spanning academic governance, institutional accreditation, and industry leadership with GMR Infrastructure, L&amp;T-Ramboll, and HBS Infra Engineering.</li>
          </ul>
        </div>

        {/* Statutory Responsibilities */}
        <div
          style={{
            padding: "2rem",
            background: "#ffffff",
            borderRadius: "16px",
            border: "1px solid #e2e8f0",
            boxShadow: "0 10px 30px -8px rgba(15, 23, 42, 0.08)",
            marginBottom: "2rem",
          }}
        >
          <h2 style={{ color: "var(--primary-maroon)", fontSize: "1.45rem", fontWeight: 700, marginBottom: "1.25rem" }}>
            Statutory Responsibilities
          </h2>
          <ul style={{ margin: 0, paddingLeft: "1.25rem", display: "flex", flexDirection: "column", gap: "0.85rem", color: "#334155", fontSize: "1.02rem", lineHeight: 1.7 }}>
            <li><strong style={{ color: "#0f172a" }}>Custodian of University Records:</strong> Holds official custody of university records, common seal, statutes, ordinances, and registers under Section 16 of RGUKT Act 18 of 2008.</li>
            <li><strong style={{ color: "#0f172a" }}>Statutory Councils Secretariat:</strong> Manages the secretariat, official records, agenda drafting, and resolutions for the Governing Council and Academic Council.</li>
            <li><strong style={{ color: "#0f172a" }}>University Administration &amp; Establishment:</strong> Superintends central establishment, service matters, university notifications, circulars, and official proceedings.</li>
            <li><strong style={{ color: "#0f172a" }}>Regulatory &amp; Statutory Compliance:</strong> Ensures strict compliance with UGC, AICTE, and Andhra Pradesh State Government directives.</li>
            <li><strong style={{ color: "#0f172a" }}>Academic &amp; Student Coordination:</strong> Coordinates state admissions counseling, examination logistics, degree certification, and inter-campus synchronization.</li>
          </ul>
        </div>

        {/* Research & Consultancy */}
        <div
          style={{
            padding: "2rem",
            background: "#ffffff",
            borderRadius: "16px",
            border: "1px solid #e2e8f0",
            boxShadow: "0 10px 30px -8px rgba(15, 23, 42, 0.08)",
            marginBottom: "2rem",
          }}
        >
          <h2 style={{ color: "var(--primary-maroon)", fontSize: "1.45rem", fontWeight: 700, marginBottom: "1.25rem" }}>
            Research &amp; Consultancy
          </h2>
          <ul style={{ margin: 0, paddingLeft: "1.25rem", display: "flex", flexDirection: "column", gap: "0.85rem", color: "#334155", fontSize: "1.02rem", lineHeight: 1.7 }}>
            <li><strong style={{ color: "#0f172a" }}>Specialization:</strong> Pavement engineering, highway materials characterization, traffic engineering, airport pavement analysis, and sustainable urban transportation planning.</li>
            <li><strong style={{ color: "#0f172a" }}>50+ Major Consultancy Engagements:</strong> Successfully executed over 50 transportation, pavement design, and highway consultancy assignments for state and national infrastructure bodies.</li>
            <li><strong style={{ color: "#0f172a" }}>Scholarly Research:</strong> Authored numerous peer-reviewed research papers in high-impact international and national transportation engineering journals and conference proceedings.</li>
          </ul>
        </div>

        {/* Recent Engagements */}
        <div
          style={{
            padding: "2rem",
            background: "#ffffff",
            borderRadius: "16px",
            border: "1px solid #e2e8f0",
            boxShadow: "0 10px 30px -8px rgba(15, 23, 42, 0.08)",
            marginBottom: "2rem",
          }}
        >
          <h2 style={{ color: "var(--primary-maroon)", fontSize: "1.45rem", fontWeight: 700, marginBottom: "1.25rem" }}>
            Recent Engagements
          </h2>
          <ul style={{ margin: 0, paddingLeft: "1.25rem", display: "flex", flexDirection: "column", gap: "0.75rem", color: "#334155", fontSize: "1.02rem", lineHeight: 1.7 }}>
            <li>Felicitated and mentored GATE-2026 meritorious high-rankers across RGUKT constituent campuses.</li>
            <li>Chaired central admission committee meetings and reviewed standardized entrance counseling procedures.</li>
            <li>Coordinated statutory university convocations, honorary medal conferments, and annual administrative reviews.</li>
          </ul>
        </div>

        {/* Documents */}
        <div style={{ marginBottom: "3rem" }}>
          <h2 style={{ color: "var(--primary-maroon)", fontSize: "1.45rem", marginBottom: "1.25rem", fontWeight: 700, display: "flex", alignItems: "center", gap: "0.75rem" }}>
            <span style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", width: "36px", height: "36px", borderRadius: "10px", background: "#f8ecee", color: "var(--primary-maroon)" }}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><polyline points="14 2 14 8 20 8" /><line x1="16" y1="13" x2="8" y2="13" /><line x1="16" y1="17" x2="8" y2="17" /></svg>
            </span>
            Documents
          </h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "1.25rem" }}>
            {[
              { title: "Prof. Amarendra Kumar Sandra Profile & Administrative Dossier", meta: "Official Dossier · 4.5 KB", href: "https://www.rgukt.in/docs/governance/registrar-profile-amarendra-kumar.pdf" },
              { title: "RGUKT Statutory Framework & Governance Statutes", meta: "Statutory Document · 3.6 KB", href: "https://www.rgukt.in/docs/governance/statutory-framework.pdf" },
              { title: "RGUKT Act 18 of 2008 (Official Legislative Act)", meta: "Official Act · 4.4 KB", href: "https://www.rgukt.in/docs/governance/rgukt-act-2008.pdf" },
            ].map((doc) => (
              <a
                key={doc.title}
                href={doc.href}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  gap: "1.1rem",
                  padding: "1.25rem",
                  background: "#ffffff",
                  borderRadius: "14px",
                  border: "1px solid #e2e8f0",
                  borderTop: "3px solid var(--primary-maroon)",
                  boxShadow: "0 8px 24px -8px rgba(15, 23, 42, 0.08)",
                  textDecoration: "none",
                }}
              >
                <div style={{ display: "flex", alignItems: "flex-start", gap: "0.9rem" }}>
                  <span
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      justifyContent: "center",
                      width: "42px",
                      height: "42px",
                      borderRadius: "10px",
                      background: "#f8ecee",
                      color: "var(--primary-maroon)",
                      fontWeight: 800,
                      fontSize: "0.75rem",
                      letterSpacing: "0.05em",
                      flexShrink: 0,
                    }}
                  >
                    PDF
                  </span>
                  <div style={{ color: "#0f172a", fontWeight: 700, fontSize: "0.98rem", lineHeight: 1.4 }}>
                    {doc.title}
                  </div>
                </div>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", paddingTop: "0.75rem", borderTop: "1px solid #f1f5f9" }}>
                  <span style={{ color: "#64748b", fontSize: "0.82rem", fontWeight: 600 }}>
                    {doc.meta}
                  </span>
                  <span style={{ display: "inline-flex", alignItems: "center", gap: "0.4rem", color: "var(--primary-maroon)", fontSize: "0.85rem", fontWeight: 700 }}>
                    Open PDF
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                      <polyline points="15 3 21 3 21 9" />
                      <line x1="10" y1="14" x2="21" y2="3" />
                    </svg>
                  </span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
