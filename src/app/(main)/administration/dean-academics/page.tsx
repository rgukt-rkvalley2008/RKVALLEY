import React from "react";
import Breadcrumb from "@/components/Common/Breadcrumb";
import ImagePopup from "@/components/Common/ImagePopup";
import { Mail, GraduationCap, Building2 } from "lucide-react";

const RESEARCH_INTERESTS = [
  "Graphene Transistors",
  "Graphene oxide based Memory Devices",
  "Graphene Oxide Composites for electronic applications",
];

const AREAS_OF_INTEREST = [
  "Electronic Materials",
  "Graphene for transistor and Memory device applications",
];

const AWARDS = [
  "Secured All India Rank 51 in GATE - 2007",
  "Awarded MHRD Scholarship to pursue M. Tech.",
  "Awarded MHRD Fellowship to pursue Ph. D.",
  "Awarded UGC - Maulana Azad National Fellowship",
];

const JOURNAL_PUBLICATIONS = [
  "S. Mahaboob Jilani, Tanesh D. Gamot and P. Banerji, Thin-film Transistors with Graphene Oxide Nanocomposite Channel, Langmuir 28, 16485-89 (2012).",
  "S. Mahaboob Jilani, Tanesh D.Gamot, P.Banerji and S.Chakraborty, Studies on Resistive Switching Characteristics of aluminum/ graphene-oxide/ semiconductor Nonvolatile memory Cells, Carbon 64, 187-96 (2013).",
  "S. Mahaboob Jilani and P. Banerji. Graphene oxide-zinc oxide nanocomposite as channel layer for field effect transistors: effect of ZnO loading on the field effect transport, ACS Applied Materials and Interfaces 6 (19), 16941-48 (2014).",
  "S. Mahaboob Jilani and P. Banerji. Effect of ZnO loading on the electrical characteristics of graphene oxide-ZnO based thin film transistors. Physics of semiconductor devices, Springer. Seventeenth International Workshop on Physics of Semiconductor Devices 2013.",
];

const CONFERENCES = [
  "S. Mahaboob Jilani et al. Graphene oxide based nonvolatile memory devices on SiO2/Si. Processing and Fabrication of Advanced Materials-XXI, IIT Guwahati, 2012.",
  "S. Mahaboob Jilani et al. Graphene oxide based monolithic transistors with ZnO decorated reduced graphene oxide channel. International Conference on Nano-Technology, Haldia Institute of Technology, 2013.",
  "S. Mahaboob Jilani et al. Effect of ZnO loading on the electrical characteristics of graphene oxide-ZnO based thin film transistors. International Workshop on Physics of Semiconductor Devices-2013, Amity University, 2013",
  "S. Mahaboob Jilani et al. Organic resistive memory devices with polymethyl methacrylate-graphene oxide nanocomposites as active layer, International Workshop on Physics of Semiconductor Devices-2015, IISc Bangalore, December 2015.",
];

const TEACHING_COURSES = [
  "Physical metallurgy",
  "Mechanical Behaviour of Materials",
  "Processing of Semiconducting Materials",
  "Metal Joining and NDT",
  "Materials Characterization",
  "Introduction to Ceramic Technology",
];

const CARD_STYLE: React.CSSProperties = {
  padding: "2rem",
  background: "#ffffff",
  borderRadius: "16px",
  border: "1px solid #e2e8f0",
  boxShadow: "0 10px 30px -8px rgba(15, 23, 42, 0.08)",
  marginBottom: "2rem",
};

const SECTION_HEADING_STYLE: React.CSSProperties = {
  color: "var(--primary-maroon)",
  fontSize: "1.45rem",
  fontWeight: 700,
  margin: "0 0 1.25rem 0",
};

export default function DeanAcademicsPage() {
  return (
    <div className="page-view-container">
      <Breadcrumb title="Dean Academics" category="Administration" />

      <div className="container">
        {/* Top Profile Card (matches /administration/chancellor layout) */}
        <div
          style={{
            ...CARD_STYLE,
            display: "flex",
            flexWrap: "wrap",
            gap: "2rem",
            alignItems: "flex-start",
          }}
        >
          {/* Portrait card matching ExecutiveLeadershipCard */}
          <div style={{ width: "215px", maxWidth: "100%", textAlign: "center", flexShrink: 0 }}>
            <ImagePopup
              src="/images/leadership/dean-academics.jpg"
              alt="Dr. S. Mahaboob Jilani - Dean Academics"
              width={600}
              containerStyle={{
                width: "100%",
                height: "255px",
                borderRadius: "12px",
                overflow: "hidden",
                border: "2px solid var(--primary-maroon, #800517)",
                background: "#f8fafc",
                boxShadow: "0 4px 12px rgba(0, 0, 0, 0.08)",
              }}
              imageStyle={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                objectPosition: "center top",
              }}
            />
            <h3
              style={{
                color: "var(--primary-dark, #0f172a)",
                fontSize: "1.02rem",
                fontWeight: 700,
                lineHeight: 1.35,
                margin: "0.85rem 0 0 0",
              }}
            >
              Dr. S. Mahaboob Jilani
            </h3>
          </div>

          {/* Right Info Column */}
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
              Dean Academics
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
              Dr. S. Mahaboob Jilani
            </h2>
            <p style={{ color: "var(--primary-maroon)", fontSize: "1rem", fontWeight: 600, margin: "0 0 0.25rem 0" }}>
              Assistant Professor (Regular), RGUKT-RK Valley
            </p>
            <p style={{ color: "#64748b", fontSize: "0.92rem", margin: "0 0 1.25rem 0" }}>
              Department of Metallurgical and Materials Engineering &bull; M. Tech., Ph.D. (IIT Kharagpur)
            </p>

            <div
              style={{
                paddingTop: "1.25rem",
                borderTop: "1px solid #f1f5f9",
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(210px, 1fr))",
                gap: "0.85rem",
              }}
            >
              <a
                href="mailto:smjilani@rguktrkv.ac.in"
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
                <span
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                    width: "34px",
                    height: "34px",
                    borderRadius: "8px",
                    background: "#f8ecee",
                    color: "var(--primary-maroon)",
                    flexShrink: 0,
                  }}
                >
                  <Mail size={16} />
                </span>
                <div style={{ minWidth: 0 }}>
                  <div style={{ fontSize: "0.72rem", fontWeight: 700, color: "#64748b", textTransform: "uppercase", letterSpacing: "0.04em" }}>
                    Email
                  </div>
                  <div style={{ fontSize: "0.9rem", fontWeight: 600, color: "var(--primary-maroon)", overflow: "hidden", textOverflow: "ellipsis" }}>
                    smjilani@rguktrkv.ac.in
                  </div>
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
                <span
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                    width: "34px",
                    height: "34px",
                    borderRadius: "8px",
                    background: "#f8ecee",
                    color: "var(--primary-maroon)",
                    flexShrink: 0,
                  }}
                >
                  <GraduationCap size={16} />
                </span>
                <div>
                  <div style={{ fontSize: "0.72rem", fontWeight: 700, color: "#64748b", textTransform: "uppercase", letterSpacing: "0.04em" }}>
                    Education
                  </div>
                  <div style={{ fontSize: "0.9rem", fontWeight: 600, color: "#0f172a" }}>
                    M. Tech., Ph.D. (IIT Kharagpur)
                  </div>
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
                <span
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                    width: "34px",
                    height: "34px",
                    borderRadius: "8px",
                    background: "#f8ecee",
                    color: "var(--primary-maroon)",
                    flexShrink: 0,
                  }}
                >
                  <Building2 size={16} />
                </span>
                <div>
                  <div style={{ fontSize: "0.72rem", fontWeight: 700, color: "#64748b", textTransform: "uppercase", letterSpacing: "0.04em" }}>
                    Department
                  </div>
                  <div style={{ fontSize: "0.9rem", fontWeight: 600, color: "#0f172a" }}>
                    Metallurgical &amp; Materials Engineering
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Research Interests */}
        <div style={CARD_STYLE}>
          <h2 style={SECTION_HEADING_STYLE}>Research Interests</h2>
          <ul style={{ margin: 0, paddingLeft: "1.25rem", display: "flex", flexDirection: "column", gap: "0.75rem", color: "#334155", fontSize: "1.02rem", lineHeight: 1.7 }}>
            {RESEARCH_INTERESTS.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>

        {/* Specialization & Areas of Interest */}
        <div style={CARD_STYLE}>
          <h2 style={SECTION_HEADING_STYLE}>Specialization &amp; Areas of Interest</h2>
          <ul style={{ margin: 0, paddingLeft: "1.25rem", display: "flex", flexDirection: "column", gap: "0.85rem", color: "#334155", fontSize: "1.02rem", lineHeight: 1.7 }}>
            <li>
              <strong style={{ color: "#0f172a" }}>Specialization:</strong> Materials for electronic device applications
            </li>
            <li>
              <strong style={{ color: "#0f172a" }}>Areas of Interest:</strong> {AREAS_OF_INTEREST.join(" • ")}
            </li>
          </ul>
        </div>

        {/* Awards and Achievements */}
        <div style={CARD_STYLE}>
          <h2 style={SECTION_HEADING_STYLE}>Awards and Achievements</h2>
          <ul style={{ margin: 0, paddingLeft: "1.25rem", display: "flex", flexDirection: "column", gap: "0.75rem", color: "#334155", fontSize: "1.02rem", lineHeight: 1.7 }}>
            {AWARDS.map((award) => (
              <li key={award}>{award}</li>
            ))}
          </ul>
        </div>

        {/* Journal Publications */}
        <div style={CARD_STYLE}>
          <h2 style={SECTION_HEADING_STYLE}>Journal Publications</h2>
          <ol style={{ margin: 0, paddingLeft: "1.35rem", display: "flex", flexDirection: "column", gap: "0.95rem", color: "#334155", fontSize: "1rem", lineHeight: 1.75 }}>
            {JOURNAL_PUBLICATIONS.map((pub, idx) => (
              <li key={idx}>{pub}</li>
            ))}
          </ol>
        </div>

        {/* Book Chapter */}
        <div style={CARD_STYLE}>
          <h2 style={SECTION_HEADING_STYLE}>Book Chapter</h2>
          <p style={{ margin: 0, color: "#334155", fontSize: "1rem", lineHeight: 1.75 }}>
            S. Mahaboob Jilani and P. Banerji. Graphene oxide: an important derivative of graphene with Interesting electrical properties. CRC Press, Taylor and Francis
          </p>
        </div>

        {/* Conferences */}
        <div style={CARD_STYLE}>
          <h2 style={SECTION_HEADING_STYLE}>Conferences</h2>
          <ol style={{ margin: 0, paddingLeft: "1.35rem", display: "flex", flexDirection: "column", gap: "0.95rem", color: "#334155", fontSize: "1rem", lineHeight: 1.75 }}>
            {CONFERENCES.map((conf, idx) => (
              <li key={idx}>{conf}</li>
            ))}
          </ol>
        </div>

        {/* Professional Experience */}
        <div style={{ ...CARD_STYLE, borderTop: "4px solid var(--primary-maroon)" }}>
          <h2 style={SECTION_HEADING_STYLE}>Professional Experience</h2>
          <p style={{ margin: 0, color: "#334155", fontSize: "1.02rem", lineHeight: 1.8 }}>
            <strong style={{ color: "#0f172a" }}>Assistant Professor (Regular)</strong>, Department of Metallurgical &amp; Materials Engineering, RGUKT-RK Valley, Kadapa, A.P. (February 2016 - Present)
          </p>
        </div>

        {/* Teaching (2 rows × 3 cards) */}
        <div style={{ ...CARD_STYLE, marginBottom: "3rem" }}>
          <h2 style={SECTION_HEADING_STYLE}>Teaching</h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: "0.85rem" }}>
            {TEACHING_COURSES.map((course) => (
              <div
                key={course}
                style={{
                  background: "#f8fafc",
                  border: "1px solid #e2e8f0",
                  borderRadius: "12px",
                  padding: "1rem 1.15rem",
                  color: "#0f172a",
                  fontSize: "0.95rem",
                  fontWeight: 600,
                  lineHeight: 1.45,
                }}
              >
                {course}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
