"use client";

import React, { useState, useRef, useEffect, useMemo } from "react";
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

export default function InlineSearch() {
  const [query, setQuery] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const [dynamicItems, setDynamicItems] = useState<SiteSearchResult[]>([]);
  const hasLoadedDynamic = useRef(false);
  const router = useRouter();
  const { openDocModal } = useApp();
  const wrapperRef = useRef<HTMLDivElement>(null);

  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!isOpen || hasLoadedDynamic.current) return;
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
  }, [isOpen]);

  const staticItems = useMemo(() => buildStaticSearchIndex(), []);
  const allItems = useMemo(() => [...staticItems, ...dynamicItems], [staticItems, dynamicItems]);
  const matches = useMemo(() => searchSiteItems(allItems, query, 15), [allItems, query]);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target as Node)) {
        setIsOpen(false);
        // Only collapse if there is no query typed
        if (!inputRef.current?.value) {
          setIsExpanded(false);
        }
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSelect = (m: SiteSearchResult) => {
    setIsOpen(false);
    setQuery("");
    setIsExpanded(false);
    if (m.link) {
      router.push(m.link);
    } else if (m.pdf) {
      openDocModal(m.pdf.title, m.pdf.name);
    }
  };

  const handleExpand = () => {
    setIsExpanded(true);
    setTimeout(() => {
      inputRef.current?.focus();
    }, 100);
  };

  return (
    <div className="inline-search-container" ref={wrapperRef} style={{ position: "relative" }}>
      <div className={`btn-nav-search ${isExpanded ? 'expanded' : ''}`} onClick={handleExpand}>
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" style={{ flexShrink: 0 }}>
          <circle cx="11" cy="11" r="8"></circle>
          <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
        </svg>
        
        {!isExpanded && (
          <span className="search-placeholder-text">Search</span>
        )}

        <input 
          ref={inputRef}
          type="text" 
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            if (!isOpen) setIsOpen(true);
          }}
          onFocus={() => setIsOpen(true)}
          placeholder="Search anything on site..." 
          className="search-input"
        />
      </div>

      {isOpen && (
        <div className="inline-search-dropdown-menu">
          {matches.length === 0 ? (
            <div style={{ padding: "1.5rem", textAlign: "center", color: "#94a3b8", fontSize: "0.9rem" }}>
              No matching results found for &ldquo;{query}&rdquo;
            </div>
          ) : (
            <ul style={{ listStyle: "none", margin: 0, padding: "0.5rem" }}>
              {matches.slice(0, 8).map((m, idx) => (
                <li key={idx} onClick={() => handleSelect(m)} style={{
                  padding: "0.75rem 1rem",
                  cursor: "pointer",
                  borderRadius: "8px",
                  transition: "background 0.2s"
                }}
                onMouseOver={(e) => e.currentTarget.style.background = "#f8fafc"}
                onMouseOut={(e) => e.currentTarget.style.background = "transparent"}
                >
                  <div style={{ fontSize: "0.65rem", fontWeight: 700, color: "var(--accent-royal)", textTransform: "uppercase", marginBottom: "0.2rem" }}>
                    {m.type}
                  </div>
                  <div style={{ fontSize: "0.95rem", color: "var(--primary-dark)", fontWeight: 600, marginBottom: "0.15rem" }}>{m.title}</div>
                  <div style={{ fontSize: "0.8rem", color: "#64748b" }}>{m.info}</div>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  );
}
