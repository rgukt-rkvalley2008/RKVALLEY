"use client";

import React from "react";
import ExecutiveLeadershipSlider from "@/components/Leadership/ExecutiveLeadershipSlider";

export default function AcademicCouncilPage() {
  return (
    <div
      className="container"
      style={{ padding: "4rem 1rem", width: "100%", margin: "0 auto", minHeight: "80vh" }}
    >
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "2rem", flexWrap: "wrap", gap: "1rem" }}>
        <h1 style={{ color: "var(--primary-dark)", fontSize: "2.2rem", fontWeight: 800, margin: 0 }}>
          Academic Council
        </h1>
      </div>

      <div style={{ background: "#ffffff", padding: "3rem", borderRadius: "12px", boxShadow: "0 4px 15px rgba(0,0,0,0.05)", lineHeight: 1.75, color: "#334155", fontSize: "1.05rem" }}>
        <div style={{ marginBottom: "2.5rem" }}>
          <h2 style={{ color: "var(--primary-maroon)", fontSize: "1.45rem", marginBottom: "1rem", fontWeight: 700 }}>
            About Academic Council
          </h2>
          <p style={{ fontSize: "1.05rem", color: "#334155", lineHeight: 1.75, marginBottom: "0" }}>
            <strong style={{ color: "var(--primary-dark)" }}>Composition of Academic Council of RGUKT</strong>{" "}
            (As per Statute–11 of Act 18 of 2008). The Academic Council is the apex statutory academic authority of Rajiv Gandhi University of Knowledge Technologies (RGUKT AP). It is presided over by the Hon&rsquo;ble Chancellor and coordinates academic policies, curriculum synchronization, examination standards, and instructional quality across all four constituent IIIT campuses.
          </p>
        </div>

        <div style={{ marginBottom: "2.5rem" }}>
          <h2 style={{ color: "var(--primary-maroon)", fontSize: "1.45rem", marginBottom: "1.25rem", fontWeight: 700, display: "flex", alignItems: "center", gap: "0.75rem" }}>
            <span style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", width: "36px", height: "36px", borderRadius: "10px", background: "#f8ecee", color: "var(--primary-maroon)" }}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" /></svg>
            </span>
            Executive Leadership
          </h2>
          <ExecutiveLeadershipSlider />
        </div>

        <div style={{ marginBottom: "2.5rem" }}>
          <h2 style={{ color: "var(--primary-maroon)", fontSize: "1.45rem", marginBottom: "1.25rem", fontWeight: 700, display: "flex", alignItems: "center", gap: "0.75rem" }}>
            <span style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", width: "36px", height: "36px", borderRadius: "10px", background: "#f8ecee", color: "var(--primary-maroon)" }}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 10v6M2 10l10-5 10 5-10 5z" /><path d="M6 12v5c3 3 9 3 12 0v-5" /></svg>
            </span>
            University &amp; Institute Members
          </h2>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "1.5rem", alignItems: "stretch" }}>
            {[
              {
                name: "Mrs. D. Sravani Duvvuri",
                designation: "Dean Academics, Constituent Institutes & Director, CETLS, RGUKT",
                image: "/images/leadership/sravani-duvvuri.jpg",
              },
              {
                name: "Prof. Kishore Kothapalli",
                designation: "Dean Academics, IIIT Hyderabad",
                image: "/images/leadership/kishore-kothapalli.jpg",
              },
            ].map((member) => (
              <div
                key={member.name}
                style={{
                  display: "inline-flex",
                  flexDirection: "column",
                  width: "260px",
                  background: "#ffffff",
                  borderRadius: "16px",
                  overflow: "hidden",
                  border: "1px solid #e2e8f0",
                  boxShadow: "0 10px 30px -8px rgba(15, 23, 42, 0.12)",
                }}
              >
                <div style={{ width: "100%", aspectRatio: "4 / 4.6", background: "#f1f5f9", overflow: "hidden", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  {member.image ? (
                    <img
                      src={member.image}
                      alt={member.name}
                      style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "top center" }}
                    />
                  ) : (
                    <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="#94a3b8" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <circle cx="12" cy="8" r="4" />
                      <path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" />
                    </svg>
                  )}
                </div>
                <div style={{ padding: "1rem 1.1rem 1.15rem", textAlign: "center", borderTop: "3px solid var(--primary-maroon)", background: "#ffffff", flex: 1, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: "0.3rem" }}>
                  <p style={{ margin: 0, fontWeight: 700, color: "#0f172a", fontSize: "0.98rem", lineHeight: 1.4 }}>
                    {member.name}
                  </p>
                  <p style={{ margin: 0, color: "#64748b", fontSize: "0.86rem", lineHeight: 1.4 }}>
                    {member.designation}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div style={{ marginBottom: "2.5rem" }}>
          <h2 style={{ color: "var(--primary-maroon)", fontSize: "1.45rem", marginBottom: "1.25rem", fontWeight: 700, display: "flex", alignItems: "center", gap: "0.75rem" }}>
            <span style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", width: "36px", height: "36px", borderRadius: "10px", background: "#f8ecee", color: "var(--primary-maroon)" }}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 10v6M2 10l10-5 10 5-10 5z" /><path d="M6 12v5c3 3 9 3 12 0v-5" /></svg>
            </span>
            Eminent Academicians (Nominated by Governing Council)
          </h2>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "1.5rem", alignItems: "stretch" }}>
            {[
              {
                name: "Prof. B. S. Murty",
                designation: "Director, Indian Institute of Technology (IIT) Hyderabad",
                image: "/images/leadership/bs-murty.jpg",
              },
              {
                name: "Prof. S. R. Mahadeva Prasanna",
                designation: "Director, Indian Institute of Information Technology (IIIT) Dharwad",
                image: "/images/leadership/sr-mahadeva-prasanna.jpg",
              },
              {
                name: "Dr. Vijay Chandru",
                designation: "Former Professor, IISc Bengaluru; Co-founder, Strand Life Sciences",
                image: "/images/leadership/vijay-chandru.jpg",
              },
            ].map((member) => (
              <div
                key={member.name}
                style={{
                  display: "inline-flex",
                  flexDirection: "column",
                  width: "260px",
                  background: "#ffffff",
                  borderRadius: "16px",
                  overflow: "hidden",
                  border: "1px solid #e2e8f0",
                  boxShadow: "0 10px 30px -8px rgba(15, 23, 42, 0.12)",
                }}
              >
                <div style={{ width: "100%", aspectRatio: "4 / 4.6", background: "#f1f5f9", overflow: "hidden", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <img
                    src={member.image}
                    alt={member.name}
                    style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "top center" }}
                  />
                </div>
                <div style={{ padding: "1rem 1.1rem 1.15rem", textAlign: "center", borderTop: "3px solid var(--primary-maroon)", background: "#ffffff", flex: 1, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: "0.3rem" }}>
                  <p style={{ margin: 0, fontWeight: 700, color: "#0f172a", fontSize: "0.98rem", lineHeight: 1.4 }}>
                    {member.name}
                  </p>
                  <p style={{ margin: 0, color: "#64748b", fontSize: "0.86rem", lineHeight: 1.4 }}>
                    {member.designation}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div style={{ marginBottom: "2.5rem" }}>
          <h2 style={{ color: "var(--primary-maroon)", fontSize: "1.45rem", marginBottom: "1.25rem", fontWeight: 700, display: "flex", alignItems: "center", gap: "0.75rem" }}>
            <span style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", width: "36px", height: "36px", borderRadius: "10px", background: "#f8ecee", color: "var(--primary-maroon)" }}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /><circle cx="8.5" cy="7" r="4" /><line x1="20" y1="8" x2="20" y2="14" /><line x1="23" y1="11" x2="17" y2="11" /></svg>
            </span>
            Permanent Invitees
          </h2>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "1.5rem", alignItems: "stretch" }}>
            {[
              {
                name: "Prof. Sandeep Kumar Shukla",
                designation: "Director, IIIT Hyderabad",
                image: "/images/governing-council/Sandeep-Kumar-Shukla.jpg",
              },
              {
                name: "Prof. N. Balakrishnan",
                designation: "Former Associate Director, IISc Bengaluru",
                image: "/images/leadership/n-balakrishnan.jpg",
              },
            ].map((member) => (
              <div
                key={member.name}
                style={{
                  display: "inline-flex",
                  flexDirection: "column",
                  width: "260px",
                  background: "#ffffff",
                  borderRadius: "16px",
                  overflow: "hidden",
                  border: "1px solid #e2e8f0",
                  boxShadow: "0 10px 30px -8px rgba(15, 23, 42, 0.12)",
                }}
              >
                <div style={{ width: "100%", aspectRatio: "4 / 4.6", background: "#f1f5f9", overflow: "hidden", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <img
                    src={member.image}
                    alt={member.name}
                    style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "top center" }}
                  />
                </div>
                <div style={{ padding: "1rem 1.1rem 1.15rem", textAlign: "center", borderTop: "3px solid var(--primary-maroon)", background: "#ffffff", flex: 1, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: "0.3rem" }}>
                  <p style={{ margin: 0, fontWeight: 700, color: "#0f172a", fontSize: "0.98rem", lineHeight: 1.4 }}>
                    {member.name}
                  </p>
                  <p style={{ margin: 0, color: "#64748b", fontSize: "0.86rem", lineHeight: 1.4 }}>
                    {member.designation}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div style={{ marginBottom: "0" }}>
          <h2 style={{ color: "var(--primary-maroon)", fontSize: "1.45rem", marginBottom: "1.25rem", fontWeight: 700, display: "flex", alignItems: "center", gap: "0.75rem" }}>
            <span style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", width: "36px", height: "36px", borderRadius: "10px", background: "#f8ecee", color: "var(--primary-maroon)" }}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" /><polyline points="9 22 9 12 15 12 15 22" /></svg>
            </span>
            Special Invitees — Campus Directors
          </h2>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "1.5rem", alignItems: "stretch" }}>
            {[
              {
                name: "Prof. S.S.S.V. Gopala Raju",
                designation: "In-Charge Director, RGUKT Nuzvid Campus",
                image: "/images/leadership/gopala-raju.jpg",
              },
              {
                name: "Prof. G. Vijaya Prakash",
                designation: "Director, RGUKT RK Valley Campus",
                image: "/images/leadership/vijaya-prakash.jpg",
              },
              {
                name: "Prof. Amarendra Kumar Sandra",
                designation: "Director, RGUKT Ongole Campus",
                image: "/images/leadership/amarendra-ongole.jpg",
              },
              {
                name: "Prof. Giridhar Madras",
                designation: "Director, RGUKT Srikakulam Campus",
                image: "/images/leadership/giridhar-madras.jpg",
              },
            ].map((member) => (
              <div
                key={member.name}
                style={{
                  display: "inline-flex",
                  flexDirection: "column",
                  width: "260px",
                  background: "#ffffff",
                  borderRadius: "16px",
                  overflow: "hidden",
                  border: "1px solid #e2e8f0",
                  boxShadow: "0 10px 30px -8px rgba(15, 23, 42, 0.12)",
                }}
              >
                <div style={{ width: "100%", aspectRatio: "4 / 4.6", background: "#f1f5f9", overflow: "hidden", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <img
                    src={member.image}
                    alt={member.name}
                    style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "top center" }}
                  />
                </div>
                <div style={{ padding: "1rem 1.1rem 1.15rem", textAlign: "center", borderTop: "3px solid var(--primary-maroon)", background: "#ffffff", flex: 1, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: "0.3rem" }}>
                  <p style={{ margin: 0, fontWeight: 700, color: "#0f172a", fontSize: "0.98rem", lineHeight: 1.4 }}>
                    {member.name}
                  </p>
                  <p style={{ margin: 0, color: "#64748b", fontSize: "0.86rem", lineHeight: 1.4 }}>
                    {member.designation}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
