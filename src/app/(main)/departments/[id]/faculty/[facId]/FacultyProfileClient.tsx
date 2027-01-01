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
    .replace(/(?:javascript|vbscript|data\s*:\s*text\/html)\s*:/gi, "")
    .replace(/<p[^>]*>\s*<a[^>]*href=["'][^"']+\.pdf[^"']*["'][^>]*>[\s\S]*?<\/a>\s*<\/p>/gi, "")
    .replace(/<a[^>]*href=["'][^"']+\.pdf[^"']*["'][^>]*>[\s\S]*?<\/a>/gi, "");
}

export default function FacultyProfileClient({ initialFaculty }: FacultyProfileClientProps) {
  const profile = initialFaculty;

  // Helper function to render a list from text area data
  const renderList = (text: string) => {
    if (!text) return null;
    const lines = text.split('\n').filter(line => line.trim() !== '');
    if (lines.length === 0) return null;
    return (
      <ul style={{ paddingLeft: "2rem", listStyleType: "disc", listStylePosition: "inside", margin: 0, fontSize: "0.95rem", color: "#334155", lineHeight: 1.65, display: "flex", flexDirection: "column", gap: "0.6rem" }}>
        {lines.map((line, idx) => (
          <li key={idx} style={{ paddingLeft: "0.25rem" }}>{line.trim().replace(/^\d+\.\s*/, '')}</li>
        ))}
      </ul>
    );
  };

  // Parse educational details into a 3-column table (Course | College/University | Year of Passing)
  const renderEducationTable = (text: string) => {
    if (!text) return null;
    const lines = text.split('\n').filter(line => line.trim() !== '');
    if (lines.length === 0) return null;

    const parsedRows = lines.map((line) => {
      const cleaned = line.trim().replace(/^\d+\.\s*/, '');
      const match = cleaned.match(/^(.+?)\s*[—–-]\s*(.+?)\s*\(([^)]+)\)\s*$/);
      if (match) {
        return { course: match[1].trim(), institution: match[2].trim(), year: match[3].trim() };
      }
      const dashParts = cleaned.split(/\s*[—–-]\s*/);
      if (dashParts.length >= 2) {
        return { course: dashParts[0].trim(), institution: dashParts.slice(1).join(' — ').trim(), year: '—' };
      }
      return null;
    });

    if (parsedRows.some((r) => r === null)) {
      return (
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
            gap: "0.75rem",
            padding: "1.25rem 1.5rem"
          }}
        >
          {lines.map((line, idx) => (
            <div
              key={idx}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "0.6rem",
                padding: "0.6rem 0.85rem",
                background: "#f8fafc",
                border: "1px solid #e2e8f0",
                borderLeft: "3px solid var(--primary-maroon)",
                borderRadius: "8px",
                fontSize: "0.9rem",
                color: "#334155",
                fontWeight: 500
              }}
            >
              <span style={{ color: "var(--primary-maroon)", fontWeight: 700 }}>•</span>
              <span>{line.trim().replace(/^\d+\.\s*/, '')}</span>
            </div>
          ))}
        </div>
      );
    }

    return (
      <div style={{ overflowX: "auto" }}>
        <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "0.92rem", textAlign: "left" }}>
          <thead>
            <tr style={{ background: "#f8fafc", borderBottom: "1px solid #e2e8f0" }}>
              <th style={{ padding: "0.75rem 1rem", fontWeight: 700, color: "#0f172a", borderRight: "1px solid #e2e8f0" }}>Course</th>
              <th style={{ padding: "0.75rem 1rem", fontWeight: 700, color: "#0f172a", borderRight: "1px solid #e2e8f0" }}>College/University</th>
              <th style={{ padding: "0.75rem 1rem", fontWeight: 700, color: "#0f172a", whiteSpace: "nowrap" }}>Year of Passing</th>
            </tr>
          </thead>
          <tbody>
            {parsedRows.map((row, idx) => row && (
              <tr key={idx} style={{ borderTop: "1px solid #e2e8f0" }}>
                <td style={{ padding: "0.75rem 1rem", color: "#334155", borderRight: "1px solid #e2e8f0", verticalAlign: "top" }}>{row.course}</td>
                <td style={{ padding: "0.75rem 1rem", color: "#334155", borderRight: "1px solid #e2e8f0", verticalAlign: "top" }}>{row.institution}</td>
                <td style={{ padding: "0.75rem 1rem", color: "#334155", whiteSpace: "nowrap", verticalAlign: "top" }}>{row.year}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  };

  const renderSection = (title: string, data: string, isEducation = false) => {
    if (!data) return null;
    return (
      <section style={{ marginBottom: "1.5rem", background: "#ffffff", border: "1px solid #e2e8f0", borderRadius: "8px", overflow: "hidden" }}>
        <div style={{ padding: "0.75rem 1.25rem", borderBottom: "1px solid #e2e8f0", background: "#ffffff" }}>
          <h4 style={{ margin: 0, color: "var(--primary-maroon)", fontSize: "1.05rem", fontWeight: 700, letterSpacing: "-0.01em" }}>
            {title}
          </h4>
        </div>
        <div style={{ padding: isEducation ? "0" : "1rem 1.25rem" }}>
          {isEducation ? renderEducationTable(data) : renderList(data)}
        </div>
      </section>
    );
  };

  return (
    <>
      {/* Bio */}
      {profile.bio && (
        <section style={{ marginBottom: "1.5rem", background: "#ffffff", border: "1px solid #e2e8f0", borderRadius: "8px", overflow: "hidden" }}>
          <div style={{ padding: "0.75rem 1.25rem", borderBottom: "1px solid #e2e8f0", background: "#ffffff" }}>
            <h4 style={{ margin: 0, color: "var(--primary-maroon)", fontSize: "1.05rem", fontWeight: 700, letterSpacing: "-0.01em" }}>
              Academic Biography
            </h4>
          </div>
          <div style={{ padding: "1rem 1.25rem" }}>
            <p style={{ fontSize: "0.95rem", color: "#334155", lineHeight: 1.7, margin: 0, textAlign: "justify" }}>
              {profile.bio}
            </p>
          </div>
        </section>
      )}

      {/* Research Areas */}
      {profile.specialization && (
        <section style={{ marginBottom: "1.5rem", background: "#ffffff", border: "1px solid #e2e8f0", borderRadius: "8px", overflow: "hidden" }}>
          <div style={{ padding: "0.75rem 1.25rem", borderBottom: "1px solid #e2e8f0", background: "#ffffff" }}>
            <h4 style={{ margin: 0, color: "var(--primary-maroon)", fontSize: "1.05rem", fontWeight: 700, letterSpacing: "-0.01em" }}>
              Specialization & Research Domains
            </h4>
          </div>
          <div style={{ padding: "1rem 1.25rem", display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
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

      {/* Profile Links & Joining Info */}
      {(() => {
        const p = profile as any;
        const suffix = p.id && p.id.includes("-") ? p.id.split("-").pop() : "";
        const empId = p.employeeId || (/^\d+$/.test(String(suffix || "")) ? suffix : "");
        const hasLinks = true;
        return (
          <section style={{ marginBottom: "1.5rem", background: "#ffffff", border: "1px solid #e2e8f0", borderRadius: "10px", padding: "1.15rem 1.35rem", display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: "1rem" }}>
            <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "0.85rem" }}>
              <div style={{ fontSize: "0.88rem", color: "var(--primary-maroon)", background: "#fdf2f4", border: "1px solid #f9d5dc", padding: "0.3rem 0.75rem", borderRadius: "6px", fontWeight: 700 }}>
                Employee ID: {empId || "-"}
              </div>
              {p.dateOfJoin && (
                <div style={{ fontSize: "0.9rem", color: "#334155" }}>
                  <strong style={{ color: "var(--primary-dark)" }}>Date of Join:</strong> {p.dateOfJoin}
                </div>
              )}
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
              {p.linkedin && (
                <a href={p.linkedin} target="_blank" rel="noopener noreferrer" style={{ display: "inline-flex", alignItems: "center", gap: "0.4rem", padding: "0.4rem 0.75rem", borderRadius: "6px", background: "#f8fafc", color: "#334155", border: "1px solid #e2e8f0", fontSize: "0.84rem", fontWeight: 600, textDecoration: "none" }}>
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="#0a66c2"><path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z"/></svg>
                  LinkedIn
                </a>
              )}
              {p.github && (
                <a href={p.github} target="_blank" rel="noopener noreferrer" style={{ display: "inline-flex", alignItems: "center", gap: "0.4rem", padding: "0.4rem 0.75rem", borderRadius: "6px", background: "#f8fafc", color: "#334155", border: "1px solid #e2e8f0", fontSize: "0.84rem", fontWeight: 600, textDecoration: "none" }}>
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="#181717"><path d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2z"/></svg>
                  GitHub
                </a>
              )}
              {p.orcid && (
                <a href={p.orcid} target="_blank" rel="noopener noreferrer" style={{ display: "inline-flex", alignItems: "center", gap: "0.4rem", padding: "0.4rem 0.75rem", borderRadius: "6px", background: "#f8fafc", color: "#334155", border: "1px solid #e2e8f0", fontSize: "0.84rem", fontWeight: 600, textDecoration: "none" }}>
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="#a6ce39"><path d="M12 0C5.372 0 0 5.372 0 12s5.372 12 12 12 12-5.372 12-12S18.628 0 12 0zM7.369 4.378c.525 0 .947.431.947.947s-.422.947-.947.947a.95.95 0 0 1-.947-.947c0-.525.422-.947.947-.947zm-.722 3.038h1.444v10.041H6.647V7.416zm3.562 0h3.9c3.712 0 5.344 2.653 5.344 5.025 0 2.578-2.016 5.025-5.325 5.025h-3.919V7.416zm1.444 1.303v7.444h2.297c3.272 0 4.022-2.484 4.022-3.722 0-2.016-1.284-3.722-4.097-3.722h-2.222z"/></svg>
                  ORCID
                </a>
              )}
              {p.googleScholar && (
                <a href={p.googleScholar} target="_blank" rel="noopener noreferrer" style={{ display: "inline-flex", alignItems: "center", gap: "0.4rem", padding: "0.4rem 0.75rem", borderRadius: "6px", background: "#f8fafc", color: "#334155", border: "1px solid #e2e8f0", fontSize: "0.84rem", fontWeight: 600, textDecoration: "none" }}>
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="#4285f4"><path d="M5.242 13.769L0 9.5 12 0l12 9.5-5.242 4.269C17.548 11.249 14.978 9.5 12 9.5c-2.977 0-5.548 1.748-6.758 4.269zM12 10a7 7 0 1 0 0 14 7 7 0 0 0 0-14z"/></svg>
                  Google Scholar
                </a>
              )}
              {p.pdfUrl && (
                <a href={p.pdfUrl} target="_blank" rel="noopener noreferrer" style={{ display: "inline-flex", alignItems: "center", gap: "0.4rem", padding: "0.4rem 0.75rem", borderRadius: "6px", background: "#f8fafc", color: "var(--primary-maroon)", border: "1px solid #e2e8f0", fontSize: "0.84rem", fontWeight: 600, textDecoration: "none" }}>
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>
                  Profile PDF
                </a>
              )}
            </div>
          </section>
        );
      })()}

      {/* Structured Fields */}
      {renderSection("Education", profile.educationDetails, true)}
      {renderSection("Teaching Experience", profile.teachingExperience)}
      {renderSection("Research Experience & Areas", profile.researchExperience)}

      {/* Legacy or custom HTML */}
      {profile.extendedBioHtml && (
        <>
          <style>{`
            .faculty-extended-bio h4 {
              margin: 0;
              padding: 0.75rem 1.25rem;
              color: var(--primary-maroon);
              font-size: 1.05rem;
              font-weight: 700;
              background: #ffffff;
              border: 1px solid #e2e8f0;
              border-bottom: none;
              border-radius: 8px 8px 0 0;
              letter-spacing: -0.01em;
            }
            .faculty-extended-bio h4 + ul,
            .faculty-extended-bio h4 + p,
            .faculty-extended-bio h4 + div {
              margin: 0 0 1.5rem 0 !important;
              padding: 1rem 1.25rem 1rem 2.25rem !important;
              background: #ffffff;
              border: 1px solid #e2e8f0;
              border-radius: 0 0 8px 8px;
              color: #334155;
              font-size: 0.95rem;
              line-height: 1.65;
            }
            .faculty-extended-bio h4 + p,
            .faculty-extended-bio h4 + div {
              padding-left: 1.25rem;
            }
            .faculty-extended-bio ul li {
              margin-bottom: 0.5rem;
            }
            .faculty-extended-bio ul li:last-child {
              margin-bottom: 0;
            }
          `}</style>
          <div 
            className="faculty-extended-bio"
            style={{ 
              marginTop: "0.5rem",
              marginBottom: "1.5rem",
              color: "#334155",
              lineHeight: 1.65,
              fontSize: "0.95rem"
            }}
            dangerouslySetInnerHTML={{ __html: sanitizeHtml(profile.extendedBioHtml) }} 
          />
        </>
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
            if (pipeLines.length >= 2 && pipeLines.every((l: string) => l.includes("→") || l.includes("-->"))) {
            const roleRows = pipeLines.map((l: string) => {
              const parts = l.split(/\s*(?:→|-->)\s*/);
              return { role: parts[0]?.trim() || "", period: parts.slice(1).join(" — ").trim() };
            });
            return (
              <div key={section.id || section.title || "section"} style={{ marginBottom: "1.5rem", background: "#ffffff", border: "1px solid #e2e8f0", borderRadius: "10px", overflow: "hidden" }}>
                <div style={{ padding: "0.75rem 1.25rem", borderBottom: "1px solid #e2e8f0", fontWeight: 700, color: "var(--primary-maroon)", fontSize: "1.05rem" }}>
                  {section.title || "Additional Information"}
                </div>
                <div style={{ padding: "0.5rem 1.25rem" }}>
                  {roleRows.map((item: { role: string; period: string }, rIdx: number) => (
                    <div
                      key={rIdx}
                      style={{
                        display: "flex",
                        flexWrap: "wrap",
                        alignItems: "center",
                        justifyContent: "space-between",
                        gap: "0.5rem 1rem",
                        padding: "0.7rem 0",
                        borderTop: rIdx > 0 ? "1px solid #f1f5f9" : "none"
                      }}
                    >
                      <span style={{ fontWeight: 600, color: "#0f172a", fontSize: "0.94rem" }}>{item.role}</span>
                      <span style={{ fontSize: "0.82rem", fontWeight: 600, color: "var(--primary-maroon)", background: "#fdf2f4", border: "1px solid #f9d5dc", padding: "0.2rem 0.65rem", borderRadius: "999px", whiteSpace: "nowrap" }}>
                        {item.period}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            );
          }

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

          const contentStr = section.content || "";
          const pipeLines = contentStr.split("\n").map((l: string) => l.trim()).filter(Boolean);
          if (pipeLines.length >= 2 && pipeLines.every((l: string) => l.includes("|"))) {
            const headers = pipeLines[0].split("|").map((c: string) => c.trim());
            const bodyRows = pipeLines.slice(1).map((l: string) => l.split("|").map((c: string) => c.trim()));
            if (pipeLines.length >= 2 && pipeLines.every((l: string) => l.includes("→") || l.includes("-->"))) {
            const roleRows = pipeLines.map((l: string) => {
              const parts = l.split(/\s*(?:→|-->)\s*/);
              return { role: parts[0]?.trim() || "", period: parts.slice(1).join(" — ").trim() };
            });
            return (
              <div key={section.id || section.title || "section"} style={{ marginBottom: "1.5rem", background: "#ffffff", border: "1px solid #e2e8f0", borderRadius: "10px", overflow: "hidden" }}>
                <div style={{ padding: "0.75rem 1.25rem", borderBottom: "1px solid #e2e8f0", fontWeight: 700, color: "var(--primary-maroon)", fontSize: "1.05rem" }}>
                  {section.title || "Additional Information"}
                </div>
                <div style={{ padding: "0.5rem 1.25rem" }}>
                  {roleRows.map((item: { role: string; period: string }, rIdx: number) => (
                    <div
                      key={rIdx}
                      style={{
                        display: "flex",
                        flexWrap: "wrap",
                        alignItems: "center",
                        justifyContent: "space-between",
                        gap: "0.5rem 1rem",
                        padding: "0.7rem 0",
                        borderTop: rIdx > 0 ? "1px solid #f1f5f9" : "none"
                      }}
                    >
                      <span style={{ fontWeight: 600, color: "#0f172a", fontSize: "0.94rem" }}>{item.role}</span>
                      <span style={{ fontSize: "0.82rem", fontWeight: 600, color: "var(--primary-maroon)", background: "#fdf2f4", border: "1px solid #f9d5dc", padding: "0.2rem 0.65rem", borderRadius: "999px", whiteSpace: "nowrap" }}>
                        {item.period}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            );
          }

          return (
              <div key={section.id || section.title || "section"} style={{ marginBottom: "1.5rem", background: "#ffffff", border: "1px solid #e2e8f0", borderRadius: "10px", overflow: "hidden" }}>
                <div style={{ padding: "0.75rem 1.25rem", borderBottom: "1px solid #e2e8f0", fontWeight: 700, color: "var(--primary-maroon)", fontSize: "1.05rem" }}>
                  {section.title || "Additional Information"}
                </div>
                <div style={{ overflowX: "auto" }}>
                  <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "0.92rem", textAlign: "left" }}>
                    <thead>
                      <tr style={{ background: "#f8fafc", borderBottom: "1px solid #e2e8f0" }}>
                        {headers.map((h: string, hIdx: number) => (
                          <th key={hIdx} style={{ padding: "0.75rem 1rem", fontWeight: 700, color: "#0f172a" }}>{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {bodyRows.map((row: string[], rIdx: number) => (
                        <tr key={rIdx} style={{ borderTop: "1px solid #f1f5f9" }}>
                          {headers.map((_: string, cIdx: number) => (
                            <td key={cIdx} style={{ padding: "0.75rem 1rem", color: "#334155", verticalAlign: "top" }}>{row[cIdx] || ""}</td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            );
          }

          if (pipeLines.length >= 2 && pipeLines.every((l: string) => l.includes("→") || l.includes("-->"))) {
            const roleRows = pipeLines.map((l: string) => {
              const parts = l.split(/\s*(?:→|-->)\s*/);
              return { role: parts[0]?.trim() || "", period: parts.slice(1).join(" — ").trim() };
            });
            return (
              <div key={section.id || section.title || "section"} style={{ marginBottom: "1.5rem", background: "#ffffff", border: "1px solid #e2e8f0", borderRadius: "10px", overflow: "hidden" }}>
                <div style={{ padding: "0.75rem 1.25rem", borderBottom: "1px solid #e2e8f0", fontWeight: 700, color: "var(--primary-maroon)", fontSize: "1.05rem" }}>
                  {section.title || "Additional Information"}
                </div>
                <div style={{ padding: "0.5rem 1.25rem" }}>
                  {roleRows.map((item: { role: string; period: string }, rIdx: number) => (
                    <div
                      key={rIdx}
                      style={{
                        display: "flex",
                        flexWrap: "wrap",
                        alignItems: "center",
                        justifyContent: "space-between",
                        gap: "0.5rem 1rem",
                        padding: "0.7rem 0",
                        borderTop: rIdx > 0 ? "1px solid #f1f5f9" : "none"
                      }}
                    >
                      <span style={{ fontWeight: 600, color: "#0f172a", fontSize: "0.94rem" }}>{item.role}</span>
                      <span style={{ fontSize: "0.82rem", fontWeight: 600, color: "var(--primary-maroon)", background: "#fdf2f4", border: "1px solid #f9d5dc", padding: "0.2rem 0.65rem", borderRadius: "999px", whiteSpace: "nowrap" }}>
                        {item.period}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            );
          }

          return (
            <React.Fragment key={section.id || section.title || "section"}>
              {renderSection(section.title || "Additional Information", contentStr)}
            </React.Fragment>
          );
        })}

    </>
  );
}
