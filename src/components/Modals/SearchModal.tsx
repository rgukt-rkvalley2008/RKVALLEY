"use client";

import React, { useState, useEffect, useMemo, useRef } from "react";
import { useRouter } from "next/navigation";
import { useApp } from "@/context/AppContext";
import { RGUKT_DATA, Notice, Tender } from "@/data/rguktData";
import { fetchNotices } from "@/lib/db/notices";
import { fetchTenders } from "@/lib/db/tenders";
import { FacultyProfile } from "@/data/facultyData";
import {
  buildStaticSearchIndex,
  buildDynamicSearchIndex,
  searchSiteItems,
  SiteSearchResult,
} from "@/lib/siteSearch";
import { ArrowRight } from "lucide-react";

export default function SearchModal() {
  const { isSearchOpen, closeSearch, openDocModal } = useApp();
  const [query, setQuery] = useState("");
  const [dynamicItems, setDynamicItems] = useState<SiteSearchResult[]>([]);
  const hasLoadedDynamic = useRef(false);
  const router = useRouter();

  useEffect(() => {
    if (!isSearchOpen || hasLoadedDynamic.current) return;
    hasLoadedDynamic.current = true;
    Promise.all([
      fetchNotices().catch(() => RGUKT_DATA.notices as Notice[]),
      fetchTenders().catch(() => RGUKT_DATA.tenders as Tender[]),
      fetch("/api/faculty")
        .then((r) => (r.ok ? r.json() : []))
        .catch(() => [] as FacultyProfile[]),
    ]).then(([notices, tenders, faculty]) => {
      setDynamicItems(buildDynamicSearchIndex(notices, tenders, Array.isArray(faculty) ? faculty : []));
    });
  }, [isSearchOpen]);

  const staticItems = useMemo(() => buildStaticSearchIndex(), []);
  const allItems = useMemo(() => [...staticItems, ...dynamicItems], [staticItems, dynamicItems]);
  const matches = useMemo(() => searchSiteItems(allItems, query, 12), [allItems, query]);

  if (!isSearchOpen) return null;

  const handleSelect = (m: SiteSearchResult) => {
    closeSearch();
    setQuery("");
    if (m.link) {
      router.push(m.link);
    } else if (m.pdf) {
      openDocModal(m.pdf.title, m.pdf.name);
    }
  };

  return (
    <div className="modal-backdrop active" onClick={closeSearch} role="dialog" aria-modal="true">
      <div className="modal-window" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <span className="modal-title">Universal Quick Search</span>
          <button className="modal-close-btn" onClick={closeSearch} aria-label="Close Search">✕</button>
        </div>
        <div className="modal-body">
          <div className="search-modal-input-wrap">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="11" cy="11" r="8"></circle>
              <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
            </svg>
            <input
              type="text"
              autoFocus
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search any word across pages, notices, news, faculty, departments..."
            />
          </div>

          <ul className="search-results-list">
            {matches.length === 0 ? (
              <li style={{ padding: "1rem", textAlign: "center", color: "#94a3b8" }}>
                No matching results found for &ldquo;{query}&rdquo;
              </li>
            ) : (
              matches.map((m) => (
                <li key={m.id} className="search-result-item" onClick={() => handleSelect(m)}>
                  <div>
                    <span style={{ fontSize: "0.7rem", fontWeight: 700, color: "var(--accent-royal)", textTransform: "uppercase" }}>
                      {m.type}
                    </span>
                    <h5 style={{ fontSize: "0.92rem", color: "var(--primary-dark)" }}>{m.title}</h5>
                    <p style={{ fontSize: "0.78rem", color: "#64748b" }}>{m.info}</p>
                  </div>
                  <span style={{ fontSize: "0.8rem", color: "var(--accent-royal)" }}>
                    <ArrowRight size={16} style={{ display: "inline-block", marginLeft: "4px", verticalAlign: "middle" }} />
                  </span>
                </li>
              ))
            )}
          </ul>
        </div>
      </div>
    </div>
  );
}
