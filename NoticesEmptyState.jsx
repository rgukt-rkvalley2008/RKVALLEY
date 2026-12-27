// NoticesEmptyState.jsx
// Drop-in empty state for the Notice Board (works in Next.js / React, no extra libraries).
// Usage:  {notices.length === 0 && <NoticesEmptyState />}

export default function NoticesEmptyState({
  message = "No circulars or notices found matching your criteria.",
}) {
  return (
    <div className="ne-wrap" role="status" aria-live="polite">
      <svg
        className="ne-art"
        viewBox="0 0 220 170"
        width="220"
        height="170"
        aria-hidden="true"
      >
        {/* soft ground shadow */}
        <ellipse className="ne-shadow" cx="110" cy="152" rx="62" ry="7" />

        {/* notice sheet */}
        <g className="ne-sheet">
          <rect x="52" y="22" width="116" height="124" rx="10" className="ne-paper" />
          {/* pin */}
          <circle cx="110" cy="22" r="7" className="ne-pin" />
          <circle cx="108" cy="20" r="2" className="ne-pin-shine" />
          {/* title bar + text lines (they "light up" as the lens passes) */}
          <rect x="68" y="46" width="52" height="8" rx="4" className="ne-line ne-l1" />
          <rect x="68" y="66" width="84" height="6" rx="3" className="ne-line ne-l2" />
          <rect x="68" y="80" width="76" height="6" rx="3" className="ne-line ne-l3" />
          <rect x="68" y="94" width="84" height="6" rx="3" className="ne-line ne-l4" />
          <rect x="68" y="108" width="58" height="6" rx="3" className="ne-line ne-l5" />
          <rect x="68" y="122" width="70" height="6" rx="3" className="ne-line ne-l6" />
        </g>

        {/* magnifier sweeping over the sheet */}
        <g className="ne-lens">
          <circle cx="0" cy="0" r="22" className="ne-glass" />
          <circle cx="0" cy="0" r="22" className="ne-rim" />
          <line x1="16" y1="16" x2="34" y2="34" className="ne-handle" />
          {/* little "not found" mark inside the lens */}
          <g className="ne-x">
            <line x1="-6" y1="-6" x2="6" y2="6" />
            <line x1="6" y1="-6" x2="-6" y2="6" />
          </g>
        </g>
      </svg>

      <p className="ne-text">{message}</p>

      <style>{`
        .ne-wrap {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 6px;
          padding: 40px 16px 48px;
          --maroon: #8a0f2b;
          --maroon-dark: #5f0a1e;
          --maroon-soft: #f6e6ea;
          --ink-muted: #8a94a6;
        }
        .ne-art { overflow: visible; }

        .ne-shadow { fill: rgba(95, 10, 30, 0.10); transform-origin: 110px 152px; animation: ne-shadow 4.2s ease-in-out infinite; }

        /* paper floats gently */
        .ne-sheet { animation: ne-float 4.2s ease-in-out infinite; transform-origin: 110px 84px; }
        .ne-paper { fill: #fff; stroke: #e7d3d8; stroke-width: 2; }
        .ne-pin { fill: var(--maroon); }
        .ne-pin-shine { fill: #fff; opacity: .55; }
        .ne-line { fill: #efe3e6; animation: ne-scan-line 4.2s ease-in-out infinite; }
        .ne-l1 { fill: #e6cfd5; animation-name: ne-scan-title; animation-delay: .35s; }
        .ne-l2 { animation-delay: .55s; }
        .ne-l3 { animation-delay: .75s; }
        .ne-l4 { animation-delay: .95s; }
        .ne-l5 { animation-delay: 1.15s; }
        .ne-l6 { animation-delay: 1.35s; }

        /* magnifier path: top-left -> down the sheet -> back */
        .ne-lens {
          transform: translate(86px, 56px);
          animation: ne-search 4.2s ease-in-out infinite;
        }
        .ne-glass { fill: rgba(138, 15, 43, 0.07); }
        .ne-rim { fill: none; stroke: var(--maroon); stroke-width: 5; }
        .ne-handle { stroke: var(--maroon-dark); stroke-width: 8; stroke-linecap: round; }
        .ne-x line { stroke: var(--maroon); stroke-width: 3; stroke-linecap: round; }
        .ne-x { opacity: 0; transform-origin: 0 0; animation: ne-x 4.2s ease-in-out infinite; }

        .ne-text {
          margin: 10px 0 0;
          font-size: 1.05rem;
          color: var(--ink-muted);
          text-align: center;
          animation: ne-text-in .6s ease both;
        }

        @keyframes ne-float {
          0%, 100% { transform: translateY(0) rotate(-.6deg); }
          50%      { transform: translateY(-6px) rotate(.6deg); }
        }
        @keyframes ne-shadow {
          0%, 100% { transform: scaleX(1);   opacity: 1; }
          50%      { transform: scaleX(.86); opacity: .7; }
        }
        @keyframes ne-search {
          0%   { transform: translate(86px, 56px); }
          22%  { transform: translate(128px, 76px); }
          46%  { transform: translate(92px, 102px); }
          70%  { transform: translate(126px, 118px); }
          88%  { transform: translate(110px, 84px); }
          100% { transform: translate(86px, 56px); }
        }
        @keyframes ne-scan-line {
          0%, 100% { fill: #efe3e6; }
          12%      { fill: #d9a9b6; }
          24%      { fill: #efe3e6; }
        }
        @keyframes ne-scan-title {
          0%, 100% { fill: #e6cfd5; }
          12%      { fill: #b4546b; }
          24%      { fill: #e6cfd5; }
        }
        /* the "x" pops in when the lens settles in the middle: nothing found */
        @keyframes ne-x {
          0%, 78%  { opacity: 0; transform: scale(.4); }
          88%      { opacity: 1; transform: scale(1.15); }
          94%      { opacity: 1; transform: scale(1); }
          100%     { opacity: 0; transform: scale(.4); }
        }
        @keyframes ne-text-in {
          from { opacity: 0; transform: translateY(6px); }
          to   { opacity: 1; transform: translateY(0); }
        }

        @media (prefers-reduced-motion: reduce) {
          .ne-sheet, .ne-shadow, .ne-lens, .ne-line, .ne-x, .ne-text { animation: none !important; }
          .ne-lens { transform: translate(110px, 84px); }
          .ne-x { opacity: 1; }
        }
      `}</style>
    </div>
  );
}
