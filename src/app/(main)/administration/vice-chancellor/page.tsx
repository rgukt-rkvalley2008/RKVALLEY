import React from "react";
import Breadcrumb from "@/components/Common/Breadcrumb";
import ExecutiveLeadershipSlider from "@/components/Leadership/ExecutiveLeadershipSlider";

export default function ViceChancellorPage() {
  return (
    <div className="page-view-container">
      <Breadcrumb title="Vice-Chancellor" category="Administration" />

      <div className="container">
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
            marginBottom: "3rem",
          }}
        >
          <ExecutiveLeadershipSlider />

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
              Vice-Chancellor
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
              Prof. Maddali Lakshmi Narayana Rao
            </h2>
            <p style={{ color: "var(--primary-maroon)", fontSize: "1rem", fontWeight: 600, margin: "0 0 0.25rem 0" }}>
              Vice-Chancellor, RGUKT-AP
            </p>
            <p style={{ color: "#64748b", fontSize: "0.92rem", margin: "0 0 1.25rem 0" }}>
              Professor (HAG), Department of Chemistry, Indian Institute of Technology Kanpur (IIT Kanpur)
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
              Prof. Maddali Lakshmi Narayana Rao is a distinguished chemist, educator, and Higher Administrative Grade (HAG) Professor from the Indian Institute of Technology Kanpur (IIT Kanpur) serving as the Vice-Chancellor of Rajiv Gandhi University of Knowledge Technologies, Andhra Pradesh (RGUKT-AP). With over two decades of distinguished academic, research, and administrative leadership, Prof. M.L.N. Rao spearheads university governance, outcome-based engineering education, and research innovation across the four constituent IIIT campuses.
            </p>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(210px, 1fr))",
                gap: "0.85rem",
              }}
            >
              <a
                href="mailto:vc@rgukt.in"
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
                  <div style={{ fontSize: "0.9rem", fontWeight: 600, color: "var(--primary-maroon)", overflow: "hidden", textOverflow: "ellipsis" }}>vc@rgukt.in</div>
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
                  <div style={{ fontSize: "0.9rem", fontWeight: 600, color: "#0f172a" }}>+91-863-2344701 / +91-8656-235147</div>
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

        {/* Academic Qualifications & International Research */}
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
            Academic Qualifications &amp; International Research
          </h2>
          <ul style={{ margin: 0, paddingLeft: "1.25rem", display: "flex", flexDirection: "column", gap: "0.75rem", color: "#334155", fontSize: "1.02rem", lineHeight: 1.7 }}>
            <li><strong style={{ color: "#0f172a" }}>Doctor of Philosophy (Ph.D.) in Chemistry (1996)</strong> — School of Chemistry, University of Hyderabad (Mentored by Prof. M. Periasamy).</li>
            <li><strong style={{ color: "#0f172a" }}>Postdoctoral Research Fellow (1994–1997)</strong> — Department of Chemistry, Wayne State University, Michigan, USA.</li>
            <li><strong style={{ color: "#0f172a" }}>Postdoctoral Research Associate (1997–1999)</strong> — School of Chemical Sciences, University of Illinois at Urbana-Champaign (UIUC), USA.</li>
          </ul>
        </div>

        {/* Professional Experience & IIT Kanpur Tenure */}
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
            Professional Experience &amp; IIT Kanpur Tenure
          </h2>
          <ul style={{ margin: 0, paddingLeft: "1.25rem", display: "flex", flexDirection: "column", gap: "0.75rem", color: "#334155", fontSize: "1.02rem", lineHeight: 1.7 }}>
            <li><strong style={{ color: "#0f172a" }}>Professor (Higher Administrative Grade - HAG),</strong> Department of Chemistry, IIT Kanpur (2018–Present / on deputation).</li>
            <li><strong style={{ color: "#0f172a" }}>Professor,</strong> Department of Chemistry, IIT Kanpur (2013–2018).</li>
            <li><strong style={{ color: "#0f172a" }}>Associate Professor,</strong> Department of Chemistry, IIT Kanpur (2009–2013).</li>
            <li><strong style={{ color: "#0f172a" }}>Assistant Professor,</strong> Department of Chemistry, IIT Kanpur (2003–2009).</li>
            <li>Over 20+ years of high-impact teaching, doctoral supervision, institutional mentoring, CSIR/DST advisory panels, and scientific research at IIT Kanpur.</li>
          </ul>
        </div>

        {/* Research Breakthroughs & Scholarly Contributions */}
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
            Research Breakthroughs &amp; Scholarly Contributions
          </h2>
          <ul style={{ margin: 0, paddingLeft: "1.25rem", display: "flex", flexDirection: "column", gap: "0.85rem", color: "#334155", fontSize: "1.02rem", lineHeight: 1.7 }}>
            <li><strong style={{ color: "#0f172a" }}>Pioneered &ldquo;Rao Cross-Coupling&rdquo;:</strong> Globally acclaimed for inventing atom-economic, sustainable cross-coupling reactions utilizing triarylbismuth reagents in palladium catalysis.</li>
            <li><strong style={{ color: "#0f172a" }}>Scholarly Publications:</strong> Authored over 110+ peer-reviewed research papers in high-impact international journals including <em>Organic Letters</em>, <em>The Journal of Organic Chemistry</em> (ACS), <em>Chemical Communications</em> (RSC), and <em>European Journal of Organic Chemistry</em>.</li>
            <li><strong style={{ color: "#0f172a" }}>Doctoral Mentorship:</strong> Guided 15+ Ph.D. scholars and numerous Master&apos;s research dissertations in synthetic organic and organometallic chemistry.</li>
            <li><strong style={{ color: "#0f172a" }}>Honours &amp; Medals:</strong> Recipient of the CRSI Bronze Medal (Chemical Research Society of India), Distinguished Alumni Award (University of Hyderabad), and visiting research appointments.</li>
          </ul>
        </div>

        {/* Vision, Role & Responsibilities at RGUKT-AP */}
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
            Vision, Role &amp; Responsibilities at RGUKT-AP
          </h2>
          <ul style={{ margin: 0, paddingLeft: "1.25rem", display: "flex", flexDirection: "column", gap: "0.85rem", color: "#334155", fontSize: "1.02rem", lineHeight: 1.7 }}>
            <li><strong style={{ color: "#0f172a" }}>Principal Academic &amp; Executive Officer:</strong> Exercises overall supervision over university governance, academic delivery, examination integrity, and student welfare across Nuzvid, RK Valley, Srikakulam, and Ongole campuses.</li>
            <li><strong style={{ color: "#0f172a" }}>Member-Convener, Governing Council:</strong> Drives statutory execution, fiscal budget passage, and state government policy coordination.</li>
            <li><strong style={{ color: "#0f172a" }}>Synchronized Academic Excellence:</strong> Championing modernized B.Tech curricula (R24/R25), Outcome-Based Education (OBE), and experiential &ldquo;Learning by Doing&rdquo; pedagogy.</li>
            <li><strong style={{ color: "#0f172a" }}>Research &amp; Incubation Ecosystem:</strong> Spearheading the establishment of state-of-the-art Quantum Computing Labs, AI innovation hubs, and corporate placement partnerships.</li>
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
              { title: "Prof. (Dr.) M. L. N. Rao Academic Dossier & Research Profile", meta: "Official Dossier · 4.7 KB", href: "https://www.rgukt.in/docs/governance/vc-profile-mln-rao.pdf" },
              { title: "B.Tech Academic Regulations & Ordinances (R24/R25)", meta: "2024–2025 · 7.3 KB", href: "https://www.rgukt.in/docs/academics/btech-regulations-2024.pdf" },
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
