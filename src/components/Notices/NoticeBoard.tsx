"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useApp } from "@/context/AppContext";
import { Notice } from "@/data/rguktData";
import { fetchNotices } from "@/lib/db/notices";
import NoticeDetailModal from "./NoticeDetailModal";
import { ArrowRight } from "lucide-react";

export default function NoticeBoard() {
  const { openDocModal } = useApp();
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [noticesData, setNoticesData] = useState<Notice[]>([]);
  const [selectedNotice, setSelectedNotice] = useState<Notice | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    setIsLoading(true);
    fetchNotices()
      .then(setNoticesData)
      .catch(console.error)
      .finally(() => setIsLoading(false));
  }, []);

  // Handle Escape key and disable body scroll when notice modal is open
  useEffect(() => {
    if (!selectedNotice) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSelectedNotice(null);
      }
    };
    const prevBodyOverflow = document.body.style.overflow;
    const prevHtmlOverflow = document.documentElement.style.overflow;
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevBodyOverflow;
      document.documentElement.style.overflow = prevHtmlOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedNotice]);

  const categories = ["All", "Admissions", "Academic", "Examinations", "Recruitment", "Tenders", "Achievements"];

  const emptyStateCaptions: Record<string, string> = {
    All: "No circulars or notices found matching your criteria.",
    Admissions: "No admissions notices or announcements found at the moment.",
    Academic: "No academic circulars or updates found at the moment.",
    Examinations: "No examination notifications or schedules found at the moment.",
    Recruitment: "No recruitment notifications or job circulars found at the moment.",
    Tenders: "No tenders or procurement notices found at the moment.",
    Achievements: "No achievements or recognition notices found at the moment.",
  };

  const getEmptyCaption = () => {
    const trimmed = searchQuery.trim();
    if (trimmed) {
      const label = selectedCategory === "All" ? "circulars or notices" : `${selectedCategory.toLowerCase()} notices`;
      return `No ${label} found matching "${trimmed}".`;
    }
    return emptyStateCaptions[selectedCategory] || emptyStateCaptions.All;
  };

  let filtered = noticesData.filter(n => n.category !== "News");

  if (selectedCategory !== "All") {
    filtered = filtered.filter(
      (n) => n.category.toLowerCase() === selectedCategory.toLowerCase() || n.tag.toLowerCase().includes(selectedCategory.toLowerCase())
    );
  }

  if (searchQuery.trim()) {
    const q = searchQuery.toLowerCase();
    filtered = filtered.filter(
      (n) => n.title.toLowerCase().includes(q) || n.summary.toLowerCase().includes(q)
    );
  }

  filtered = [...filtered].sort((a, b) => {
    const aDate = new Date(a.date).getTime();
    const bDate = new Date(b.date).getTime();
    const now = Date.now();
    const aNew = !isNaN(aDate) && aDate > now - 3 * 24 * 60 * 60 * 1000;
    const bNew = !isNaN(bDate) && bDate > now - 3 * 24 * 60 * 60 * 1000;
    
    if (aNew && !bNew) return -1;
    if (!aNew && bNew) return 1;
    
    if (!isNaN(aDate) && !isNaN(bDate)) {
      return bDate - aDate;
    }
    return 0;
  });

  const formatNoticeDate = (dateStr: string): string => {
    if (!dateStr) return "Official Notice";
    try {
      const d = new Date(dateStr);
      if (!isNaN(d.getTime())) {
        return d.toLocaleDateString("en-IN", {
          day: "2-digit",
          month: "short",
          year: "numeric"
        });
      }
    } catch {}
    return dateStr;
  };

  return (
    <section className="section-padding" style={{ background: "#ffffff" }} aria-label="Latest News & Noticeboard">
      <div className="container">
        <div className="section-header">
          <div>
            <span className="section-tag">Official Circulars</span>
            <h3 className="section-title">Notice Board</h3>
            <p className="section-subtitle">
              Real-time academic circulars, exam notifications, admissions announcements, and procurement notices.
            </p>
          </div>
          <Link href="/notices" className="btn btn-primary" style={{ fontSize: "0.85rem", padding: "0.55rem 1.25rem" }}>
            View All Notices & Circulars <ArrowRight size={16} style={{ display: "inline-block", marginLeft: "4px", verticalAlign: "middle" }} />
          </Link>
        </div>

        <div className="notices-layout">
          <div className="notices-main-card">
            <div className="notice-filter-bar">
              <div className="notice-tabs">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setSelectedCategory(cat)}
                    className={`notice-tab-btn ${selectedCategory === cat ? "active" : ""}`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
              <div className="notice-search-box">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="11" cy="11" r="8"></circle>
                  <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
                </svg>
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search notices..."
                  aria-label="Search Notices"
                />
              </div>
            </div>

            <div className="notices-list-container">
              {isLoading ? (
                <div style={{ display: "flex", flexDirection: "column", alignItems: "center", padding: "4rem 0", color: "#64748b" }}>
                  <svg viewBox="0 0 1105 1424" width="60" height="77" className="logo-loader">
                    <path d="M 129.50,22.00 Q 121.00,19.00 115.50,41.00 Q 110.00,63.00 115.00,115.50 Q 120.00,168.00 154.00,269.00 Q 188.00,370.00 239.00,453.50 Q 290.00,537.00 349.50,590.50 Q 409.00,644.00 313.00,718.50 Q 217.00,793.00 164.50,867.50 Q 112.00,942.00 72.50,1048.00 Q 33.00,1154.00 23.50,1224.50 Q 14.00,1295.00 17.00,1340.00 Q 20.00,1385.00 32.50,1375.00 Q 45.00,1365.00 95.50,1243.00 Q 146.00,1121.00 188.00,1059.00 Q 230.00,997.00 296.00,936.50 Q 362.00,876.00 420.50,851.00 Q 479.00,826.00 526.50,829.50 Q 574.00,833.00 645.00,870.00 Q 716.00,907.00 804.00,972.50 Q 892.00,1038.00 969.00,1121.00 Q 1046.00,1204.00 1055.00,1204.00 Q 1064.00,1204.00 1077.00,1175.00 Q 1090.00,1146.00 1080.00,1123.00 Q 1070.00,1100.00 965.00,978.00 Q 860.00,856.00 755.00,752.00 Q 650.00,648.00 741.50,590.00 Q 833.00,532.00 895.00,467.00 Q 957.00,402.00 1007.50,312.50 Q 1058.00,223.00 1070.00,182.50 Q 1082.00,142.00 1082.00,113.50 Q 1082.00,85.00 1070.00,86.50 Q 1058.00,88.00 991.50,184.50 Q 925.00,281.00 869.50,334.50 Q 814.00,388.00 749.00,421.00 Q 684.00,454.00 617.00,462.50 Q 550.00,471.00 488.50,454.00 Q 427.00,437.00 372.00,394.50 Q 317.00,352.00 274.00,294.50 Q 231.00,237.00 184.50,131.00 Q 138.00,25.00 129.50,22.00 Z M 549.50,171.00 Q 538.00,171.00 526.00,173.00 Q 514.00,175.00 506.50,177.50 Q 499.00,180.00 484.50,188.00 Q 470.00,196.00 459.00,206.00 Q 448.00,216.00 440.50,226.50 Q 433.00,237.00 427.50,249.50 Q 422.00,262.00 419.00,277.00 Q 416.00,292.00 416.00,303.00 Q 416.00,314.00 418.00,325.50 Q 420.00,337.00 426.50,352.50 Q 433.00,368.00 439.50,377.50 Q 446.00,387.00 454.50,395.50 Q 463.00,404.00 475.00,412.00 Q 487.00,420.00 498.00,424.50 Q 509.00,429.00 521.00,431.50 Q 533.00,434.00 547.50,434.00 Q 562.00,434.00 579.00,430.00 Q 596.00,426.00 608.00,420.00 Q 620.00,414.00 627.50,408.50 Q 635.00,403.00 644.50,393.00 Q 654.00,383.00 659.00,375.50 Q 664.00,368.00 670.50,352.50 Q 677.00,337.00 679.00,326.00 Q 681.00,315.00 681.00,302.00 Q 681.00,289.00 678.50,276.50 Q 676.00,264.00 671.50,252.50 Q 667.00,241.00 660.50,231.00 Q 654.00,221.00 643.00,210.00 Q 632.00,199.00 622.00,192.50 Q 612.00,186.00 601.50,181.50 Q 591.00,177.00 576.00,174.00 Q 561.00,171.00 549.50,171.00 Z" className="logo-outline"></path>
                    <path d="M 129.50,22.00 Q 121.00,19.00 115.50,41.00 Q 110.00,63.00 115.00,115.50 Q 120.00,168.00 154.00,269.00 Q 188.00,370.00 239.00,453.50 Q 290.00,537.00 349.50,590.50 Q 409.00,644.00 313.00,718.50 Q 217.00,793.00 164.50,867.50 Q 112.00,942.00 72.50,1048.00 Q 33.00,1154.00 23.50,1224.50 Q 14.00,1295.00 17.00,1340.00 Q 20.00,1385.00 32.50,1375.00 Q 45.00,1365.00 95.50,1243.00 Q 146.00,1121.00 188.00,1059.00 Q 230.00,997.00 296.00,936.50 Q 362.00,876.00 420.50,851.00 Q 479.00,826.00 526.50,829.50 Q 574.00,833.00 645.00,870.00 Q 716.00,907.00 804.00,972.50 Q 892.00,1038.00 969.00,1121.00 Q 1046.00,1204.00 1055.00,1204.00 Q 1064.00,1204.00 1077.00,1175.00 Q 1090.00,1146.00 1080.00,1123.00 Q 1070.00,1100.00 965.00,978.00 Q 860.00,856.00 755.00,752.00 Q 650.00,648.00 741.50,590.00 Q 833.00,532.00 895.00,467.00 Q 957.00,402.00 1007.50,312.50 Q 1058.00,223.00 1070.00,182.50 Q 1082.00,142.00 1082.00,113.50 Q 1082.00,85.00 1070.00,86.50 Q 1058.00,88.00 991.50,184.50 Q 925.00,281.00 869.50,334.50 Q 814.00,388.00 749.00,421.00 Q 684.00,454.00 617.00,462.50 Q 550.00,471.00 488.50,454.00 Q 427.00,437.00 372.00,394.50 Q 317.00,352.00 274.00,294.50 Q 231.00,237.00 184.50,131.00 Q 138.00,25.00 129.50,22.00 Z M 549.50,171.00 Q 538.00,171.00 526.00,173.00 Q 514.00,175.00 506.50,177.50 Q 499.00,180.00 484.50,188.00 Q 470.00,196.00 459.00,206.00 Q 448.00,216.00 440.50,226.50 Q 433.00,237.00 427.50,249.50 Q 422.00,262.00 419.00,277.00 Q 416.00,292.00 416.00,303.00 Q 416.00,314.00 418.00,325.50 Q 420.00,337.00 426.50,352.50 Q 433.00,368.00 439.50,377.50 Q 446.00,387.00 454.50,395.50 Q 463.00,404.00 475.00,412.00 Q 487.00,420.00 498.00,424.50 Q 509.00,429.00 521.00,431.50 Q 533.00,434.00 547.50,434.00 Q 562.00,434.00 579.00,430.00 Q 596.00,426.00 608.00,420.00 Q 620.00,414.00 627.50,408.50 Q 635.00,403.00 644.50,393.00 Q 654.00,383.00 659.00,375.50 Q 664.00,368.00 670.50,352.50 Q 677.00,337.00 679.00,326.00 Q 681.00,315.00 681.00,302.00 Q 681.00,289.00 678.50,276.50 Q 676.00,264.00 671.50,252.50 Q 667.00,241.00 660.50,231.00 Q 654.00,221.00 643.00,210.00 Q 632.00,199.00 622.00,192.50 Q 612.00,186.00 601.50,181.50 Q 591.00,177.00 576.00,174.00 Q 561.00,171.00 549.50,171.00 Z" className="logo-fill"></path>
                  </svg>
                  <p style={{ marginTop: "1rem", fontWeight: 500, fontSize: "0.95rem" }}>Loading latest notices...</p>
                </div>
              ) : filtered.length === 0 ? (
                <div className="ne-wrap" role="status" aria-live="polite">
                  <svg className="ne-art" viewBox="0 0 220 170" width="220" height="170" aria-hidden="true">
                    <ellipse className="ne-shadow" cx="110" cy="152" rx="62" ry="7" />

                    <g className="ne-sheet">
                      <rect x="52" y="22" width="116" height="124" rx="10" className="ne-paper" />
                      <circle cx="110" cy="22" r="7" className="ne-pin" />
                      <circle cx="108" cy="20" r="2" className="ne-pin-shine" />
                      <rect x="68" y="46" width="52" height="8" rx="4" className="ne-line ne-l1" />
                      <rect x="68" y="66" width="84" height="6" rx="3" className="ne-line ne-l2" />
                      <rect x="68" y="80" width="76" height="6" rx="3" className="ne-line ne-l3" />
                      <rect x="68" y="94" width="84" height="6" rx="3" className="ne-line ne-l4" />
                      <rect x="68" y="108" width="58" height="6" rx="3" className="ne-line ne-l5" />
                      <rect x="68" y="122" width="70" height="6" rx="3" className="ne-line ne-l6" />
                    </g>

                    <g className="ne-lens">
                      <circle cx="0" cy="0" r="22" className="ne-glass" />
                      <circle cx="0" cy="0" r="22" className="ne-rim" />
                      <line x1="16" y1="16" x2="34" y2="34" className="ne-handle" />
                      <g className="ne-x">
                        <line x1="-6" y1="-6" x2="6" y2="6" />
                        <line x1="6" y1="-6" x2="-6" y2="6" />
                      </g>
                    </g>
                  </svg>

                  <p className="ne-text">{getEmptyCaption()}</p>
                </div>
              ) : (
                <>
                  {filtered.slice(0, 6).map((n: Notice) => {
                  let day = "01";
                  let month = "SEP";
                  let isNew = false;
                  
                  try {
                    const d = new Date(n.date);
                    if (!isNaN(d.getTime())) {
                      day = d.getDate().toString().padStart(2, "0");
                      month = d.toLocaleString('en-US', { month: 'short' }).toUpperCase();
                      isNew = d.getTime() > Date.now() - 3 * 24 * 60 * 60 * 1000;
                    } else {
                      const parts = n.date.split(" ");
                      day = parts[0] || "01";
                      month = parts[1] || "SEP";
                    }
                  } catch (e) {
                    const parts = n.date.split(" ");
                    day = parts[0] || "01";
                    month = parts[1] || "SEP";
                  }

                  return (
                    <div key={n.id} className="notice-row">
                      <div className="notice-date-badge">
                        {isNew && <span className="badge-new">New</span>}
                        <span className="notice-day">{day}</span>
                        <span className="notice-month">{month}</span>
                      </div>
                      <div className="notice-content" style={{ display: "flex", alignItems: "center", justifyContent: "space-between", width: "100%", gap: "1rem" }}>
                        <div style={{ flex: 1 }}>
                          <div className="notice-meta">
                            <span className="badge-category">{n.tag}</span>
                            {n.urgent && <span className="badge-urgent">Urgent</span>}
                          </div>
                          <h4 className="notice-headline" style={{ margin: 0 }}>
                            <button
                              type="button"
                              onClick={() => setSelectedNotice(n)}
                              style={{ textAlign: "left", background: "none", border: "none", padding: 0, font: "inherit", cursor: "pointer", color: "inherit" }}
                            >
                              {n.title}
                            </button>
                          </h4>
                        </div>
                        <div className="notice-action-links" style={{ flexShrink: 0 }}>
                          <button
                            type="button"
                            className="btn-pdf-view"
                            onClick={() => setSelectedNotice(n)}
                          >
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                              <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
                              <circle cx="12" cy="12" r="3"></circle>
                            </svg>
                            View Details
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                  })}
                  {filtered.length > 6 && (
                    <div style={{ display: "flex", justifyContent: "flex-end", padding: "0.85rem 1.25rem 0.65rem" }}>
                      <Link
                        href="/notices"
                        className="btn btn-primary"
                        style={{
                          fontSize: "0.78rem",
                          padding: "0.38rem 0.9rem",
                          display: "inline-flex",
                          alignItems: "center",
                          gap: "0.35rem"
                        }}
                      >
                        View All <ArrowRight size={14} />
                      </Link>
                    </div>
                  )}
                </>
              )}
            </div>
          </div>

          <div className="portal-side-widget">
            <h4 className="side-widget-title">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
                <polyline points="15 3 21 3 21 9"></polyline>
                <line x1="10" y1="14" x2="21" y2="3"></line>
              </svg>
              Key Institutional Portals
            </h4>
            <ul className="side-widget-list">
              <li><Link href="/admissions" className="side-widget-link"><span>Admissions 2026-27</span> <span><ArrowRight size={16} style={{ display: "inline-block", marginLeft: "4px", verticalAlign: "middle" }} /></span></Link></li>
              <li><Link href="/examinations" className="side-widget-link"><span>Examination Cell</span> <span><ArrowRight size={16} style={{ display: "inline-block", marginLeft: "4px", verticalAlign: "middle" }} /></span></Link></li>
              <li><Link href="/placements" className="side-widget-link"><span>Training & Placements</span> <span><ArrowRight size={16} style={{ display: "inline-block", marginLeft: "4px", verticalAlign: "middle" }} /></span></Link></li>
              <li><Link href="/departments" className="side-widget-link"><span>Academic Departments</span> <span><ArrowRight size={16} style={{ display: "inline-block", marginLeft: "4px", verticalAlign: "middle" }} /></span></Link></li>
              <li><Link href="/about" className="side-widget-link"><span>Institute Profile</span> <span><ArrowRight size={16} style={{ display: "inline-block", marginLeft: "4px", verticalAlign: "middle" }} /></span></Link></li>
            </ul>
          </div>
        </div>
      </div>

      <NoticeDetailModal
        notice={selectedNotice}
        onClose={() => setSelectedNotice(null)}
        onOpenPdf={openDocModal}
        formatDate={formatNoticeDate}
      />
    </section>
  );
}