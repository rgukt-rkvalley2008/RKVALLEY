import React from "react";
import Breadcrumb from "@/components/Common/Breadcrumb";
import ExecutiveLeadershipSlider from "@/components/Leadership/ExecutiveLeadershipSlider";

export default function ChancellorPage() {
  return (
    <div className="page-view-container">
      <Breadcrumb title="Hon'ble Chancellor" category="Administration" />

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
              Hon&apos;ble Chancellor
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
              Chancellor (FAC) &amp; Vice-Chancellor, RGUKT-AP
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
              Prof. Maddali Lakshmi Narayana Rao serves as the Hon&apos;ble Chancellor (FAC) and Vice-Chancellor of Rajiv Gandhi University of Knowledge Technologies, Andhra Pradesh (RGUKT-AP). A distinguished chemist, educator, and Higher Administrative Grade (HAG) Professor from IIT Kanpur, Prof. M.L.N. Rao leads apex University governance, Academic excellence and Research innovation across all four constituent IIIT campuses.
            </p>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(210px, 1fr))",
                gap: "0.85rem",
              }}
            >
              <a
                href="mailto:chancellor@rgukt.in"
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
                  <div style={{ fontSize: "0.9rem", fontWeight: 600, color: "var(--primary-maroon)", overflow: "hidden", textOverflow: "ellipsis" }}>chancellor@rgukt.in</div>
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
                  <div style={{ fontSize: "0.9rem", fontWeight: 600, color: "#0f172a" }}>+91-863-2344700</div>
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
                  <div style={{ fontSize: "0.9rem", fontWeight: 600, color: "#0f172a" }}>I3 Block, RGUKT-AP, Nuzvid</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Profile & Background */}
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
            Profile &amp; Background
          </h2>
          <ul style={{ margin: 0, paddingLeft: "1.25rem", display: "flex", flexDirection: "column", gap: "0.85rem", color: "#334155", fontSize: "1.02rem", lineHeight: 1.7 }}>
            <li>
              <strong style={{ color: "#0f172a" }}>Apex Executive &amp; Statutory Leadership:</strong> Guides administrative, statutory, and academic policy across all four RGUKT campuses (Nuzvid, RK Valley, Ongole, and Srikakulam).
            </li>
            <li>
              <strong style={{ color: "#0f172a" }}>Eminent Academician &amp; Scientist:</strong> Higher Administrative Grade (HAG) Professor in the Department of Chemistry at IIT Kanpur, globally recognized for pioneering the &ldquo;Rao Cross-Coupling&rdquo; in organometallic chemistry.
            </li>
            <li>
              <strong style={{ color: "#0f172a" }}>Integrated Strategic Governance:</strong> Directs the University Governing Council and Academic Council, spearheading Outcome-Based Education (OBE), advanced research incubation, and corporate placement partnerships.
            </li>
          </ul>
        </div>

        {/* Message from the Chancellor */}
        <div
          style={{
            padding: "2rem",
            background: "#ffffff",
            borderRadius: "16px",
            border: "1px solid #e2e8f0",
            borderTop: "4px solid var(--primary-maroon)",
            boxShadow: "0 10px 30px -8px rgba(15, 23, 42, 0.08)",
            marginBottom: "3rem",
          }}
        >
          <h2 style={{ color: "var(--primary-maroon)", fontSize: "1.45rem", fontWeight: 700, marginBottom: "1.25rem" }}>
            Message from the Chancellor
          </h2>
          <div style={{ display: "flex", flexDirection: "column", gap: "1rem", color: "#334155", fontSize: "1.02rem", lineHeight: 1.8 }}>
            <p style={{ margin: 0, fontWeight: 600, color: "#0f172a" }}>Dear Students,</p>
            <p style={{ margin: 0 }}>
              I am very happy to welcome each one of you to Rajiv Gandhi University of Knowledge Technologies (RGUKT). You are now part of a growing and forward-looking university that cares about good education, overall development, and helping students become strong and successful.
            </p>
            <p style={{ margin: 0 }}>
              At RGUKT, learning is not just about books and exams. It is about discovering new ideas, building your skills, and learning to lead. We want you to think deeply, try new things, and become confident to face any challenge in life.
            </p>
            <p style={{ margin: 0 }}>
              Our teachers and staff are here to support and guide you. Please make good use of their help. Take part in class, ask questions, join discussions, share your ideas, and work with your friends. These activities will make your learning better and more fun.
            </p>
            <p style={{ margin: 0 }}>
              In today&apos;s fast-changing world, it is very important to learn new things, be creative, and keep improving. At RGUKT, we follow the idea of &ldquo;learning by doing.&rdquo; This means you will learn through practice and real-life activities in a helpful and active learning environment.
            </p>
            <p style={{ margin: 0 }}>
              As the Chancellor and Vice-Chancellor of RGUKT, I assure you that our university, with the steadfast support of the Government of Andhra Pradesh, is deeply committed to transforming technical higher education and making it accessible to all sections of society. RGUKT plays a vital role in this mission, offering a platform where merit and potential are nurtured without barriers.
            </p>
            <p style={{ margin: 0 }}>
              I encourage you to make the best use of your time at RGUKT. Stay curious, be disciplined, help each other, and always do your best. I truly believe in your talent and look forward to seeing you grow and succeed.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
