import React from "react";
import Breadcrumb from "@/components/Common/Breadcrumb";
import ImagePopup from "@/components/Common/ImagePopup";
import { Users } from "lucide-react";

export default function DeanEitpPage() {
  return (
    <div className="page-view-container">
      <Breadcrumb title="Dean EITP" category="Administration" />

      <div className="container">
        <div className="page-content-layout" style={{ gridTemplateColumns: "1fr" }}>
          <article className="page-main-body">
            <div style={{ marginBottom: "3rem", marginTop: "1rem" }}>
              <div style={{ marginBottom: "1.5rem", borderBottom: "1px solid #e2e8f0", paddingBottom: "0.75rem" }}>
                <h2 style={{ color: "var(--primary-maroon)", fontSize: "1.75rem", fontWeight: 700, margin: 0 }}>
                  Dean EITP
                </h2>
              </div>

              <p style={{ color: "#334155", lineHeight: 1.8, fontSize: "1rem", textAlign: "justify", marginBottom: "2rem" }}>
                The Directorate of Entrepreneurship, Incubation, Training and Placements (EITP) is Rajiv Gandhi University of Knowledge Technologies - AP&rsquo;s central nexus bridging academic talent with global industries, startup ecosystems, and career pathways. The Dean EITP directs corporate placements across Nuzvid, RK Valley, Ongole, and Srikakulam campuses, orchestrates strategic industry MoUs, oversees technology business incubation, and drives comprehensive student training programs including technical bootcamps, soft-skills development, and competitive examination coaching.
              </p>

              <div style={{ display: "flex", flexWrap: "wrap", gap: "2rem", alignItems: "flex-start" }}>
                {/* Left: Portrait with caption */}
                <div style={{ flex: "0 0 245px", maxWidth: "100%", display: "flex", flexDirection: "column", alignItems: "center" }}>
                  <ImagePopup
                    src="/images/leadership/dean-eitp.jpg"
                    alt="Mr. P. Shyam - Dean EITP"
                    width={480}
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
                    Mr. P. Shyam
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
                    Mr. P. Shyam
                  </h3>
                  <div style={{ color: "var(--primary-maroon)", fontSize: "1.05rem", fontWeight: 600, marginBottom: "0.4rem" }}>
                    Dean EITP, RGUKT-AP
                  </div>
                  <p style={{ color: "#475569", fontSize: "0.95rem", lineHeight: 1.5, margin: 0 }}>
                    Assistant Professor, Department of Electronics &amp; Communication Engineering, RGUKT Nuzvid
                  </p>

                  <hr style={{ border: "none", borderTop: "1px solid #e2e8f0", margin: "1.25rem 0" }} />

                  <h4 style={{ color: "#0f172a", fontSize: "1.25rem", fontWeight: 700, margin: "0 0 1rem 0" }}>
                    Contact Details
                  </h4>

                  <div style={{ display: "flex", flexDirection: "column", gap: "0.85rem", fontSize: "0.98rem", lineHeight: 1.6, color: "#334155" }}>
                    <div>
                      <strong style={{ color: "#0f172a" }}>Email:</strong>{" "}
                      <a href="mailto:dean_eitp@rgukt.in" style={{ color: "var(--primary-maroon)", textDecoration: "none" }}>
                        dean_eitp@rgukt.in
                      </a>
                    </div>
                    <div>
                      <strong style={{ color: "#0f172a" }}>Phone:</strong>{" "}
                      <a href="tel:+918632344715" style={{ color: "var(--primary-maroon)", textDecoration: "none" }}>
                        +91-863-2344715
                      </a>
                      {" / "}
                      <a href="tel:+918656235147" style={{ color: "var(--primary-maroon)", textDecoration: "none" }}>
                        +91-8656-235147
                      </a>
                    </div>
                    <div>
                      <strong style={{ color: "#0f172a" }}>Office:</strong>{" "}
                      Administrative Block (I-3), RGUKT-AP Nuzvid Campus, Krishna District, AP - 521202
                    </div>
                    <div>
                      <strong style={{ color: "#0f172a" }}>More Info:</strong>{" "}
                      <a
                        href="https://rguktn.ac.in/profile/RN071116003"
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

              {/* Directorate Responsibilities */}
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
                    Directorate Responsibilities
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
                    Corporate Placements &amp; Campus Drives: Directs university-wide campus recruitment drives, building long-term partnerships with leading Fortune 500 multinationals, core engineering corporations, IT enterprises, and emerging tech startups across all four constituent campuses.
                  </li>
                  <li>
                    Student Skill Development &amp; Training Ecosystem: Formulates and executes campus-wide employability programs, full-stack coding bootcamps, communication &amp; soft skills finishing schools, and specialized GATE/GRE preparatory tracks.
                  </li>
                  <li>
                    Entrepreneurship &amp; Startup Incubation: Mentors student-led startup ventures, facilitates intellectual property (IP) and patent filings, organizes university innovation hackathons, and liaises with state/national MSME incubators and venture networks.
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
