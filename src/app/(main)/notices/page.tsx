"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Breadcrumb from "@/components/Common/Breadcrumb";
import { Notice } from "@/data/rguktData";
import { fetchNotices } from "@/lib/db/notices";
import NoticeDetailModal from "@/components/Notices/NoticeDetailModal";
import DateFilterBar from "@/components/Notices/DateFilterBar";
import {
  INITIAL_NOTICE_FILTERS,
  NoticeFilterState,
  filterAndSortNotices,
} from "@/lib/noticeFilters";
import { useApp } from "@/context/AppContext";
import { ArrowLeft, Search } from "lucide-react";

export default function AllNoticesPage() {
  const { openDocModal } = useApp();
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [filters, setFilters] = useState<NoticeFilterState>(INITIAL_NOTICE_FILTERS);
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

  const baseNotices = noticesData.filter((n) => n.category !== "News");

  const categoryFiltered =
    selectedCategory === "All"
      ? baseNotices
      : baseNotices.filter(
          (n) =>
            n.category.toLowerCase() === selectedCategory.toLowerCase() ||
            n.tag.toLowerCase().includes(selectedCategory.toLowerCase())
        );

  const filtered = filterAndSortNotices(categoryFiltered, filters, searchQuery);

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

  const getEmptyCaption = () => {
    const trimmed = searchQuery.trim();
    if (trimmed) {
      const label = selectedCategory === "All" ? "circulars or notices" : `${selectedCategory.toLowerCase()} notices`;
      return `No ${label} found matching "${trimmed}".`;
    }
    return emptyStateCaptions[selectedCategory] || emptyStateCaptions.All;
  };

  return (
    <div className="page-view-container">
      <Breadcrumb title="All Notices & Circulars" category="Notices" />

      <div style={{ width: "100%", padding: "0 1.5rem" }}>
        <div style={{
          background: "#ffffff",
          border: "1px solid var(--border-subtle)",
          borderRadius: "var(--radius-lg)",
          padding: "2rem",
          boxShadow: "var(--shadow-sm)",
          width: "100%"
        }}>
          <div style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: "1rem",
            marginBottom: "1.5rem",
            paddingBottom: "1.25rem",
            borderBottom: "1px solid var(--border-subtle)"
          }}>
            <div>
              <span className="section-tag">Official Circulars</span>
              <h2 style={{ margin: "0.25rem 0 0.35rem", fontSize: "1.5rem" }}>All Notices &amp; Circulars</h2>
              <p style={{ color: "var(--text-muted)", fontSize: "0.9rem", margin: 0 }}>
                Complete archive of academic circulars, examination notifications, admissions, and procurement notices.
              </p>
            </div>

            <Link href="/home" className="btn-back-light">
              <ArrowLeft size={15} /> Back to Home
            </Link>
          </div>

          <div className="notice-filter-bar" style={{ marginBottom: "0.85rem" }}>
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
              <Search size={16} />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search notices..."
                aria-label="Search Notices"
              />
            </div>
          </div>

          <DateFilterBar
            filters={filters}
            onChange={setFilters}
            onReset={() => {
              setFilters(INITIAL_NOTICE_FILTERS);
              setSelectedCategory("All");
              setSearchQuery("");
            }}
            totalCount={baseNotices.length}
            filteredCount={filtered.length}
            hasExtraActive={selectedCategory !== "All" || Boolean(searchQuery.trim())}
          />

          <div
            className="notices-list-container"
            style={{
              maxHeight: "65vh",
              overflowY: "auto",
              overscrollBehavior: "contain",
              paddingRight: "0.25rem"
            }}
          >
            {isLoading ? (
              <div style={{ padding: "3rem 0", textAlign: "center", color: "var(--text-muted)" }}>
                Loading notices archive...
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
              filtered.map((n: Notice) => {
                let day = "01";
                let month = "SEP";
                let isNew = false;

                try {
                  const d = new Date(n.date);
                  if (!isNaN(d.getTime())) {
                    day = d.getDate().toString().padStart(2, "0");
                    month = d.toLocaleString("en-US", { month: "short" }).toUpperCase();
                    isNew = d.getTime() > Date.now() - 3 * 24 * 60 * 60 * 1000;
                  } else {
                    const parts = n.date.split(" ");
                    day = parts[0] || "01";
                    month = parts[1] || "SEP";
                  }
                } catch {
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
              })
            )}
          </div>
        </div>
      </div>

      <NoticeDetailModal
        notice={selectedNotice}
        onClose={() => setSelectedNotice(null)}
        onOpenPdf={openDocModal}
        formatDate={formatNoticeDate}
      />
    </div>
  );
}
