import React from "react";
import Breadcrumb from "@/components/Common/Breadcrumb";

const CAMPUS_DIRECTORS = [
  {
    campus: "Nuzvid",
    name: "Prof. S.S.S.V. Gopala Raju",
    designation: "Director (Incharge), RGUKT Nuzvid",
    email: "director@rguktn.ac.in",
    phone: "+91-8656-235147",
    website: "https://rguktn.ac.in/",
    image: "/images/governing-council/GR.jpg",
    objectPosition: "top center",
  },
  {
    campus: "RK Valley",
    name: "Prof. G. Vijaya Prakash",
    designation: "Director, RGUKT RK Valley",
    email: "director@rguktrkv.ac.in",
    phone: "+91-8588-283603",
    website: "https://rguktrkv.ac.in/",
    image: "/images/governing-council/GVijayprakash.jpg",
    objectPosition: "top center",
  },
  {
    campus: "Ongole",
    name: "Prof. Amarendra Kumar Sandra",
    designation: "Director (Incharge), RGUKT Ongole",
    email: "director@rguktong.ac.in",
    phone: "+91-8592-223133",
    website: "https://rguktong.ac.in/",
    image: "/images/leadership/amarendra-kumar-sandra.jpg",
    objectPosition: "center 75%",
  },
  {
    campus: "Srikakulam",
    name: "Prof. Giridhar Madras",
    designation: "Director, RGUKT Srikakulam",
    email: "director@rguktsklm.ac.in",
    phone: "+91-8942-240700",
    website: "https://rguktsklm.ac.in/",
    image: "/images/governing-council/Giridhar_Madras.jpg",
    objectPosition: "top center",
  },
];

export default function DirectorsPage() {
  return (
    <div className="page-view-container">
      <Breadcrumb title="Director(s)" category="Administration" />

      <div className="container">
        {/* Intro */}
        <div
          style={{
            padding: "2rem",
            background: "#ffffff",
            borderRadius: "16px",
            border: "1px solid #e2e8f0",
            boxShadow: "0 10px 30px -8px rgba(15, 23, 42, 0.08)",
            marginBottom: "2.5rem",
          }}
        >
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
            University Leadership
          </span>
          <h2 style={{ color: "#0f172a", fontSize: "1.75rem", fontWeight: 800, margin: "0 0 0.75rem 0" }}>
            Director(s)
          </h2>
          <p style={{ color: "#334155", fontSize: "1.03rem", lineHeight: 1.8, margin: 0 }}>
            Campus Directors serve as the principal executive and academic leaders of each constituent RGUKT-AP campus. Under the general supervision of the Governing Council and the Vice-Chancellor, each Campus Director oversees institutional governance, academic delivery of the 6-Year Integrated B.Tech program, student residential welfare, faculty mentoring, campus infrastructure development, and coordination with central university authorities.
          </p>
        </div>

        {/* Campus Directors Grid */}
        <div style={{ marginBottom: "2.5rem" }}>
          <h2
            style={{
              color: "var(--primary-maroon)",
              fontSize: "1.45rem",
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
              }}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
                <polyline points="9 22 9 12 15 12 15 22" />
              </svg>
            </span>
            Campus Directors
          </h2>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: "1.5rem" }}>
            {CAMPUS_DIRECTORS.map((director) => (
              <div
                key={director.campus}
                style={{
                  display: "flex",
                  flexDirection: "column",
                  background: "#ffffff",
                  borderRadius: "16px",
                  overflow: "hidden",
                  border: "1px solid #e2e8f0",
                  boxShadow: "0 10px 30px -8px rgba(15, 23, 42, 0.1)",
                }}
              >
                <div style={{ position: "relative", width: "100%", aspectRatio: "4 / 4.4", background: "#f1f5f9", overflow: "hidden" }}>
                  <img
                    src={director.image}
                    alt={director.name}
                    style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: director.objectPosition }}
                  />
                  <span
                    style={{
                      position: "absolute",
                      top: "12px",
                      left: "12px",
                      padding: "0.25rem 0.7rem",
                      borderRadius: "9999px",
                      background: "var(--primary-maroon)",
                      color: "#ffffff",
                      fontSize: "0.75rem",
                      fontWeight: 700,
                      letterSpacing: "0.04em",
                    }}
                  >
                    {director.campus}
                  </span>
                </div>

                <div
                  style={{
                    padding: "1.15rem",
                    borderTop: "3px solid var(--primary-maroon)",
                    display: "flex",
                    flexDirection: "column",
                    gap: "0.35rem",
                    flex: 1,
                  }}
                >
                  <h3 style={{ margin: 0, color: "#0f172a", fontSize: "1.05rem", fontWeight: 700, lineHeight: 1.35 }}>
                    {director.name}
                  </h3>
                  <p style={{ margin: "0 0 0.5rem 0", color: "var(--primary-maroon)", fontSize: "0.88rem", fontWeight: 600 }}>
                    {director.designation}
                  </p>

                  <div style={{ fontSize: "0.85rem", color: "#334155", display: "flex", flexDirection: "column", gap: "0.25rem", marginTop: "auto", paddingTop: "0.65rem", borderTop: "1px solid #f1f5f9" }}>
                    <a href={`mailto:${director.email}`} style={{ color: "var(--primary-maroon)", textDecoration: "none", fontWeight: 600 }}>
                      {director.email}
                    </a>
                    <span style={{ color: "#475569" }}>{director.phone}</span>
                    <a
                      href={director.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{ color: "#0f172a", fontWeight: 700, textDecoration: "none", marginTop: "0.25rem", display: "inline-flex", alignItems: "center", gap: "0.25rem" }}
                    >
                      More Info: Website ↗
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Role & Statutory Responsibilities */}
        <div
          style={{
            padding: "2rem",
            background: "#ffffff",
            borderRadius: "16px",
            border: "1px solid #e2e8f0",
            boxShadow: "0 10px 30px -8px rgba(15, 23, 42, 0.08)",
            marginBottom: "3rem",
          }}
        >
          <h2 style={{ color: "var(--primary-maroon)", fontSize: "1.45rem", fontWeight: 700, marginBottom: "1rem" }}>
            Role &amp; Statutory Responsibilities of a Campus Director
          </h2>
          <p style={{ color: "#334155", fontSize: "1.02rem", lineHeight: 1.75, marginBottom: "1.25rem" }}>
            Under the statutory framework of RGUKT Act 18 of 2008 and the general superintendence of the Governing Council and the Vice-Chancellor, a Campus Director acts as the chief academic and executive leader of the constituent IIIT campus. Campus Directors coordinate day-to-day administration, academic delivery of the 6-Year Integrated B.Tech program, student residential life, faculty mentoring, laboratory development, and central university alignment.
          </p>
          <ul style={{ margin: 0, paddingLeft: "1.25rem", display: "flex", flexDirection: "column", gap: "0.85rem", color: "#334155", fontSize: "1.02rem", lineHeight: 1.7 }}>
            <li>
              <strong style={{ color: "#0f172a" }}>Academic Governance &amp; Curriculum Delivery:</strong> Presides over campus academic committees, enforcing synchronized B.Tech regulations (R24/R25), academic calendars, laboratory schedules, and continuous internal evaluations.
            </li>
            <li>
              <strong style={{ color: "#0f172a" }}>Campus Administration &amp; Operations:</strong> Manages administrative officers, finance sections, engineering estates, health centers, security personnel, and ICT infrastructure.
            </li>
            <li>
              <strong style={{ color: "#0f172a" }}>Student Welfare &amp; Residential Life:</strong> Directs residential hostel operations, student dining halls, anti-ragging measures, counseling services, student clubs, and sports tournaments.
            </li>
            <li>
              <strong style={{ color: "#0f172a" }}>Faculty Mentorship &amp; Research Culture:</strong> Fosters outcome-based engineering education, interdisciplinary research centers, faculty development programs, and laboratory modernization.
            </li>
            <li>
              <strong style={{ color: "#0f172a" }}>Institutional Coordination:</strong> Serves as the primary administrative link between campus statutory bodies and the Central University Leadership (Chancellor, Vice-Chancellor, Registrar, and Governing Council).
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
