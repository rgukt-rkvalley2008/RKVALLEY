import React from "react";
import { notFound } from "next/navigation";
import Link from "next/link";
import { RGUKT_DATA } from "@/data/rguktData";
import { getDepartmentFaculty, cseHodProfile } from "@/data/facultyData";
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

  const facultyList = getDepartmentFaculty(dept);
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
        {/* Breadcrumb Navigation */}
        <div style={{ marginBottom: "2rem", fontSize: "0.9rem" }}>
          <Link href="/departments" style={{ color: "#64748b", textDecoration: "none" }}>Departments</Link>
          <span style={{ margin: "0 0.5rem", color: "#cbd5e1" }}>/</span>
          <Link href={`/departments/${dept.id}`} style={{ color: "#64748b", textDecoration: "none" }}>{dept.name}</Link>
          <span style={{ margin: "0 0.5rem", color: "#cbd5e1" }}>/</span>
          <span style={{ color: "var(--primary-dark)", fontWeight: 600 }}>{faculty.name}</span>
        </div>

        {/* Profile Card */}
        <div
          style={{
            background: "#ffffff",
            borderRadius: "10px",
            boxShadow: "0 1px 3px rgba(0, 0, 0, 0.04)",
            border: "1px solid #e2e8f0",
            overflow: "hidden"
          }}
        >
          {/* Header Section */}
          <div
            style={{
              background: "#ffffff",
              color: "#0f172a",
              padding: "2rem",
              display: "flex",
              alignItems: "center",
              gap: "1.5rem",
              flexWrap: "wrap",
              borderBottom: "1px solid #e2e8f0"
            }}
          >
            {/* Avatar */}
            <div
              style={{
                width: "112px",
                height: "144px",
                borderRadius: "8px",
                border: "1px solid #e2e8f0",
                background: faculty.image ? `url(${faculty.image}) center top / cover no-repeat` : "#f8fafc",
                color: "#64748b",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "2.5rem",
                flexShrink: 0
              }}
            >
              {!faculty.image && (
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                  <circle cx="12" cy="7" r="4"></circle>
                </svg>
              )}
            </div>

            <div style={{ flex: 1, minWidth: "260px" }}>
              <span
                style={{
                  background: "#f1f5f9",
                  color: "#334155",
                  border: "1px solid #e2e8f0",
                  fontSize: "0.75rem",
                  fontWeight: 600,
                  padding: "0.25rem 0.65rem",
                  borderRadius: "6px",
                  letterSpacing: "0.04em",
                  textTransform: "uppercase",
                  display: "inline-block",
                  marginBottom: "0.6rem"
                }}
              >
                {faculty.isHod ? "Head of the Department" : faculty.designation}
              </span>
              <h1 style={{ margin: "0 0 0.35rem 0", fontSize: "1.75rem", fontWeight: 700, color: "#0f172a", letterSpacing: "-0.01em" }}>
                {faculty.name}
              </h1>
              <p style={{ margin: 0, fontSize: "0.95rem", color: "#475569", lineHeight: 1.5 }}>
                {faculty.qualification} • <span style={{ color: "#64748b" }}>{faculty.almaMater}</span>
              </p>
            </div>
          </div>

          {/* Body Section */}
          <div style={{ padding: "2rem" }}>
            {/* Quick Details Grid */}
            <div style={{ background: "#f8fafc", padding: "1.25rem 1.5rem", borderRadius: "8px", border: "1px solid #e2e8f0", marginBottom: "2rem" }}>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "1.25rem" }}>
                <div>
                  <strong style={{ color: "#0f172a", fontSize: "0.85rem", fontWeight: 600, display: "block", marginBottom: "0.2rem" }}>Official Email</strong>
                  <a href={`mailto:${faculty.email}`} style={{ color: "#0f172a", textDecoration: "underline", textUnderlineOffset: "3px", fontSize: "0.95rem" }}>
                    {faculty.email}
                  </a>
                </div>
                <div>
                  <strong style={{ color: "#0f172a", fontSize: "0.85rem", fontWeight: 600, display: "block", marginBottom: "0.2rem" }}>Office / Cabin</strong>
                  <span style={{ color: "#475569", fontSize: "0.95rem" }}>{faculty.cabin}</span>
                </div>
                <div>
                  <strong style={{ color: "#0f172a", fontSize: "0.85rem", fontWeight: 600, display: "block", marginBottom: "0.2rem" }}>Research Publications</strong>
                  <span style={{ color: "#475569", fontSize: "0.95rem" }}>{faculty.publicationsCount}+ Scopus / SCI Papers</span>
                </div>
                <div>
                  <strong style={{ color: "#0f172a", fontSize: "0.85rem", fontWeight: 600, display: "block", marginBottom: "0.2rem" }}>Office Consultation Hours</strong>
                  <span style={{ color: "#475569", fontSize: "0.95rem" }}>{faculty.officeHours}</span>
                </div>
              </div>
            </div>
            
            {/* Dynamic Detailed Profile Rendered on Client */}
            <FacultyProfileClient initialFaculty={faculty} />

            {/* Actions */}
            <div style={{ display: "flex", justifyContent: "flex-end", gap: "1rem", borderTop: "1px solid #e2e8f0", paddingTop: "1.5rem" }}>
              <Link
                href={`/departments/${dept.id}`}
                className="btn btn-secondary"
                style={{ fontSize: "0.9rem", padding: "0.6rem 1.2rem", textDecoration: "none" }}
              >
                Back to Department
              </Link>
              <a
                href={`mailto:${faculty.email}?subject=Inquiry from RGUKT RK Valley Portal`}
                className="btn btn-primary"
                style={{ fontSize: "0.9rem", padding: "0.6rem 1.2rem", textDecoration: "none" }}
              >
                Send Email to Faculty <ArrowRight size={16} style={{ display: "inline-block", marginLeft: "4px", verticalAlign: "middle" }} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
