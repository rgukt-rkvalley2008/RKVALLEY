"use client";

import React, { useState, useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { Notice } from "@/data/rguktData";
import { printNoticeCircular } from "@/lib/printNotice";
import { linkifyText } from "@/lib/linkify";
import { Calendar, AlertCircle, X, Printer, ExternalLink } from "lucide-react";

interface NoticeDetailModalProps {
  notice: Notice | null;
  onClose: () => void;
  onOpenPdf: (title: string, pdfName: string) => void;
  formatDate: (dateStr: string) => string;
}

export default function NoticeDetailModal({
  notice,
  onClose,
  onOpenPdf,
  formatDate,
}: NoticeDetailModalProps) {
  const [mounted, setMounted] = useState(false);
  const [modalSize, setModalSize] = useState<"auto" | "wide" | "full">("auto");
  const [customDimensions, setCustomDimensions] = useState<{ width: number; height: number } | null>(null);
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  const isOpen = Boolean(notice);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onCloseRef.current();
    };
    const prevBodyOverflowY = document.body.style.overflowY;
    const prevHtmlOverflowY = document.documentElement.style.overflowY;
    document.body.style.overflowY = "hidden";
    document.documentElement.style.overflowY = "hidden";
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflowY = prevBodyOverflowY;
      document.documentElement.style.overflowY = prevHtmlOverflowY;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  const handleResizeStart = (e: React.PointerEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    const card = e.currentTarget.parentElement;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const startX = e.clientX;
    const startY = e.clientY;
    const startW = rect.width;
    const startH = rect.height;

    const onPointerMove = (moveEvt: PointerEvent) => {
      const nextW = Math.min(Math.max(startW + (moveEvt.clientX - startX) * 2, 340), window.innerWidth * 0.96);
      const nextH = Math.min(Math.max(startH + (moveEvt.clientY - startY) * 2, 280), window.innerHeight * 0.92);
      setCustomDimensions({ width: Math.round(nextW), height: Math.round(nextH) });
    };

    const onPointerUp = () => {
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
    };

    window.addEventListener("pointermove", onPointerMove);
    window.addEventListener("pointerup", onPointerUp);
  };

  if (!mounted || !notice) return null;

  return createPortal(
    <div
      className="notice-modal-overlay"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="notice-modal-title"
      style={{ zIndex: 999999, overscrollBehavior: "contain" }}
    >
      <div
        className="notice-modal-card"
        onClick={(e) => e.stopPropagation()}
        style={{
          position: "relative",
          width: customDimensions
            ? `${customDimensions.width}px`
            : modalSize === "full"
              ? "96vw"
              : modalSize === "wide"
                ? "min(95vw, 1200px)"
                : "min(94vw, 960px)",
          height: customDimensions ? `${customDimensions.height}px` : undefined,
          maxWidth: "96vw",
          minWidth: "min(340px, 94vw)",
          maxHeight: modalSize === "full" ? "94vh" : "92vh",
          minHeight: "320px",
          display: "flex",
          flexDirection: "column",
          overflow: "hidden",
          borderRadius: "16px",
          boxShadow: "0 25px 50px -12px rgba(0,0,0,0.25)",
          background: "#ffffff",
          transition: customDimensions ? "none" : "width 0.2s ease, max-height 0.2s ease"
        }}
      >
        <div
          style={{
            padding: "1.5rem 2rem 1.15rem",
            borderBottom: "1px solid #e2e8f0",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-start",
            gap: "1rem"
          }}
        >
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", flexWrap: "wrap", marginBottom: "0.6rem" }}>
              <span style={{ fontSize: "0.85rem", fontWeight: 600, color: "#64748b", display: "inline-flex", alignItems: "center", gap: "0.35rem" }}>
                <Calendar size={15} color="#800020" /> {formatDate(notice.date)}
              </span>
              <span style={{ fontSize: "0.8rem", fontWeight: 600, background: "#fdf2f4", color: "var(--primary-maroon)", padding: "0.2rem 0.65rem", borderRadius: "99px" }}>
                {notice.category || "General"}
              </span>
              {notice.urgent && (
                <span style={{ fontSize: "0.75rem", fontWeight: 700, background: "#ef4444", color: "#fff", padding: "0.2rem 0.65rem", borderRadius: "99px", display: "inline-flex", alignItems: "center", gap: "4px" }}>
                  <AlertCircle size={12} /> Urgent
                </span>
              )}
            </div>
            <h3 id="notice-modal-title" style={{ margin: 0, fontSize: "1.45rem", fontWeight: 700, lineHeight: 1.4, color: "#0f172a" }}>
              {notice.title}
            </h3>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: "0.4rem", flexShrink: 0 }}>
            <div
              role="group"
              aria-label="Adjust popup width"
              style={{
                display: "inline-flex",
                background: "#f1f5f9",
                borderRadius: "8px",
                padding: "2px",
                gap: "2px"
              }}
            >
              {(["auto", "wide", "full"] as const).map((sizeKey) => (
                <button
                  key={sizeKey}
                  type="button"
                  onClick={() => {
                    setCustomDimensions(null);
                    setModalSize(sizeKey);
                  }}
                  style={{
                    border: "none",
                    borderRadius: "6px",
                    padding: "0.28rem 0.55rem",
                    fontSize: "0.75rem",
                    fontWeight: 600,
                    textTransform: "capitalize",
                    cursor: "pointer",
                    background: !customDimensions && modalSize === sizeKey ? "var(--primary-maroon)" : "transparent",
                    color: !customDimensions && modalSize === sizeKey ? "#ffffff" : "#475569",
                    transition: "all 0.15s ease"
                  }}
                >
                  {sizeKey}
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={onClose}
              style={{
                background: "#f1f5f9",
                border: "none",
                color: "#475569",
                width: "36px",
                height: "36px",
                borderRadius: "50%",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                cursor: "pointer",
                flexShrink: 0
              }}
              aria-label="Close Notice Details"
            >
              <X size={20} />
            </button>
          </div>
        </div>

        <div style={{ padding: "2rem 2.25rem", overflowY: "auto", overscrollBehavior: "contain", flex: 1, minHeight: "220px" }}>
          <div style={{ color: "#1e293b", lineHeight: 1.8, fontSize: "1.05rem", whiteSpace: "pre-line", textDecoration: "none" }}>
            {linkifyText(
              notice.summary ||
                "Please refer to the attached official circular PDF for comprehensive guidelines, schedules, and instructions."
            )}
          </div>
        </div>

        <div
          style={{
            padding: "1.25rem 2.25rem",
            background: "#f8fafc",
            borderTop: "1px solid #e2e8f0",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: "1rem"
          }}
        >
          <button
            type="button"
            onClick={() => printNoticeCircular(notice, formatDate(notice.date))}
            style={{
              background: "#ffffff",
              border: "1px solid #cbd5e1",
              borderRadius: "8px",
              padding: "0.6rem 1.15rem",
              fontSize: "0.9rem",
              fontWeight: 600,
              color: "#475569",
              display: "inline-flex",
              alignItems: "center",
              gap: "0.5rem",
              cursor: "pointer"
            }}
          >
            <Printer size={16} /> Print
          </button>

          <div style={{ display: "flex", gap: "0.75rem" }}>
            <button
              type="button"
              onClick={onClose}
              className="btn"
              style={{
                background: "#e2e8f0",
                color: "#334155",
                border: "none",
                borderRadius: "8px",
                padding: "0.65rem 1.35rem",
                fontSize: "0.9rem",
                fontWeight: 600,
                cursor: "pointer"
              }}
            >
              Close
            </button>
            {notice.pdfName && (
              <button
                type="button"
                onClick={() => {
                  const n = notice;
                  onClose();
                  onOpenPdf(n.title, n.pdfName);
                }}
                className="btn btn-primary"
                style={{
                  borderRadius: "8px",
                  padding: "0.65rem 1.5rem",
                  fontSize: "0.9rem",
                  fontWeight: 600,
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "0.5rem"
                }}
              >
                <ExternalLink size={16} /> View Attached PDF
              </button>
            )}
          </div>
        </div>

        <div
          className="custom-modal-resize-handle"
          onPointerDown={handleResizeStart}
          title="Drag to resize"
          aria-hidden="true"
        />
      </div>
    </div>,
    document.body
  );
}
