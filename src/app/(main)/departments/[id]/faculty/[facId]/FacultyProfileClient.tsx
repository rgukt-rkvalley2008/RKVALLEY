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

  // Parse "Course — College/University (Year)" into table rows
  const parseEducationRows = (text: string) => {
    const lines = text.split('\n').map(l => l.trim()).filter(Boolean);
    return lines.map((line) => {
      const yearMatch = line.match(/\(([^)]+)\)\s*$/);
      const year = yearMatch ? yearMatch[1].trim() : "";
      const withoutYear = yearMatch ? line.slice(0, yearMatch.index).trim() : line;
      const parts = withoutYear.split(/\s*[—–-]{1,2}\s+/);
      const course = parts[0]?.trim() || withoutYear;
      const college = parts.slice(1).join(" — ").trim();
      return { course, college, year };
    });
  };

  const sectionBoxStyle: React.CSSProperties = {
    border: "1px solid #cbd5e1",
    background: "#ffffff",
    marginBottom: "1.5rem"
  };

  const sectionHeaderStyle: React.CSSProperties = {
    padding: "0.75rem 1.25rem",
    borderBottom: "1px solid #cbd5e1",
    color: "var(--primary-maroon)",
    fontSize: "1.05rem",
    fontWeight: 700,
    background: "#ffffff"
  };

  // Helper function to render a list from text area data
  const renderList = (text: string) => {
    if (!text) return null;
    const lines = text.split('\n').filter(line => line.trim() !== '');
    if (lines.length === 0) return null;
    return (
      <ul style={{ paddingLeft: "1.25rem", margin: 0, fontSize: "0.95rem", color: "#1e293b", lineHeight: 1.65, display: "flex", flexDirection: "column", gap: "0.5rem" }}>
        {lines.map((line, idx) => (
          <li key={idx} style={{ paddingLeft: "0.25rem" }}>{line.trim().replace(/^\d+\.\s*/, '')}</li>
        ))}
      </ul>
    );
  };

  const renderSection = (title: string, data: string) => {
    if (!data) return null;
    return (
      <section style={sectionBoxStyle}>
        <div style={sectionHeaderStyle}>{title}</div>
        <div style={{ padding: "1rem 1.25rem" }}>
          {renderList(data)}
        </div>
      </section>
    );
  };

  const renderEducationSection = (data: string) => {
    if (!data) return null;
    const rows = parseEducationRows(data);
    if (rows.length === 0) return null;
    return (
      <section style={sectionBoxStyle}>
        <div style={sectionHeaderStyle}>Education</div>
        <div style={{ padding: "1rem 1.25rem", overflowX: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "0.92rem", border: "1px solid #cbd5e1" }}>
            <thead>
              <tr style={{ background: "#ffffff", borderBottom: "1px solid #cbd5e1" }}>
                <th style={{ padding: "0.7rem 0.9rem", fontWeight: 700, color: "#0f172a", textAlign: "center", borderRight: "1px solid #cbd5e1" }}>Course</th>
                <th style={{ padding: "0.7rem 0.9rem", fontWeight: 700, color: "#0f172a", textAlign: "center", borderRight: "1px solid #cbd5e1" }}>College/University</th>
                <th style={{ padding: "0.7rem 0.9rem", fontWeight: 700, color: "#0f172a", textAlign: "center", whiteSpace: "nowrap" }}>Year of Passing</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row, idx) => (
                <tr key={idx} style={{ borderTop: "1px solid #cbd5e1" }}>
                  <td style={{ padding: "0.65rem 0.9rem", color: "#1e293b", borderRight: "1px solid #cbd5e1" }}>{row.course}</td>
                  <td style={{ padding: "0.65rem 0.9rem", color: "#1e293b", borderRight: "1px solid #cbd5e1" }}>{row.college || "-"}</td>
                  <td style={{ padding: "0.65rem 0.9rem", color: "#1e293b", whiteSpace: "nowrap" }}>{row.year || "-"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    );
  };

  return (
    <>
      {/* Bio */}
      {profile.bio && (
        <section style={sectionBoxStyle}>
          <div style={sectionHeaderStyle}>Academic Biography</div>
          <div style={{ padding: "1rem 1.25rem" }}>
            <p style={{ fontSize: "0.95rem", color: "#1e293b", lineHeight: 1.7, margin: 0, textAlign: "justify" }}>
              {profile.bio}
            </p>
          </div>
        </section>
      )}

      {/* Research Areas */}
      {profile.specialization && (
        <section style={sectionBoxStyle}>
          <div style={sectionHeaderStyle}>Specialization &amp; Research Domains</div>
          <div style={{ padding: "1rem 1.25rem", display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
            {profile.specialization.split(',').map((area: string, idx: number) => (
              <span
                key={idx}
                style={{
                  background: "#f8fafc",
                  color: "#1e293b",
                  fontSize: "0.85rem",
                  padding: "0.35rem 0.75rem",
                  borderRadius: "4px",
                  fontWeight: 600,
                  border: "1px solid #cbd5e1"
                }}
              >
                {area.trim()}
              </span>
            ))}
          </div>
        </section>
      )}

      {/* Structured Fields */}
      {renderEducationSection(profile.educationDetails)}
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
