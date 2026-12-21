import React from "react";
import { Star } from "lucide-react";
import ExecutiveLeadershipCard from "@/components/Administration/ExecutiveLeadershipCard";

export default function AcademicCouncilPage() {
  return (
    <div
      className="container"
      style={{ padding: "4rem 1rem", width: "100%", margin: "0 auto", minHeight: "80vh" }}
    >
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1.5rem", flexWrap: "wrap", gap: "1rem" }}>
        <h1 style={{ color: "var(--primary-dark)", fontSize: "2.2rem", fontWeight: 800, margin: 0 }}>
          Academic Council
        </h1>
      </div>

      <section>
        <p style={{ fontSize: "1.05rem", color: "#334155", lineHeight: 1.75, margin: 0 }}>
          <strong style={{ color: "var(--primary-dark)" }}>Composition of Academic Council of RGUKT</strong>{" "}
          (As per Statute–11 of Act 18 of 2008). The Academic Council is the apex statutory academic authority of Rajiv Gandhi University of Knowledge Technologies (RGUKT AP). It is presided over by the Hon&rsquo;ble Chancellor and coordinates academic policies, curriculum synchronization, examination standards, and instructional quality across all four constituent IIIT campuses.
        </p>
      </section>

      <section style={{ marginTop: "2.75rem" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "0.85rem", marginBottom: "1.5rem" }}>
          <div
            style={{
              width: "42px",
              height: "42px",
              borderRadius: "10px",
              background: "#f3eaea",
              border: "1px solid #e7d9d9",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexShrink: 0,
            }}
          >
            <Star size={20} strokeWidth={1.9} color="var(--primary-maroon, #800517)" />
          </div>
          <h2 style={{ color: "var(--primary-dark)", fontSize: "1.5rem", fontWeight: 800, margin: 0 }}>
            Executive Leadership
          </h2>
        </div>

        <ExecutiveLeadershipCard
          name="Prof. Maddali Lakshmi Narayana Rao"
          images={[
            {
              src: "/images/governing-council/mlnrao.jpg",
              alt: "Prof. Maddali Lakshmi Narayana Rao - Portrait 1",
            },
            {
              src: "/images/governing-council/mlnrao.jpg",
              alt: "Prof. Maddali Lakshmi Narayana Rao - Portrait 2",
            },
          ]}
          intervalMs={4000}
        />
      </section>
    </div>
  );
}
