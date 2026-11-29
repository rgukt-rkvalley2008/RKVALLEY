"use client";

import React, { useState, useRef, useEffect } from "react";
import { Calendar, RotateCcw, FileText, AlertCircle, ArrowUpDown, ChevronDown, Check } from "lucide-react";
import {
  DatePreset,
  NoticeFilterState,
  SortOrder,
  getPresetRange,
} from "@/lib/noticeFilters";
import CustomDatePicker from "./CustomDatePicker";

interface DateFilterBarProps {
  filters: NoticeFilterState;
  onChange: (next: NoticeFilterState) => void;
  onReset: () => void;
  totalCount: number;
  filteredCount: number;
  hasExtraActive?: boolean;
}

const PRESETS: { key: DatePreset; label: string }[] = [
  { key: "all", label: "All Dates" },
  { key: "today", label: "Today" },
  { key: "7d", label: "Last 7 Days" },
  { key: "30d", label: "Last 30 Days" },
];

const SORT_OPTIONS: { key: SortOrder; label: string }[] = [
  { key: "newest", label: "Newest First" },
  { key: "oldest", label: "Oldest First" },
];

export default function DateFilterBar({
  filters,
  onChange,
  onReset,
  totalCount,
  filteredCount,
  hasExtraActive = false,
}: DateFilterBarProps) {
  const [sortOpen, setSortOpen] = useState(false);
  const sortRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onClickOutside = (e: MouseEvent) => {
      if (sortRef.current && !sortRef.current.contains(e.target as Node)) {
        setSortOpen(false);
      }
    };
    const onEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSortOpen(false);
    };
    document.addEventListener("mousedown", onClickOutside);
    document.addEventListener("keydown", onEscape);
    return () => {
      document.removeEventListener("mousedown", onClickOutside);
      document.removeEventListener("keydown", onEscape);
    };
  }, []);

  const isDirty =
    hasExtraActive ||
    filters.datePreset !== "all" ||
    Boolean(filters.fromDate) ||
    Boolean(filters.toDate) ||
    filters.urgentOnly ||
    filters.hasPdfOnly ||
    filters.sortOrder !== "newest";

  const handlePresetClick = (preset: DatePreset) => {
    const { from, to } = getPresetRange(preset);
    onChange({
      ...filters,
      datePreset: preset,
      fromDate: from,
      toDate: to,
    });
  };

  const activeSortLabel = SORT_OPTIONS.find((o) => o.key === filters.sortOrder)?.label || "Newest First";

  return (
    <div className="date-filter-bar" aria-label="Date range and attribute filters">
      <div className="date-filter-group">
        <span className="date-filter-label">
          <Calendar size={14} /> Date:
        </span>
        <div className="date-presets">
          {PRESETS.map((p) => (
            <button
              key={p.key}
              type="button"
              onClick={() => handlePresetClick(p.key)}
              className={`date-preset-btn ${filters.datePreset === p.key ? "active" : ""}`}
            >
              {p.label}
            </button>
          ))}
        </div>
        <div className="date-range-inputs">
          <CustomDatePicker
            value={filters.fromDate}
            onChange={(val) =>
              onChange({
                ...filters,
                datePreset: val || filters.toDate ? "custom" : "all",
                fromDate: val,
              })
            }
            placeholder="From date"
            ariaLabel="From date"
          />
          <span className="date-range-sep">to</span>
          <CustomDatePicker
            value={filters.toDate}
            onChange={(val) =>
              onChange({
                ...filters,
                datePreset: filters.fromDate || val ? "custom" : "all",
                toDate: val,
              })
            }
            placeholder="To date"
            ariaLabel="To date"
          />
        </div>
      </div>

      <div className="date-filter-actions">
        <button
          type="button"
          onClick={() => onChange({ ...filters, urgentOnly: !filters.urgentOnly })}
          className={`filter-chip-btn ${filters.urgentOnly ? "active" : ""}`}
        >
          <AlertCircle size={13} /> Urgent Only
        </button>

        <button
          type="button"
          onClick={() => onChange({ ...filters, hasPdfOnly: !filters.hasPdfOnly })}
          className={`filter-chip-btn ${filters.hasPdfOnly ? "active" : ""}`}
        >
          <FileText size={13} /> With PDF
        </button>

        <div ref={sortRef} className="custom-sort-dropdown">
          <button
            type="button"
            onClick={() => setSortOpen((prev) => !prev)}
            className={`custom-sort-trigger ${sortOpen ? "open" : ""}`}
            aria-haspopup="listbox"
            aria-expanded={sortOpen}
            aria-label="Sort order"
          >
            <ArrowUpDown size={13} />
            <span>{activeSortLabel}</span>
            <ChevronDown size={13} className={`custom-sort-chevron ${sortOpen ? "open" : ""}`} />
          </button>

          {sortOpen && (
            <ul className="custom-sort-menu" role="listbox" aria-label="Sort order options">
              {SORT_OPTIONS.map((opt) => {
                const isActive = opt.key === filters.sortOrder;
                return (
                  <li key={opt.key} role="option" aria-selected={isActive}>
                    <button
                      type="button"
                      onClick={() => {
                        onChange({ ...filters, sortOrder: opt.key });
                        setSortOpen(false);
                      }}
                      className={`custom-sort-option ${isActive ? "active" : ""}`}
                    >
                      <span>{opt.label}</span>
                      {isActive && <Check size={13} className="custom-sort-check" />}
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        <span className="filter-result-count">
          Showing {filteredCount} of {totalCount}
        </span>

        {isDirty && (
          <button type="button" onClick={onReset} className="filter-reset-btn">
            <RotateCcw size={13} /> Clear
          </button>
        )}
      </div>
    </div>
  );
}
