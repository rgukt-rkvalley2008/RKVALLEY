import React from "react";
import { notFound } from "next/navigation";
import Link from "next/link";
import { RGUKT_DATA } from "@/data/rguktData";
import { collection, doc, getDoc, getDocs } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { getDepartmentFaculty, cseHodProfile, FacultyProfile } from "@/data/facultyData";
import { DEPARTMENT_SECTIONS } from "@/data/departmentSections";
import FacultyProfileClient from "./FacultyProfileClient";
import { ArrowRight } from "lucide-react";

export const dynamic = "force-dynamic";
export const revalidate = 0;
interface FacultyProfilePageProps {
  params: Promise<{ id: string; facId: string }>;
}

export default async function FacultyProfilePage({ params }: FacultyProfilePageProps) {
  const { id, facId } = await params;
  
  const targetId = id.toLowerCase();
  const dept = RGUKT_DATA.departments.find(
    (d) => d.id.toLowerCase() === targetId || 
           (targetId === "civil" && d.id === "ce") || 
           (targetId === "ce" && d.id === "civil")
  );
  if (!dept) return notFound();

  let facultyList = getDepartmentFaculty(dept);
  try {
    const snap = await getDocs(collection(db, "faculty"));
    if (!snap.empty) {
      const firestoreList = snap.docs.map((d) => ({ id: d.id, ...d.data() } as FacultyProfile));
      facultyList = [...firestoreList, ...facultyList];
    }
  } catch {}
  const rawId = decodeURIComponent(facId).toLowerCase().trim();
  const normalizedFacId = rawId.replace(/\s+/g, '-');
  
  let faculty = facultyList.find((f) => {
    const fid = f.id.toLowerCase();
    return fid === rawId || 
           fid === normalizedFacId || 
           fid === facId.toLowerCase() ||
           fid.replace(/-/g, '') === normalizedFacId.replace(/-/g, '') ||
           (f.originalId && (f.originalId.toLowerCase() === rawId || f.originalId.toLowerCase() === normalizedFacId)) ||
           fid.endsWith(rawId) || rawId.endsWith(fid) ||
           (fid.includes('durga') && (rawId.includes('durga') || rawId.includes('kishore'))) ||
           (fid.includes('roger') && (rawId.includes('roger') || rawId.includes('binny')));
  });

  // Ultimate fallback for Durga Kishore Reddy if matched by name or partial id
  if (!faculty && (rawId.includes('durga') || rawId.includes('kishore'))) {
    const ceDept = RGUKT_DATA.departments.find((d) => d.id === 'ce' || d.id === 'civil');
    if (ceDept) {
      faculty = getDepartmentFaculty(ceDept).find((f) => f.id === 'fac-durga-kishore');
    }
  }

  // Ultimate fallback for Roger Binny if matched by name or partial id
  if (!faculty && (rawId.includes('roger') || rawId.includes('binny'))) {
    const bioDept = RGUKT_DATA.departments.find((d) => d.id === 'bio');
    if (bioDept) {
      faculty = getDepartmentFaculty(bioDept).find((f) => f.id === 'fac-dr-roger-binny');
    }
  }
  
  if (!faculty && targetId === 'cse' && rawId === 'fac-hod') {
    faculty = cseHodProfile;
  }

  if (!faculty) return notFound();

  return (
    <div className="container" style={{ padding: "3rem 1rem", minHeight: "80vh" }}>
      <div style={{ width: "100%", margin: "0 auto" }}>
        {/* Profile Content (Director Profile Layout) */}
        <div style={{ background: "transparent", padding: "0" }}>
          {/* Header Section */}
          <div style={{ marginBottom: "2rem" }}>
            <h2 style={{ color: "var(--primary-dark)", marginBottom: "0.1rem", fontSize: "2rem", fontWeight: 800, letterSpacing: "-0.5px" }}>
              {faculty.name}
            </h2>
            <p style={{ color: "#64748b", fontSize: "0.95rem", fontWeight: 600, marginBottom: "1rem" }}>
              {faculty.qualification}{faculty.almaMater ? ` • ${faculty.almaMater}` : ""}
            </p>

            <div style={{ display: "inline-block", background: "#f8fafc", padding: "0.5rem 1rem", borderRadius: "8px", borderLeft: "4px solid var(--primary-maroon)" }}>
              <div style={{ color: "var(--primary-maroon)", fontSize: "0.95rem", fontWeight: 700, marginBottom: "0.15rem", textTransform: "uppercase", letterSpacing: "0.5px" }}>
                {faculty.isHod ? "Head of the Department" : faculty.designation}
              </div>
              <div style={{ color: "#475569", fontSize: "0.85rem" }}>
                Department of {dept.name}
              </div>
            </div>

            <hr style={{ border: "none", borderTop: "1px solid #e2e8f0", marginTop: "2rem" }} />
          </div>

          {/* About & Profile Section */}
          <div style={{ marginBottom: "3rem", position: "relative" }}>
            <div style={{ display: "block" }}>
              <div style={{ float: "right", marginLeft: "2rem", marginBottom: "1rem", width: "250px", display: "flex", flexDirection: "column", alignItems: "flex-end" }}>
                {faculty.image ? (
                  <img
                    src={faculty.image}
                    alt={faculty.name}
                    style={{ width: "100%", height: "auto", borderRadius: "12px", objectFit: "cover", boxShadow: "0 4px 15px rgba(0,0,0,0.1)", marginBottom: "0.75rem" }}
                  />
                ) : (
                  <div
                    style={{
                      width: "100%",
                      height: "280px",
                      borderRadius: "12px",
                      background: "#f8fafc",
                      border: "1px solid #e2e8f0",
                      color: "#64748b",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      marginBottom: "0.75rem"
                    }}
                  >
                    <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                      <circle cx="12" cy="7" r="4"></circle>
                    </svg>
                  </div>
                )}
                {(() => {
                  const pdfMatch = faculty.extendedBioHtml?.match(/href=["']([^"']+\.pdf[^"']*)["']/i);
                  const rawPdfUrl = (faculty as any).pdfLink || (pdfMatch ? pdfMatch[1] : null);
                  if (!rawPdfUrl) return null;
                  const pdfUrl = rawPdfUrl.startsWith("http") && !rawPdfUrl.includes("?") ? `${rawPdfUrl}?open=1` : rawPdfUrl;
                  return (
                    <a
                      href={pdfUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{ color: "var(--accent-royal)", fontWeight: 700, fontSize: "0.9rem", textDecoration: "none", marginTop: "0.25rem" }}
                    >
                      Click here for full PDF profile ↗
                    </a>
                  );
                })()}
              </div>

              {/* Dynamic Detailed Profile Rendered on Client */}
              <FacultyProfileClient initialFaculty={faculty} />
            </div>
            <div style={{ clear: "both" }}></div>
          </div>

          {/* Contact & Quick Details */}
          <div style={{ marginBottom: "3rem" }}>
            <h3 style={{ color: "var(--primary-dark)", marginBottom: "1.5rem", fontSize: "1.5rem", fontWeight: 700 }}>
              Contact &amp; Office Details
            </h3>
            <div style={{ maxWidth: "560px", background: "#fff", borderRadius: "12px", border: "1px solid #e2e8f0", boxShadow: "0 4px 6px -1px rgba(0,0,0,0.05)", overflow: "hidden" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "1rem", padding: "1.1rem 1.5rem", borderBottom: "1px solid #f1f5f9" }}>
                <div style={{ color: "#64748b", fontWeight: 600, fontSize: "0.85rem", textTransform: "uppercase", letterSpacing: "0.5px" }}>Official Email</div>
                <div style={{ color: "var(--primary-maroon)", fontWeight: 700, fontSize: "0.95rem", textAlign: "right" }}>
                  <a href={`mailto:${faculty.email}`} style={{ textDecoration: "none", color: "inherit" }}>
                    {faculty.email}
                  </a>
                </div>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "1rem", padding: "1.1rem 1.5rem", borderBottom: "1px solid #f1f5f9" }}>
                <div style={{ color: "#64748b", fontWeight: 600, fontSize: "0.85rem", textTransform: "uppercase", letterSpacing: "0.5px" }}>Office / Cabin</div>
                <div style={{ color: "#0f172a", fontWeight: 600, fontSize: "0.95rem", textAlign: "right" }}>{faculty.cabin}</div>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "1rem", padding: "1.1rem 1.5rem", borderBottom: "1px solid #f1f5f9" }}>
                <div style={{ color: "#64748b", fontWeight: 600, fontSize: "0.85rem", textTransform: "uppercase", letterSpacing: "0.5px" }}>Research Publications</div>
                <div style={{ color: "#0f172a", fontWeight: 600, fontSize: "0.95rem", textAlign: "right" }}>{faculty.publicationsCount}+ Scopus / SCI Papers</div>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "1rem", padding: "1.1rem 1.5rem" }}>
                <div style={{ color: "#64748b", fontWeight: 600, fontSize: "0.85rem", textTransform: "uppercase", letterSpacing: "0.5px" }}>Consultation Hours</div>
                <div style={{ color: "#0f172a", fontWeight: 600, fontSize: "0.95rem", textAlign: "right" }}>{faculty.officeHours}</div>
              </div>
            </div>
          </div>

          {/* Actions */}
          <style>{`
            .faculty-btn-secondary {
              transition: all 0.2s ease;
            }
            .faculty-btn-secondary:hover {
              background: #f8fafc !important;
              border-color: #cbd5e1 !important;
              transform: translateY(-1px);
            }
            .faculty-btn-primary {
              transition: all 0.2s ease;
            }
            .faculty-btn-primary:hover {
              filter: brightness(1.12);
              transform: translateY(-1px);
              box-shadow: 0 4px 12px rgba(90, 0, 18, 0.2);
            }
            .faculty-btn-primary svg {
              transition: transform 0.2s ease;
            }
            .faculty-btn-primary:hover svg {
              transform: translateX(3px);
            }
          `}</style>
          <div style={{ display: "flex", justifyContent: "flex-end", gap: "0.75rem", borderTop: "1px solid #e2e8f0", paddingTop: "1.25rem" }}>
            <Link
              href={`/departments/${dept.id}`}
              className="faculty-btn-secondary"
              style={{
                fontSize: "0.875rem",
                fontWeight: 500,
                padding: "0.5rem 1rem",
                borderRadius: "6px",
                border: "1px solid #e2e8f0",
                background: "#ffffff",
                color: "#334155",
                textDecoration: "none"
              }}
            >
              Back to Department
            </Link>
            <a
              href={`mailto:${faculty.email}?subject=Inquiry from RGUKT RK Valley Portal`}
              className="faculty-btn-primary"
              style={{
                fontSize: "0.875rem",
                fontWeight: 500,
                padding: "0.5rem 1rem",
                borderRadius: "6px",
                border: "1px solid var(--primary-maroon)",
                background: "var(--primary-maroon)",
                color: "#ffffff",
                textDecoration: "none",
                display: "inline-flex",
                alignItems: "center",
                gap: "0.4rem"
              }}
            >
              Send Email to Faculty <ArrowRight size={15} />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
