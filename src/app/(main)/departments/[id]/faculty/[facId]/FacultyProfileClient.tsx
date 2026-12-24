"use client";

import React from "react";
import type { CustomFacultySection } from "@/data/facultyData";

interface FacultyProfileClientProps {
  initialFaculty: any;
}

function sanitizeHtml(html: string): string {
  return html
    .replace(/<(script|iframe|object|embed|style|form|svg|math)[^>]*>[\s\S]*?<\/\1>/gi, "")
    .replace(/<(script|iframe|object|embed|meta|link|base|svg|math)[^>]*\/?>/gi, "")
    .replace(/\son[a-z]+\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+)/gi, "")
    .replace(/(?:javascript|vbscript|data\s*:\s*text\/html)\s*:/gi, "");
}

export default function FacultyProfileClient({ initialFaculty }: FacultyProfileClientProps) {
  const profile = initialFaculty;

  // Helper function to render a list from text area data
  const renderList = (text: string) => {
    if (!text) return null;
    const lines = text.split('\n').filter(line => line.trim() !== '');
    if (lines.length === 0) return null;
    return (
      <ul style={{ paddingLeft: "1.25rem", margin: 0, fontSize: "0.95rem", color: "#334155", lineHeight: 1.65, display: "flex", flexDirection: "column", gap: "0.6rem" }}>
        {lines.map((line, idx) => (
          <li key={idx} style={{ paddingLeft: "0.25rem" }}>{line.trim().replace(/^\d+\.\s*/, '')}</li>
        ))}
      </ul>
    );
  };

  const renderSection = (title: string, data: string) => {
    if (!data) return null;
    return (
      <section style={{ marginBottom: "2rem" }}>
        <h4 style={{ color: "var(--primary-dark)", fontSize: "1.05rem", fontWeight: 700, marginBottom: "0.85rem", paddingBottom: "0.4rem", borderBottom: "1px solid #e2e8f0", letterSpacing: "-0.01em" }}>
          {title}
        </h4>
        {renderList(data)}
      </section>
    );
  };

  return (
    <>
      {/* Bio */}
      {profile.bio && (
        <section style={{ marginBottom: "2rem" }}>
          <h4 style={{ color: "var(--primary-dark)", fontSize: "1.05rem", fontWeight: 700, marginBottom: "0.85rem", paddingBottom: "0.4rem", borderBottom: "1px solid #e2e8f0", letterSpacing: "-0.01em" }}>
            Academic Biography
          </h4>
          <p style={{ fontSize: "0.95rem", color: "#334155", lineHeight: 1.7, margin: 0, textAlign: "justify" }}>
            {profile.bio}
          </p>
        </section>
      )}

      {/* Research Areas */}
      {profile.specialization && (
        <section style={{ marginBottom: "2rem" }}>
          <h4 style={{ color: "var(--primary-dark)", fontSize: "1.05rem", fontWeight: 700, marginBottom: "0.85rem", paddingBottom: "0.4rem", borderBottom: "1px solid #e2e8f0", letterSpacing: "-0.01em" }}>
            Specialization & Research Domains
          </h4>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
            {profile.specialization.split(',').map((area: string, idx: number) => (
              <span
                key={idx}
                style={{
                  background: "#f8fafc",
                  color: "#334155",
                  fontSize: "0.85rem",
                  padding: "0.35rem 0.75rem",
                  borderRadius: "6px",
                  fontWeight: 600,
                  border: "1px solid #e2e8f0"
                }}
              >
                {area.trim()}
              </span>
            ))}
          </div>
        </section>
      )}

      {/* Structured Fields */}
      {renderSection("Educational Details", profile.educationDetails)}
      {renderSection("Teaching Experience", profile.teachingExperience)}
      {renderSection("Research Experience & Areas", profile.researchExperience)}

      {/* Legacy or custom HTML */}
      {profile.extendedBioHtml && (
        <div 
          className="faculty-extended-bio"
          style={{ 
            marginTop: "2rem",
            color: "#334155",
            lineHeight: 1.6,
            fontSize: "0.95rem"
          }}
          dangerouslySetInnerHTML={{ __html: sanitizeHtml(profile.extendedBioHtml) }} 
        />
      )}
      
      {/* Publications */}
      {renderSection("Books Published", profile.booksPublished)}
      {renderSection("Journal Papers Published", profile.journalPapers)}
      {renderSection("Conference / Seminar Papers", profile.conferencePapers)}

      {/* Events & Awards */}
      {renderSection("Workshops / Conferences Attended", profile.workshopsAttended)}
      {renderSection("Refresher Courses / Faculty Development Programs", profile.refresherCourses)}
      {renderSection("Scholarships, Awards & Achievements", profile.scholarshipsAwards)}
      
      {/* Administration */}
      {renderSection("Administrative Positions Held", profile.administrativePositions)}
      {renderSection("Committee Memberships", profile.committeeMemberships)}

      {/* Custom Sections & Tables */}
      {Array.isArray(profile.customSections) &&
        (profile.customSections as CustomFacultySection[]).map((section: CustomFacultySection) => {
          if (section.type === "table") {
            const cols: string[] = section.columns || [];
            const rows: string[][] = section.rows || [];
            if (cols.length === 0 && rows.length === 0) return null;
            return (
              <div key={section.id} style={{ marginTop: "2rem" }}>
                {section.title?.trim() && (
                  <h3 style={{ color: "var(--primary-dark)", fontSize: "1.15rem", marginBottom: "0.75rem", fontWeight: 700 }}>
                    {section.title}
                  </h3>
                )}
                <div style={{ overflowX: "auto", borderRadius: "10px", border: "1px solid #e2e8f0" }}>
                  <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "0.9rem", textAlign: "left" }}>
                    <thead>
                      <tr style={{ background: "#f8fafc", borderBottom: "1px solid #e2e8f0" }}>
                        {cols.map((col, cIdx) => (
                          <th
                            key={cIdx}
                            style={{
                              padding: "0.75rem 1rem",
                              fontWeight: 700,
                              color: "var(--primary-dark)",
                              whiteSpace: "nowrap"
                            }}
                          >
                            {col}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {rows.map((row, rIdx) => (
                        <tr key={rIdx} style={{ borderTop: rIdx > 0 ? "1px solid #f1f5f9" : "none" }}>
                          {cols.map((_, cIdx) => (
                            <td key={cIdx} style={{ padding: "0.7rem 1rem", color: "#334155", verticalAlign: "top" }}>
                              {row[cIdx] || ""}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            );
          }

          return (
            <React.Fragment key={section.id}>
              {renderSection(section.title || "Additional Information", section.content || "")}
            </React.Fragment>
          );
        })}

    </>
  );
}
