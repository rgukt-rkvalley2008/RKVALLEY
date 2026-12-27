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

export default function AllNewsPage() {
  const { openDocModal } = useApp();
  const [newsItems, setNewsItems] = useState<Notice[]>([]);
  const [search, setSearch] = useState("");
  const [filters, setFilters] = useState<NoticeFilterState>(INITIAL_NOTICE_FILTERS);
  const [selectedNews, setSelectedNews] = useState<Notice | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    setIsLoading(true);
    fetchNotices()
      .then((data) => {
        const urgentNotices = data.filter((n) => n.category === "News");
        urgentNotices.sort((a, b) => {
          const aDate = new Date(a.date).getTime();
          const bDate = new Date(b.date).getTime();
          const now = Date.now();
          const aNew = !isNaN(aDate) && aDate > now - 3 * 24 * 60 * 60 * 1000;
          const bNew = !isNaN(bDate) && bDate > now - 3 * 24 * 60 * 60 * 1000;

          if (aNew && !bNew) return -1;
          if (!aNew && bNew) return 1;
          if (!isNaN(aDate) && !isNaN(bDate)) return bDate - aDate;
          return 0;
        });
        setNewsItems(urgentNotices);
      })
      .catch(console.error)
      .finally(() => setIsLoading(false));
  }, []);

  const filtered = filterAndSortNotices(newsItems, filters, search);

  const formatNewsDate = (dateStr: string): string => {
    if (!dateStr) return "Important News";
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
    <div className="page-view-container">
      <Breadcrumb title="Important News & Announcements" category="News" />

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
            marginBottom: "1.75rem",
            paddingBottom: "1.25rem",
            borderBottom: "1px solid var(--border-subtle)"
          }}>
            <div>
              <span className="section-tag">Campus Updates</span>
              <h2 style={{ margin: "0.25rem 0 0.35rem", fontSize: "1.5rem" }}>All Important News</h2>
              <p style={{ color: "var(--text-muted)", fontSize: "0.9rem", margin: 0 }}>
                Complete archive of latest and previously published important news updates.
              </p>
            </div>

            <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", flexWrap: "wrap" }}>
              <div className="notice-search-box" style={{ minWidth: "240px" }}>
                <Search size={16} />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search news..."
                  aria-label="Search News"
                />
              </div>
              <Link href="/home" className="btn-back-light">
                <ArrowLeft size={15} /> Back to Home
              </Link>
            </div>
          </div>

          <DateFilterBar
            filters={filters}
            onChange={setFilters}
            onReset={() => {
              setFilters(INITIAL_NOTICE_FILTERS);
              setSearch("");
            }}
            totalCount={newsItems.length}
            filteredCount={filtered.length}
            hasExtraActive={Boolean(search.trim())}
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
              <div className="spinning-loader-wrap" role="status" aria-live="polite">
                <div className="spinning-loader" aria-hidden="true" />
                <span style={{ fontSize: "0.95rem", fontWeight: 500 }}>Loading news archive...</span>
              </div>
            ) : filtered.length === 0 ? (
              <div className="nw-wrap" role="status" aria-live="polite">
                <svg className="nw-art" viewBox="0 0 220 170" width="220" height="170" aria-hidden="true">
                  <ellipse className="nw-shadow" cx="110" cy="152" rx="62" ry="7" />

                  {/* signal waves */}
                  <g>
                    <circle className="nw-dot" cx="168" cy="38" r="4" />
                    <path className="nw-wave" d="M176 30 a12 12 0 0 1 0 16" />
                    <path className="nw-wave nw-w2" d="M184 24 a22 22 0 0 1 0 28" />
                    <path className="nw-wave nw-w3" d="M192 18 a32 32 0 0 1 0 40" />
                  </g>

                  <g className="nw-paper">
                    {/* back page peeking */}
                    <rect className="nw-fold" x="62" y="30" width="108" height="116" rx="10" />
                    {/* front page */}
                    <rect className="nw-sheet" x="50" y="22" width="116" height="124" rx="10" />
                    {/* masthead */}
                    <rect className="nw-mast" x="62" y="34" width="92" height="20" rx="5" />
                    <text className="nw-mast-t" x="108" y="48" textAnchor="middle">DAILY NEWS</text>
                    {/* picture block */}
                    <clipPath id="nw-clip"><rect x="62" y="64" width="50" height="40" rx="5" /></clipPath>
                    <rect className="nw-pic" x="62" y="64" width="50" height="40" rx="5" />
                    <g clipPath="url(#nw-clip)"><rect className="nw-shimmer" x="62" y="64" width="22" height="40" /></g>
                    {/* text beside picture */}
                    <line className="nw-ln" x1="122" y1="70" x2="152" y2="70" />
                    <line className="nw-ln nw-ln2" x1="122" y1="84" x2="148" y2="84" />
                    <line className="nw-ln nw-ln3" x1="122" y1="98" x2="152" y2="98" />
                    {/* full-width lines */}
                    <line className="nw-ln nw-ln2" x1="64" y1="118" x2="152" y2="118" />
                    <line className="nw-ln nw-ln4" x1="64" y1="132" x2="130" y2="132" />
                  </g>
                </svg>

                <p className="nw-text">
                  {search.trim()
                    ? `No news found matching "${search.trim()}".`
                    : "No important news available at the moment."}
                </p>
              </div>
            ) : (
              filtered.map((news) => {
                let day = "01";
                let month = "SEP";
                let isNew = false;

                try {
                  const d = new Date(news.date);
                  if (!isNaN(d.getTime())) {
                    day = d.getDate().toString().padStart(2, "0");
                    month = d.toLocaleString("en-US", { month: "short" }).toUpperCase();
                    isNew = d.getTime() > Date.now() - 3 * 24 * 60 * 60 * 1000;
                  } else {
                    const parts = news.date.split(" ");
                    day = parts[0] || "01";
                    month = parts[1] || "SEP";
                  }
                } catch {
                  const parts = news.date.split(" ");
                  day = parts[0] || "01";
                  month = parts[1] || "SEP";
                }

                return (
                  <div key={news.id} className="notice-row">
                    <div className="notice-date-badge">
                      {isNew && <span className="badge-new">New</span>}
                      <span className="notice-day">{day}</span>
                      <span className="notice-month">{month}</span>
                    </div>
                    <div className="notice-content" style={{ display: "flex", alignItems: "center", justifyContent: "space-between", width: "100%", gap: "1rem" }}>
                      <div style={{ flex: 1 }}>
                        <div className="notice-meta">
                          <span className="badge-category">{news.tag || "News"}</span>
                          {news.urgent && <span className="badge-urgent">Urgent</span>}
                        </div>
                        <h4 className="notice-headline" style={{ margin: 0 }}>
                          <button
                            type="button"
                            onClick={() => setSelectedNews(news)}
                            style={{ textAlign: "left", background: "none", border: "none", padding: 0, font: "inherit", cursor: "pointer", color: "inherit" }}
                          >
                            {news.title}
                          </button>
                        </h4>
                      </div>
                      <div className="notice-action-links" style={{ flexShrink: 0 }}>
                        <button
                          type="button"
                          className="btn-pdf-view"
                          onClick={() => setSelectedNews(news)}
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
        notice={selectedNews}
        onClose={() => setSelectedNews(null)}
        onOpenPdf={openDocModal}
        formatDate={formatNewsDate}
      />
    </div>
  );
}
