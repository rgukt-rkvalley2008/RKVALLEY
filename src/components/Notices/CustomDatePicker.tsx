"use client";

import React, { useState, useRef, useEffect } from "react";
import { Calendar, ChevronLeft, ChevronRight, X } from "lucide-react";

interface CustomDatePickerProps {
  value: string; // YYYY-MM-DD or ""
  onChange: (val: string) => void;
  placeholder: string;
  ariaLabel: string;
}

const MONTH_NAMES = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December"
];

const WEEKDAYS = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];

function toIso(year: number, month: number, day: number): string {
  return `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
}

function formatDisplay(iso: string): string {
  const m = iso.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (!m) return iso;
  const d = new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]));
  return d.toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" });
}

export default function CustomDatePicker({
  value,
  onChange,
  placeholder,
  ariaLabel,
}: CustomDatePickerProps) {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const initialDate = value ? new Date(value + "T00:00:00") : new Date();
  const [viewYear, setViewYear] = useState(
    !isNaN(initialDate.getTime()) ? initialDate.getFullYear() : new Date().getFullYear()
  );
  const [viewMonth, setViewMonth] = useState(
    !isNaN(initialDate.getTime()) ? initialDate.getMonth() : new Date().getMonth()
  );

  useEffect(() => {
    if (value) {
      const m = value.match(/^(\d{4})-(\d{2})-(\d{2})$/);
      if (m) {
        setViewYear(Number(m[1]));
        setViewMonth(Number(m[2]) - 1);
      }
    }
  }, [value]);

  useEffect(() => {
    const onClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    const onEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsOpen(false);
    };
    document.addEventListener("mousedown", onClickOutside);
    document.addEventListener("keydown", onEscape);
    return () => {
      document.removeEventListener("mousedown", onClickOutside);
      document.removeEventListener("keydown", onEscape);
    };
  }, []);

  const firstDayOfMonth = new Date(viewYear, viewMonth, 1).getDay();
  const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();
  const now = new Date();
  const todayIso = toIso(now.getFullYear(), now.getMonth(), now.getDate());

  const prevMonth = () => {
    if (viewMonth === 0) {
      setViewMonth(11);
      setViewYear((y) => y - 1);
    } else {
      setViewMonth((m) => m - 1);
    }
  };

  const nextMonth = () => {
    if (viewMonth === 11) {
      setViewMonth(0);
      setViewYear((y) => y + 1);
    } else {
      setViewMonth((m) => m + 1);
    }
  };

  return (
    <div ref={containerRef} className="custom-date-picker">
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        className={`custom-date-trigger ${value ? "has-value" : ""} ${isOpen ? "open" : ""}`}
        aria-label={ariaLabel}
        aria-expanded={isOpen}
      >
        <Calendar size={13} className="custom-date-icon" />
        <span className="custom-date-text">{value ? formatDisplay(value) : placeholder}</span>
        {value && (
          <span
            role="button"
            tabIndex={0}
            aria-label={`Clear ${ariaLabel}`}
            className="custom-date-clear"
            onClick={(e) => {
              e.stopPropagation();
              onChange("");
            }}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.stopPropagation();
                onChange("");
              }
            }}
          >
            <X size={12} />
          </span>
        )}
      </button>

      {isOpen && (
        <div className="custom-calendar-popover" role="dialog" aria-label={ariaLabel}>
          <div className="custom-cal-header">
            <button type="button" onClick={prevMonth} className="custom-cal-nav" aria-label="Previous month">
              <ChevronLeft size={15} />
            </button>
            <span className="custom-cal-title">
              {MONTH_NAMES[viewMonth]} {viewYear}
            </span>
            <button type="button" onClick={nextMonth} className="custom-cal-nav" aria-label="Next month">
              <ChevronRight size={15} />
            </button>
          </div>

          <div className="custom-cal-weekdays">
            {WEEKDAYS.map((d) => (
              <span key={d}>{d}</span>
            ))}
          </div>

          <div className="custom-cal-grid">
            {Array.from({ length: firstDayOfMonth }).map((_, idx) => (
              <span key={`empty-${idx}`} className="custom-cal-empty" />
            ))}
            {Array.from({ length: daysInMonth }).map((_, idx) => {
              const day = idx + 1;
              const iso = toIso(viewYear, viewMonth, day);
              const isSelected = iso === value;
              const isToday = iso === todayIso;
              return (
                <button
                  key={iso}
                  type="button"
                  onClick={() => {
                    onChange(iso);
                    setIsOpen(false);
                  }}
                  className={`custom-cal-day ${isSelected ? "selected" : ""} ${isToday ? "today" : ""}`}
                >
                  {day}
                </button>
              );
            })}
          </div>

          <div className="custom-cal-footer">
            <button
              type="button"
              onClick={() => {
                onChange(todayIso);
                setIsOpen(false);
              }}
              className="custom-cal-foot-btn"
            >
              Today
            </button>
            <button
              type="button"
              onClick={() => {
                onChange("");
                setIsOpen(false);
              }}
              className="custom-cal-foot-btn muted"
            >
              Clear
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
