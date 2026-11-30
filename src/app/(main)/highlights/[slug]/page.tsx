import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import Breadcrumb from "@/components/Common/Breadcrumb";
import { HERO_HIGHLIGHTS, getHeroHighlightBySlug } from "@/data/heroHighlightsData";
import { ArrowLeft, CheckCircle2 } from "lucide-react";

interface HighlightPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return HERO_HIGHLIGHTS.map((item) => ({ slug: item.slug }));
}

export default async function HighlightDetailPage({ params }: HighlightPageProps) {
  const { slug } = await params;
  const highlight = getHeroHighlightBySlug(slug);

  if (!highlight) {
    notFound();
  }

  return (
    <div className="page-view-container">
      <Breadcrumb title={highlight.title} category="Campus Highlight" />

      <div style={{ width: "100%", maxWidth: "1100px", margin: "0 auto", padding: "0 1.5rem 3rem" }}>
        <div
          style={{
            background: "#ffffff",
            border: "1px solid var(--border-subtle)",
            borderRadius: "var(--radius-lg)",
            overflow: "hidden",
            boxShadow: "var(--shadow-sm)",
          }}
        >
          {/* Image on top */}
          <div style={{ width: "100%", maxHeight: "520px", overflow: "hidden", background: "#0f172a" }}>
            <img
              src={highlight.imageUrl}
              alt={highlight.title}
              style={{
                width: "100%",
                height: "100%",
                maxHeight: "520px",
                objectFit: "cover",
                objectPosition: "center",
                display: "block",
              }}
            />
          </div>

          {/* Header & Description */}
          <div style={{ padding: "2rem 2.25rem 2.5rem" }}>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "flex-start",
                flexWrap: "wrap",
                gap: "1rem",
                marginBottom: "1.5rem",
                paddingBottom: "1.25rem",
                borderBottom: "1px solid var(--border-subtle)",
              }}
            >
              <div>
                <span className="section-tag">{highlight.badge}</span>
                <h1
                  style={{
                    margin: "0.35rem 0 0.5rem",
                    fontSize: "clamp(1.5rem, 2.5vw, 2.15rem)",
                    color: "var(--primary-dark)",
                    fontWeight: 800,
                    lineHeight: 1.2,
                  }}
                >
                  {highlight.title}
                </h1>
                <p style={{ color: "var(--text-muted)", fontSize: "1rem", margin: 0, maxWidth: "780px" }}>
                  {highlight.subtitle}
                </p>
              </div>

              <Link href="/home" className="btn-back-light" style={{ flexShrink: 0 }}>
                <ArrowLeft size={15} /> Back to Home
              </Link>
            </div>

            {/* Full Description */}
            <div style={{ display: "flex", flexDirection: "column", gap: "1rem", color: "#334155", fontSize: "1rem", lineHeight: 1.75 }}>
              {highlight.paragraphs.map((p, idx) => (
                <p key={idx} style={{ margin: 0 }}>
                  {p}
                </p>
              ))}
            </div>

            {/* Key Highlights */}
            {highlight.highlights.length > 0 && (
              <div
                style={{
                  marginTop: "2rem",
                  padding: "1.5rem",
                  background: "#f8fafc",
                  borderRadius: "12px",
                  border: "1px solid var(--border-subtle)",
                }}
              >
                <h2 style={{ fontSize: "1rem", fontWeight: 700, color: "var(--primary-maroon)", margin: "0 0 1rem", textTransform: "uppercase", letterSpacing: "0.04em" }}>
                  Key Highlights
                </h2>
                <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "0.75rem" }}>
                  {highlight.highlights.map((item, idx) => (
                    <li key={idx} style={{ display: "flex", alignItems: "flex-start", gap: "0.65rem", color: "#1e293b", fontSize: "0.95rem" }}>
                      <CheckCircle2 size={18} style={{ color: "var(--primary-maroon)", flexShrink: 0, marginTop: "2px" }} />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
