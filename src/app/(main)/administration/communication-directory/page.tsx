import React from "react";
import Link from "next/link";
import Breadcrumb from "@/components/Common/Breadcrumb";
import { BookOpen, ChevronRight, PhoneCall } from "lucide-react";

interface DirectoryItem {
  label: string;
  href: string;
  external?: boolean;
}

const DIRECTORY_ITEMS: DirectoryItem[] = [
  { label: "Administrative Officer Office", href: "/administration/ao" },
  { label: "Administration", href: "/administration" },
  { label: "Anti Ragging", href: "/students/antiragging" },
  {
    label: "Campus Maintenance Office",
    href: "https://www.rguktrkv.ac.in/Institute.php?view=CMO",
    external: true,
  },
  { label: "CDPC / Training and Placement", href: "/placements" },
  {
    label: "Civil Engineering Works",
    href: "https://www.rguktrkv.ac.in/Institute.php?view=CEW",
    external: true,
  },
  { label: "Dean of Academics Office", href: "/administration/doa" },
  { label: "Dean of Students' Welfare Office", href: "/administration/dosw" },
  { label: "Director Office", href: "/administration/director" },
  { label: "Establishment Section", href: "/administration/establishment" },
  { label: "Examination Cell", href: "/administration/coe" },
  { label: "Faculty", href: "/departments" },
  { label: "Finance Officer Office", href: "/administration/fo" },
  {
    label: "Guest House",
    href: "https://www.rguktrkv.ac.in/Institute.php?view=GH",
    external: true,
  },
  { label: "Head of the Departments", href: "/departments" },
  {
    label: "Higher Education Cell & Competitive Examination Cell",
    href: "https://www.rguktrkv.ac.in/hecell/",
    external: true,
  },
  {
    label: "Hospital Staff",
    href: "https://www.rguktrkv.ac.in/Institute.php?view=Hospital",
    external: true,
  },
  { label: "IQAC Office", href: "/administration/dean-iqac" },
  {
    label: "IT Infrastructure Office",
    href: "https://www.rguktrkv.ac.in/Institute.php?view=IT-Infra",
    external: true,
  },
  {
    label: "Quantum Innovation Center",
    href: "https://www.rguktrkv.ac.in/Institute.php?view=QIC",
    external: true,
  },
  { label: "Library & Information Science", href: "/library" },
  {
    label: "Campus Mess Office",
    href: "https://www.rguktrkv.ac.in/Institute.php?view=MessOff",
    external: true,
  },
  {
    label: "NSS",
    href: "https://www.rguktrkv.ac.in/Institute.php?view=NSS",
    external: true,
  },
  {
    label: "Physical Education",
    href: "https://www.rguktrkv.ac.in/Departments.php?view=PE&staff=TS",
    external: true,
  },
  {
    label: "Power Supply and Electrical Maintenance",
    href: "https://www.rguktrkv.ac.in/Institute.php?view=PSEM",
    external: true,
  },
  { label: "Research and Development Cell", href: "/research" },
  { label: "Right to Information Act", href: "/grievance" },
  {
    label: "Scholarship Office",
    href: "https://www.rguktrkv.ac.in/Institute.php?view=SO",
    external: true,
  },
  { label: "Software Engineer", href: "/developer" },
  {
    label: "Stores & Purchase Department",
    href: "https://www.rguktrkv.ac.in/Institute.php?view=SPD",
    external: true,
  },
  { label: "Wardens & Hostel Management Service", href: "/administration/dosw" },
];

const MAINTENANCE_ITEM: DirectoryItem = {
  label: "Website Content Updation & Maintenance",
  href: "/developer",
};

const itemCardStyle: React.CSSProperties = {
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  gap: "0.75rem",
  padding: "0.95rem 1.15rem",
  background: "#f8fafc",
  borderRadius: "10px",
  border: "1px solid #e2e8f0",
  borderLeft: "3px solid var(--primary-maroon)",
  color: "var(--primary-dark)",
  fontSize: "0.94rem",
  fontWeight: 600,
  lineHeight: 1.4,
  textDecoration: "none",
  transition: "background 0.2s ease, border-color 0.2s ease, box-shadow 0.2s ease",
};

export default function CommunicationDirectoryPage() {
  return (
    <div className="page-view-container">
      <Breadcrumb title="Communication Directory" category="Administration" />

      <div className="container" style={{ paddingBottom: "4rem", fontFamily: "var(--font-body)" }}>
        {/* Header Card */}
        <section
          style={{
            background: "#ffffff",
            borderRadius: "16px",
            border: "1px solid #e2e8f0",
            borderTop: "4px solid var(--primary-maroon)",
            boxShadow: "0 10px 30px -8px rgba(15, 23, 42, 0.08)",
            padding: "2rem 2.25rem",
            marginTop: "0.5rem",
            marginBottom: "2rem",
          }}
        >
          <span
            style={{
              display: "inline-block",
              fontSize: "0.75rem",
              fontWeight: 700,
              letterSpacing: "0.06em",
              textTransform: "uppercase",
              color: "var(--primary-maroon)",
              background: "#fdf2f4",
              border: "1px solid #fecdd3",
              padding: "0.28rem 0.75rem",
              borderRadius: "9999px",
              marginBottom: "0.75rem",
            }}
          >
            Administration &bull; RGUKT RK Valley
          </span>
          <h1
            style={{
              fontFamily: "var(--font-heading)",
              color: "var(--primary-dark)",
              fontSize: "clamp(1.7rem, 2.8vw, 2.15rem)",
              fontWeight: 800,
              lineHeight: 1.2,
              letterSpacing: "-0.02em",
              margin: 0,
            }}
          >
            Communication Directory
          </h1>
        </section>

        {/* Directory Links Card */}
        <section
          style={{
            background: "#ffffff",
            borderRadius: "16px",
            border: "1px solid #e2e8f0",
            boxShadow: "0 10px 30px -8px rgba(15, 23, 42, 0.08)",
            padding: "2rem 2.25rem",
            marginBottom: "1.5rem",
          }}
        >
          <h2
            style={{
              fontFamily: "var(--font-heading)",
              color: "var(--primary-maroon)",
              fontSize: "1.35rem",
              fontWeight: 700,
              margin: "0 0 1.5rem 0",
              paddingBottom: "0.85rem",
              borderBottom: "1px solid #e2e8f0",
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
                flexShrink: 0,
              }}
            >
              <PhoneCall size={18} />
            </span>
            Offices, Departments &amp; Cells
          </h2>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 300px), 1fr))",
              gap: "0.9rem",
            }}
          >
            {DIRECTORY_ITEMS.map((item) =>
              item.external ? (
                <a key={item.label} href={item.href} style={itemCardStyle}>
                  <span>{item.label}</span>
                  <ChevronRight size={17} style={{ color: "var(--primary-maroon)", flexShrink: 0 }} />
                </a>
              ) : (
                <Link key={item.label} href={item.href} style={itemCardStyle}>
                  <span>{item.label}</span>
                  <ChevronRight size={17} style={{ color: "var(--primary-maroon)", flexShrink: 0 }} />
                </Link>
              )
            )}
          </div>
        </section>

        {/* Website Maintenance Footer Card */}
        <section
          style={{
            background: "#ffffff",
            borderRadius: "16px",
            border: "1px solid #e2e8f0",
            boxShadow: "0 10px 30px -8px rgba(15, 23, 42, 0.08)",
            padding: "1.35rem 2.25rem",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: "1rem",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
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
                flexShrink: 0,
              }}
            >
              <BookOpen size={18} />
            </span>
            <Link
              href={MAINTENANCE_ITEM.href}
              style={{
                fontFamily: "var(--font-heading)",
                color: "var(--primary-maroon)",
                fontSize: "1rem",
                fontWeight: 700,
                textDecoration: "none",
              }}
            >
              {MAINTENANCE_ITEM.label}
            </Link>
          </div>
          <Link
            href={MAINTENANCE_ITEM.href}
            aria-label={MAINTENANCE_ITEM.label}
            style={{ color: "var(--primary-maroon)", display: "inline-flex", alignItems: "center" }}
          >
            <ChevronRight size={20} />
          </Link>
        </section>
      </div>
    </div>
  );
}
