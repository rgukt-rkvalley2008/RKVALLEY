"use client";

import React, { useState } from "react";
import Link from "next/link";
import Breadcrumb from "@/components/Common/Breadcrumb";
import {
  ArrowLeft,
  ArrowRight,
  Code2,
  Palette,
  MessageSquare,
  HeartHandshake,
  Shield,
  Users,
  Trophy,
  Search,
} from "lucide-react";

type ClubCategory = "All" | "Technical" | "Cultural" | "Social Service" | "Sports & Wellness";

interface ClubItem {
  id: string;
  name: string;
  code: string;
  category: Exclude<ClubCategory, "All">;
  summary: string;
  activities: string[];
  icon: React.ReactNode;
}

const STUDENT_CLUBS: ClubItem[] = [
  {
    id: "coding-tech",
    name: "Coding & Technical Communities",
    code: "TECH",
    category: "Technical",
    summary: "Peer-led programming, web development, AI/ML, and hackathon communities fostering hands-on engineering skills.",
    activities: ["Coding contests & algorithmic practice", "Hackathons & technical workshops", "Open-source & peer project mentoring"],
    icon: <Code2 size={22} />,
  },
  {
    id: "cultural-arts",
    name: "Cultural & Performing Arts Club",
    code: "CULT",
    category: "Cultural",
    summary: "Creative hub for music, dance, fine arts, drama, and annual campus cultural festivals.",
    activities: ["Annual cultural fests & stage events", "Fine arts, drawing & painting showcases", "Music & performing arts sessions"],
    icon: <Palette size={22} />,
  },
  {
    id: "literary-debate",
    name: "Debating & Literary Club",
    code: "LIT",
    category: "Cultural",
    summary: "Platform to strengthen public speaking, critical thinking, writing, and communication skills.",
    activities: ["Inter-batch debates & elocution", "Model United Nations & group discussions", "Creative writing & reading circles"],
    icon: <MessageSquare size={22} />,
  },
  {
    id: "nss",
    name: "National Service Scheme (NSS)",
    code: "NSS",
    category: "Social Service",
    summary: "Community outreach and civic engagement unit encouraging student leadership through social service.",
    activities: ["Campus & rural cleanliness drives", "Community awareness programs", "Social outreach & volunteer camps"],
    icon: <Users size={22} />,
  },
  {
    id: "ncc",
    name: "National Cadet Corps (NCC)",
    code: "NCC",
    category: "Social Service",
    summary: "Youth development program cultivating discipline, teamwork, physical fitness, and national service.",
    activities: ["Regular drill & physical training", "Leadership & character-building camps", "Ceremonial & national event parades"],
    icon: <Shield size={22} />,
  },
  {
    id: "helping-hands",
    name: "Helping Hands (HH)",
    code: "HH",
    category: "Social Service",
    summary: "Student-driven social welfare initiative supporting blood donation drives and community assistance.",
    activities: ["Campus blood donation camps", "Emergency student & community support", "Collaboration with social service groups"],
    icon: <HeartHandshake size={22} />,
  },
  {
    id: "sports-athletics",
    name: "Sports & Athletics Club",
    code: "SPRT",
    category: "Sports & Wellness",
    summary: "Encourages athletic excellence, teamwork, and wellness through indoor and outdoor campus sports.",
    activities: ["Inter-department & inter-campus tournaments", "Outdoor field & track events", "Indoor games & fitness activities"],
    icon: <Trophy size={22} />,
  },
];

const CATEGORIES: ClubCategory[] = ["All", "Technical", "Cultural", "Social Service", "Sports & Wellness"];

export default function StudentClubsPage() {
  const [selectedCategory, setSelectedCategory] = useState<ClubCategory>("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [activeClubId, setActiveClubId] = useState<string | null>(null);

  const activeClub = STUDENT_CLUBS.find((club) => club.id === activeClubId) || null;

  const filteredClubs = STUDENT_CLUBS.filter((club) => {
    const matchesCategory = selectedCategory === "All" || club.category === selectedCategory;
    if (!matchesCategory) return false;
    if (!searchQuery.trim()) return true;
    const q = searchQuery.toLowerCase();
    return (
      club.name.toLowerCase().includes(q) ||
      club.summary.toLowerCase().includes(q) ||
      club.category.toLowerCase().includes(q)
    );
  });

  return (
    <div className="page-view-container">
      <Breadcrumb title="Student Clubs" category="Students" />

      <div className="container">
        <div className="page-content-layout">
          <aside className="page-sidebar" aria-label="Students Section Navigation">
            <h4 className="sidebar-menu-title">Students</h4>
            <ul className="sidebar-nav-list">
              <li><Link href="/students/education" className="sidebar-link">Education at RGUKT</Link></li>
              <li><Link href="/placements" className="sidebar-link">Career Development Cell</Link></li>
              <li><Link href="/students/clubs" className="sidebar-link active">Clubs</Link></li>
              <li><Link href="/students#welfare-office" className="sidebar-link">Students&apos; Welfare Office</Link></li>
              <li><Link href="/students/antiragging" className="sidebar-link">Anti Ragging</Link></li>
            </ul>
          </aside>

          <article className="page-main-body">
            {activeClub ? (
              <div>
                <button
                  type="button"
                  onClick={() => setActiveClubId(null)}
                  className="btn btn-secondary"
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "0.4rem",
                    fontSize: "0.85rem",
                    padding: "0.45rem 0.9rem",
                    marginBottom: "1.5rem",
                  }}
                >
                  <ArrowLeft size={15} />
                  Back to Clubs
                </button>

                <div
                  style={{
                    background: "#ffffff",
                    border: "1px solid #e2e8f0",
                    borderLeft: "4px solid var(--accent-royal)",
                    borderRadius: "12px",
                    padding: "2rem",
                    boxShadow: "0 4px 14px rgba(15, 23, 42, 0.05)",
                  }}
                >
                  <div className="dept-header" style={{ marginBottom: "1rem" }}>
                    <div className="dept-icon-box" style={{ background: "#fee2e2", color: "var(--accent-royal)" }}>
                      {activeClub.icon}
                    </div>
                    <span
                      className="dept-code-badge"
                      style={{ color: "var(--accent-royal)", background: "#fdf2f4", borderColor: "#fecdd3" }}
                    >
                      {activeClub.category}
                    </span>
                  </div>

                  <h2 style={{ color: "var(--accent-royal)", fontSize: "1.6rem", fontWeight: 800, margin: "0 0 0.65rem 0" }}>
                    {activeClub.name}
                  </h2>
                  <p style={{ color: "#334155", fontSize: "1rem", lineHeight: 1.75, margin: "0 0 1.5rem 0" }}>
                    {activeClub.summary}
                  </p>

                  <h3 style={{ color: "var(--primary-dark)", fontSize: "1.1rem", fontWeight: 700, margin: "0 0 0.75rem 0" }}>
                    Key Activities
                  </h3>
                  <ul style={{ margin: "0 0 1.5rem 0", paddingLeft: "1.25rem", color: "#475569", lineHeight: 1.75, display: "flex", flexDirection: "column", gap: "0.4rem" }}>
                    {activeClub.activities.map((activity) => (
                      <li key={activity}>{activity}</li>
                    ))}
                  </ul>

                  <div
                    style={{
                      background: "#f8fafc",
                      border: "1px dashed #cbd5e1",
                      borderRadius: "8px",
                      padding: "1rem 1.25rem",
                      marginBottom: "1.5rem",
                      color: "#64748b",
                      fontSize: "0.92rem",
                    }}
                  >
                    Coordinator contacts and upcoming event schedules for <strong>{activeClub.name}</strong> will be updated soon.
                  </div>

                  <div style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem" }}>
                    <Link href="/students#welfare-office" className="btn btn-secondary" style={{ fontSize: "0.85rem", textDecoration: "none" }}>
                      Students&apos; Welfare Office
                    </Link>
                    <Link href="/contact" className="btn btn-primary" style={{ fontSize: "0.85rem", textDecoration: "none" }}>
                      Contact Campus
                    </Link>
                  </div>
                </div>
              </div>
            ) : (
              <div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", flexWrap: "wrap", gap: "1rem", marginBottom: "1.5rem" }}>
                  <div>
                    <h2 style={{ color: "var(--primary-maroon)", fontSize: "1.65rem", fontWeight: 800, margin: "0 0 0.35rem 0" }}>
                      Student Clubs &amp; Communities
                    </h2>
                    <p style={{ color: "#64748b", fontSize: "0.95rem", margin: 0 }}>
                      Explore technical, cultural, social service, and sports communities at RGUKT RK Valley.
                    </p>
                  </div>

                  <div style={{ position: "relative", minWidth: "240px" }}>
                    <Search
                      size={15}
                      style={{ position: "absolute", left: "0.75rem", top: "50%", transform: "translateY(-50%)", color: "#94a3b8" }}
                    />
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Search clubs..."
                      aria-label="Search student clubs"
                      style={{
                        width: "100%",
                        padding: "0.55rem 0.85rem 0.55rem 2.2rem",
                        fontSize: "0.88rem",
                        borderRadius: "6px",
                        border: "1px solid #cbd5e1",
                        background: "#f8fafc",
                        outline: "none",
                      }}
                    />
                  </div>
                </div>

                {/* Category Filter Tabs */}
                <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem", marginBottom: "1.75rem" }}>
                  {CATEGORIES.map((category) => {
                    const isActive = selectedCategory === category;
                    return (
                      <button
                        key={category}
                        type="button"
                        onClick={() => setSelectedCategory(category)}
                        style={{
                          padding: "0.45rem 0.95rem",
                          borderRadius: "9999px",
                          fontSize: "0.85rem",
                          fontWeight: 600,
                          border: isActive ? "1px solid var(--primary-maroon)" : "1px solid #e2e8f0",
                          background: isActive ? "var(--primary-maroon)" : "#f8fafc",
                          color: isActive ? "#ffffff" : "#475569",
                          cursor: "pointer",
                          transition: "all 0.2s ease",
                        }}
                      >
                        {category}
                      </button>
                    );
                  })}
                </div>

                {filteredClubs.length === 0 ? (
                  <div style={{ textAlign: "center", padding: "3rem 1.5rem", background: "#f8fafc", borderRadius: "10px", border: "1px dashed #cbd5e1", color: "#64748b" }}>
                    <p style={{ margin: "0 0 0.75rem 0" }}>No clubs found matching &ldquo;{searchQuery}&rdquo;.</p>
                    <button
                      type="button"
                      className="btn btn-secondary"
                      style={{ fontSize: "0.85rem" }}
                      onClick={() => {
                        setSearchQuery("");
                        setSelectedCategory("All");
                      }}
                    >
                      Reset Filters
                    </button>
                  </div>
                ) : (
                  <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: "1.5rem" }}>
                    {filteredClubs.map((club) => (
                      <div
                        key={club.id}
                        className="department-card dept-card-red"
                        role="button"
                        tabIndex={0}
                        onClick={() => setActiveClubId(club.id)}
                        onKeyDown={(e) => {
                          if (e.key === "Enter" || e.key === " ") {
                            e.preventDefault();
                            setActiveClubId(club.id);
                          }
                        }}
                        style={{ cursor: "pointer" }}
                      >
                        <div className="dept-header">
                          <div className="dept-icon-box" style={{ background: "#fee2e2", color: "var(--accent-royal)" }}>
                            {club.icon}
                          </div>
                          <span
                            className="dept-code-badge"
                            style={{ color: "var(--accent-royal)", background: "#fdf2f4", borderColor: "#fecdd3" }}
                          >
                            {club.code}
                          </span>
                        </div>
                        <h4 className="dept-title" style={{ color: "var(--accent-royal)" }}>
                          {club.name}
                        </h4>
                        <p className="dept-overview">{club.summary}</p>
                        <div className="dept-action-row">
                          <span style={{ fontSize: "0.75rem", color: "#64748b" }}>{club.category}</span>
                          <button
                            type="button"
                            className="btn-dept-explore"
                            onClick={(e) => {
                              e.stopPropagation();
                              setActiveClubId(club.id);
                            }}
                            style={{ cursor: "pointer" }}
                          >
                            Explore <ArrowRight size={13} style={{ display: "inline-block", marginLeft: "2px", verticalAlign: "middle" }} />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </article>
        </div>
      </div>
    </div>
  );
}
