import React from "react";
import Breadcrumb from "@/components/Common/Breadcrumb";
import ImagePopup from "@/components/Common/ImagePopup";
import { Users } from "lucide-react";

export default function DeanIqacPage() {
  return (
    <div className="page-view-container">
      <Breadcrumb title="Dean IQAC" category="Administration" />

      <div className="container">
        <div className="page-content-layout" style={{ gridTemplateColumns: "1fr" }}>
          <article className="page-main-body">
            <div style={{ marginBottom: "3rem", marginTop: "1rem" }}>
              <div style={{ marginBottom: "1.5rem", borderBottom: "1px solid #e2e8f0", paddingBottom: "0.75rem" }}>
                <h2 style={{ color: "var(--primary-maroon)", fontSize: "1.75rem", fontWeight: 700, margin: 0 }}>
                  Dean IQAC
                </h2>
              </div>

              <p style={{ color: "#334155", lineHeight: 1.8, fontSize: "1rem", textAlign: "justify", marginBottom: "2rem" }}>
                The Internal Quality Assurance Cell (IQAC) at RGUKT-AP functions as a nodal agency to develop a system for conscious, consistent, and catalytic action to improve the academic and administrative performance of the university across its constituent campuses.
              </p>

              <div style={{ display: "flex", flexWrap: "wrap", gap: "2rem", alignItems: "flex-start" }}>
                {/* Left: Portrait with caption */}
                <div style={{ flex: "0 0 245px", maxWidth: "100%", display: "flex", flexDirection: "column", alignItems: "center" }}>
                  <ImagePopup
                    src="/images/leadership/dean-iqac.jpg"
                    alt="Dr. M. Rupas Kumar - Dean IQAC"
                    width={450}
                    containerStyle={{
                      width: "100%",
                      height: "305px",
                      borderRadius: "10px",
                      overflow: "hidden",
                      border: "3px solid #b91c1c",
                      boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
                    }}
                    imageStyle={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center top" }}
                  />
                  <p style={{ marginTop: "0.75rem", marginBottom: 0, fontWeight: 700, fontSize: "1.05rem", color: "#0f172a", textAlign: "center" }}>
                    Dr. M. Rupas Kumar
                  </p>
                </div>

                {/* Right: Details & Contact Card */}
                <div
                  style={{
                    flex: "1 1 320px",
                    background: "#fff",
                    border: "1px solid #e2e8f0",
                    borderRadius: "12px",
                    padding: "2rem 2.25rem",
                    boxShadow: "0 2px 10px rgba(0,0,0,0.03)",
                  }}
                >
                  <h3 style={{ color: "#0f172a", fontSize: "1.75rem", fontWeight: 700, margin: "0 0 0.4rem 0", lineHeight: 1.25 }}>
                    Dr. M. Rupas Kumar
                  </h3>
                  <div style={{ color: "var(--primary-maroon)", fontSize: "1.05rem", fontWeight: 600, marginBottom: "0.4rem" }}>
                    Dean Internal Quality Assurance Cell (IQAC), RGUKT-AP
                  </div>
                  <p style={{ color: "#475569", fontSize: "0.95rem", lineHeight: 1.5, margin: 0 }}>
                    Assistant Professor, Department of Civil Engineering, RGUKT RK Valley
                  </p>

                  <hr style={{ border: "none", borderTop: "1px solid #e2e8f0", margin: "1.25rem 0" }} />

                  <h4 style={{ color: "#0f172a", fontSize: "1.25rem", fontWeight: 700, margin: "0 0 1rem 0" }}>
                    Contact Details
                  </h4>

                  <div style={{ display: "flex", flexDirection: "column", gap: "0.85rem", fontSize: "0.98rem", lineHeight: 1.6, color: "#334155" }}>
                    <div>
                      <strong style={{ color: "#0f172a" }}>Email:</strong>{" "}
                      <a href="mailto:dean.iqac@rgukt.in" style={{ color: "var(--primary-maroon)", textDecoration: "none" }}>
                        dean.iqac@rgukt.in
                      </a>
                    </div>
                    <div>
                      <strong style={{ color: "#0f172a" }}>Office:</strong>{" "}
                      I3 Block, RGUKT Nuzvid Campus / RGUKT RK Valley
                    </div>
                    <div>
                      <strong style={{ color: "#0f172a" }}>More Info:</strong>{" "}
                      <a
                        href="https://rguktong.ac.in/instituteinfo.php?data=DA"
                        target="_blank"
                        rel="noreferrer"
                        style={{ color: "var(--primary-maroon)", textDecoration: "underline", fontWeight: 600 }}
                      >
                        Profile &#8599;
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              {/* IQAC Responsibilities */}
              <div style={{ marginTop: "2.5rem", background: "#f8f9fc", borderRadius: "10px", padding: "1.75rem 2rem" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", marginBottom: "1.15rem" }}>
                  <div
                    style={{
                      width: "36px",
                      height: "36px",
                      borderRadius: "8px",
                      background: "rgba(122, 0, 25, 0.08)",
                      color: "var(--primary-maroon)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      flexShrink: 0,
                    }}
                  >
                    <Users size={18} strokeWidth={1.9} />
                  </div>
                  <h3 style={{ color: "#0f172a", fontSize: "1.3rem", fontWeight: 700, margin: 0 }}>
                    IQAC Responsibilities
                  </h3>
                </div>

                <ul
                  style={{
                    listStyleType: "disc",
                    paddingLeft: "1.5rem",
                    margin: 0,
                    display: "flex",
                    flexDirection: "column",
                    gap: "0.85rem",
                    color: "#475569",
                    fontSize: "0.98rem",
                    lineHeight: 1.75,
                  }}
                >
                  <li>
                    Quality Benchmark Formulation: Developing and applying quality benchmarks and parameters for academic and administrative activities across the university.
                  </li>
                  <li>
                    Stakeholder Feedback Mechanism: Coordinating feedback responses from students, parents, alumni, and stakeholders on quality-related institutional processes.
                  </li>
                  <li>
                    Documentation &amp; AQAR Preparation: Documenting quality improvement programs and preparing the Annual Quality Assurance Report (AQAR).
                  </li>
                </ul>
              </div>
            </div>
          </article>
        </div>
      </div>
    </div>
  );
}
