"use client";

import React, { useState, useRef, useEffect } from "react";
import { Calendar, ChevronDown, ChevronLeft, ChevronRight, X } from "lucide-react";

interface CustomDatePickerProps {
  value: string; // YYYY-MM-DD or ""
  onChange: (val: string) => void;
  placeholder?: string;
  ariaLabel?: string;
  allowClear?: boolean;
}

const MONTH_NAMES = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December"
];

const SHORT_MONTHS = [
  "Jan", "Feb", "Mar", "Apr", "May", "Jun",
  "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"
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
  placeholder = "Select date...",
  ariaLabel = "Select date",
  allowClear = false,
}: CustomDatePickerProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [pickerMode, setPickerMode] = useState<"days" | "months" | "years">("days");
  const containerRef = useRef<HTMLDivElement>(null);

  const initialDate = value ? new Date(value + "T00:00:00") : new Date();
  const [viewYear, setViewYear] = useState(
    !isNaN(initialDate.getTime()) ? initialDate.getFullYear() : new Date().getFullYear()
  );
  const [viewMonth, setViewMonth] = useState(
    !isNaN(initialDate.getTime()) ? initialDate.getMonth() : new Date().getMonth()
  );
  const [yearPageStart, setYearPageStart] = useState(() => {
    const yr = !isNaN(initialDate.getTime()) ? initialDate.getFullYear() : new Date().getFullYear();
    return yr - 5;
  });

  useEffect(() => {
    if (value) {
      const m = value.match(/^(\d{4})-(\d{2})-(\d{2})$/);
      if (m) {
        const yr = Number(m[1]);
        setViewYear(yr);
        setViewMonth(Number(m[2]) - 1);
        setYearPageStart(yr - 5);
      }
    }
  }, [value]);

  useEffect(() => {
    const onClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false);
        setPickerMode("days");
      }
    };
    const onEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsOpen(false);
        setPickerMode("days");
      }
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

  const handlePrev = () => {
    if (pickerMode === "years") {
      setYearPageStart((y) => y - 12);
    } else if (pickerMode === "months") {
      setViewYear((y) => y - 1);
    } else if (viewMonth === 0) {
      setViewMonth(11);
      setViewYear((y) => y - 1);
    } else {
      setViewMonth((m) => m - 1);
    }
  };

  const handleNext = () => {
    if (pickerMode === "years") {
      setYearPageStart((y) => y + 12);
    } else if (pickerMode === "months") {
      setViewYear((y) => y + 1);
    } else if (viewMonth === 11) {
      setViewMonth(0);
      setViewYear((y) => y + 1);
    } else {
      setViewMonth((m) => m + 1);
    }
  };

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        onClick={() => {
          setIsOpen((prev) => !prev);
          setPickerMode("days");
        }}
        className={`w-full flex items-center justify-between border rounded-xl px-4 py-2.5 text-sm transition-all shadow-sm outline-none ${
          isOpen
            ? "bg-white border-red-500 ring-2 ring-red-500/20"
            : "bg-slate-50 border-slate-200 hover:border-slate-300"
        }`}
        aria-label={ariaLabel}
        aria-expanded={isOpen}
      >
        <span className="flex items-center gap-2.5">
          <Calendar className="w-4 h-4 text-slate-400" />
          <span className={value ? "text-slate-800 font-medium" : "text-slate-400"}>
            {value ? formatDisplay(value) : placeholder}
          </span>
        </span>
        {allowClear && value && (
          <span
            role="button"
            tabIndex={0}
            aria-label={`Clear ${ariaLabel}`}
            className="p-0.5 rounded-full text-slate-400 hover:text-slate-700 hover:bg-slate-200/70 transition-colors"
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
            <X className="w-3.5 h-3.5" />
          </span>
        )}
      </button>

      {isOpen && (
        <div
          className="absolute left-0 top-full mt-2 z-50 w-72 bg-white rounded-2xl shadow-xl border border-slate-200 p-4 animate-scale-in"
          role="dialog"
          aria-label={ariaLabel}
        >
          <div className="flex items-center justify-between mb-3">
            <button
              type="button"
              onClick={handlePrev}
              className="p-1.5 rounded-lg text-slate-500 hover:text-slate-800 hover:bg-slate-100 transition-colors"
              aria-label="Previous"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => setPickerMode((m) => (m === "months" ? "days" : "months"))}
                className={`inline-flex items-center gap-1 text-xs font-bold px-2.5 py-1.5 rounded-lg transition-colors ${
                  pickerMode === "months"
                    ? "bg-red-700 text-white shadow-sm"
                    : "bg-slate-100 text-slate-800 hover:bg-slate-200/80"
                }`}
              >
                <span>{MONTH_NAMES[viewMonth]}</span>
                <ChevronDown className={`w-3.5 h-3.5 transition-transform ${pickerMode === "months" ? "rotate-180" : ""}`} />
              </button>
              <button
                type="button"
                onClick={() => {
                  setYearPageStart(viewYear - 5);
                  setPickerMode((m) => (m === "years" ? "days" : "years"));
                }}
                className={`inline-flex items-center gap-1 text-xs font-bold px-2.5 py-1.5 rounded-lg transition-colors ${
                  pickerMode === "years"
                    ? "bg-red-700 text-white shadow-sm"
                    : "bg-slate-100 text-slate-800 hover:bg-slate-200/80"
                }`}
              >
                <span>{viewYear}</span>
                <ChevronDown className={`w-3.5 h-3.5 transition-transform ${pickerMode === "years" ? "rotate-180" : ""}`} />
              </button>
            </div>

            <button
              type="button"
              onClick={handleNext}
              className="p-1.5 rounded-lg text-slate-500 hover:text-slate-800 hover:bg-slate-100 transition-colors"
              aria-label="Next"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          {pickerMode === "months" ? (
            <div className="grid grid-cols-3 gap-1.5 py-1">
              {SHORT_MONTHS.map((label, idx) => {
                const isSelected = idx === viewMonth;
                return (
                  <button
                    key={label}
                    type="button"
                    onClick={() => {
                      setViewMonth(idx);
                      setPickerMode("days");
                    }}
                    className={`py-2.5 rounded-xl text-xs font-semibold transition-colors ${
                      isSelected
                        ? "bg-red-700 text-white shadow-sm"
                        : "text-slate-700 bg-slate-50 hover:bg-red-50 hover:text-red-700"
                    }`}
                  >
                    {label}
                  </button>
                );
              })}
            </div>
          ) : pickerMode === "years" ? (
            <div className="grid grid-cols-3 gap-1.5 py-1">
              {Array.from({ length: 12 }, (_, idx) => yearPageStart + idx).map((yr) => {
                const isSelected = yr === viewYear;
                return (
                  <button
                    key={yr}
                    type="button"
                    onClick={() => {
                      setViewYear(yr);
                      setPickerMode("days");
                    }}
                    className={`py-2.5 rounded-xl text-xs font-semibold transition-colors ${
                      isSelected
                        ? "bg-red-700 text-white shadow-sm"
                        : "text-slate-700 bg-slate-50 hover:bg-red-50 hover:text-red-700"
                    }`}
                  >
                    {yr}
                  </button>
                );
              })}
            </div>
          ) : (
            <>
              <div className="grid grid-cols-7 gap-1 mb-1.5 text-center">
                {WEEKDAYS.map((d) => (
                  <span key={d} className="text-[11px] font-semibold text-slate-400 py-1">
                    {d}
                  </span>
                ))}
              </div>

              <div className="grid grid-cols-7 gap-1">
                {Array.from({ length: firstDayOfMonth }).map((_, idx) => (
                  <span key={`empty-${idx}`} />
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
                        setPickerMode("days");
                      }}
                      className={`h-8 w-full rounded-lg text-xs font-medium transition-colors flex items-center justify-center ${
                        isSelected
                          ? "bg-red-700 text-white font-bold shadow-sm"
                          : isToday
                          ? "bg-red-50 text-red-700 font-bold border border-red-200"
                          : "text-slate-700 hover:bg-slate-100"
                      }`}
                    >
                      {day}
                    </button>
                  );
                })}
              </div>
            </>
          )}

          <div className="flex items-center justify-between pt-3 mt-3 border-t border-slate-100">
            <button
              type="button"
              onClick={() => {
                onChange(todayIso);
                setIsOpen(false);
                setPickerMode("days");
              }}
              className="text-xs font-semibold text-red-700 hover:text-red-800 px-2 py-1 rounded-md hover:bg-red-50 transition-colors"
            >
              Today
            </button>
            {allowClear && (
              <button
                type="button"
                onClick={() => {
                  onChange("");
                  setIsOpen(false);
                  setPickerMode("days");
                }}
                className="text-xs font-semibold text-slate-500 hover:text-slate-700 px-2 py-1 rounded-md hover:bg-slate-100 transition-colors"
              >
                Clear
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
