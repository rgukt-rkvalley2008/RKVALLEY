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

        <div style={{ marginBottom: "0" }}>
          <h2 style={{ color: "var(--primary-maroon)", fontSize: "1.45rem", marginBottom: "1.25rem", fontWeight: 700, display: "flex", alignItems: "center", gap: "0.75rem" }}>
            <span style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", width: "36px", height: "36px", borderRadius: "10px", background: "#f8ecee", color: "var(--primary-maroon)" }}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" /></svg>
            </span>
            Executive Leadership
          </h2>
          <ExecutiveLeadershipSlider />
        </div>
      </div>
    </div>
  );
}
