import React from "react";
import Breadcrumb from "@/components/Common/Breadcrumb";
import ImagePopup from "@/components/Common/ImagePopup";
import { Users } from "lucide-react";

export default function DeanEvaluationPage() {
  return (
    <div className="page-view-container">
      <Breadcrumb title="Dean Evaluation" category="Administration" />

      <div className="container">
        <div className="page-content-layout" style={{ gridTemplateColumns: "1fr" }}>
          <article className="page-main-body">
            <div style={{ marginBottom: "3rem", marginTop: "1rem" }}>
              <div style={{ marginBottom: "1.5rem", borderBottom: "1px solid #e2e8f0", paddingBottom: "0.75rem" }}>
                <h2 style={{ color: "var(--primary-maroon)", fontSize: "1.75rem", fontWeight: 700, margin: 0 }}>
                  Dean Evaluation
                </h2>
              </div>

              <p style={{ color: "#334155", lineHeight: 1.8, fontSize: "1rem", textAlign: "justify", marginBottom: "2rem" }}>
                The Office of the Dean Evaluation is the apex statutory examination authority of Rajiv Gandhi University of Knowledge Technologies - Andhra Pradesh. The Dean Evaluation directs the centralized planning, question paper setting, secure evaluation, grading ordinances enforcement, result publication, and degree audit services for the 6-Year Integrated B.Tech program across all four constituent campuses (Nuzvid, RK Valley, Ongole, and Srikakulam).
              </p>

              <div style={{ display: "flex", flexWrap: "wrap", gap: "2rem", alignItems: "flex-start" }}>
                {/* Left: Portrait with caption */}
                <div style={{ flex: "0 0 245px", maxWidth: "100%", display: "flex", flexDirection: "column", alignItems: "center" }}>
                  <ImagePopup
                    src="/images/leadership/dean-evaluation.jpg"
                    alt="Dr. SK. Riyaz Hussian - Dean Evaluation"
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
                    Dr. SK. Riyaz Hussian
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
                    Dr. SK. Riyaz Hussian
                  </h3>
                  <div style={{ color: "var(--primary-maroon)", fontSize: "1.05rem", fontWeight: 600, marginBottom: "0.4rem" }}>
                    Dean Evaluation, RGUKT-AP
                  </div>
                  <p style={{ color: "#475569", fontSize: "0.95rem", lineHeight: 1.5, margin: 0 }}>
                    Assistant Professor, Department of Electronics &amp; Communication Engineering (ECE), RGUKT Nuzvid
                  </p>

                  <hr style={{ border: "none", borderTop: "1px solid #e2e8f0", margin: "1.25rem 0" }} />

                  <h4 style={{ color: "#0f172a", fontSize: "1.25rem", fontWeight: 700, margin: "0 0 1rem 0" }}>
                    Contact Details
                  </h4>

                  <div style={{ display: "flex", flexDirection: "column", gap: "0.85rem", fontSize: "0.98rem", lineHeight: 1.6, color: "#334155" }}>
                    <div>
                      <strong style={{ color: "#0f172a" }}>Email:</strong>{" "}
                      <a href="mailto:dean.evaluation@rgukt.in" style={{ color: "var(--primary-maroon)", textDecoration: "none" }}>
                        dean.evaluation@rgukt.in
                      </a>
                    </div>
                    <div>
                      <strong style={{ color: "#0f172a" }}>Phone:</strong>{" "}
                      <a href="tel:+918632344714" style={{ color: "var(--primary-maroon)", textDecoration: "none" }}>
                        +91-863-2344714
                      </a>
                    </div>
                    <div>
                      <strong style={{ color: "#0f172a" }}>Office:</strong>{" "}
                      Administrative Block (I-3), RGUKT-AP / Nuzvid Campus, Krishna District, AP - 521202
                    </div>
                    <div>
                      <strong style={{ color: "#0f172a" }}>More Info:</strong>{" "}
                      <a
                        href="https://rguktn.ac.in/profile/RN071116002"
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

              {/* Examination Administration & Responsibilities */}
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
                    Examination Administration &amp; Responsibilities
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
                    Centralized Examination Administration: Schedules and executes End-Semester Examinations (ESE), Continuous Internal Evaluations (CIE), and Remedial Examinations synchronously across all 4 campuses.
                  </li>
                  <li>
                    Evaluation Camps &amp; Result Processing: Conducts centralized spot valuation camps, automated optical mark/barcode processing, and timely semester grade sheet generation.
                  </li>
                  <li>
                    Certificates, Transcripts &amp; Convocations: Oversees the issuance of Consolidated Grade Memorandums (CMM), Provisional Certificates (PC), official transcripts, and university convocation medal dossiers.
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
