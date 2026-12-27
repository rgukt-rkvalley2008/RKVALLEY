import React from "react";

const TOKEN_REGEX =
  /((?:https?:\/\/|www\.)[^\s<>()]+|[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}|(?<!\d)(?:\+\d{1,3}[\s-]?)?\d{5}[\s-]?\d{5}(?!\d)|(?<!\d)\+\d{1,3}[\s-]?\d{4,6}[\s-]?\d{4,6}(?!\d))/g;

function splitTrailingPunctuation(token: string): { core: string; trailing: string } {
  const match = token.match(/^(.*?)([.,;:!?)\]]+)$/);
  if (!match) return { core: token, trailing: "" };
  // Keep balanced parentheses in URLs if any
  if (match[2].startsWith(")") && token.includes("(")) {
    return { core: token, trailing: "" };
  }
  return { core: match[1], trailing: match[2] };
}

function classifyToken(core: string): { href: string; external: boolean } | null {
  if (/^https?:\/\//i.test(core)) {
    return { href: core, external: true };
  }
  if (/^www\./i.test(core)) {
    return { href: `https://${core}`, external: true };
  }
  if (/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(core)) {
    return { href: `mailto:${core}`, external: false };
  }
  const digits = core.replace(/[^\d+]/g, "");
  if (digits.replace("+", "").length >= 10) {
    return { href: `tel:${digits}`, external: false };
  }
  return null;
}

/**
 * Converts URLs, email addresses, and phone numbers in plain text into clickable React links.
 */
export function linkifyText(text: string): React.ReactNode[] {
  if (!text) return [];
  const parts = text.split(TOKEN_REGEX);
  return parts.map((part, idx) => {
    if (!part) return null;
    const { core, trailing } = splitTrailingPunctuation(part);
    const linkInfo = classifyToken(core);
    if (!linkInfo) {
      return <React.Fragment key={idx}>{part}</React.Fragment>;
    }
    return (
      <React.Fragment key={idx}>
        <a
          href={linkInfo.href}
          target={linkInfo.external ? "_blank" : undefined}
          rel={linkInfo.external ? "noopener noreferrer" : undefined}
          style={{
            color: "var(--primary-maroon, #7a0019)",
            textDecoration: "underline",
            textUnderlineOffset: "3px",
            fontWeight: 500,
            wordBreak: "break-word"
          }}
        >
          {core}
        </a>
        {trailing}
      </React.Fragment>
    );
  });
}

/**
 * Converts URLs, email addresses, and phone numbers in already HTML-escaped text into <a> tags.
 */
export function linkifyEscapedHtml(escapedText: string): string {
  if (!escapedText) return "";
  return escapedText.replace(TOKEN_REGEX, (match) => {
    const { core, trailing } = splitTrailingPunctuation(match);
    const linkInfo = classifyToken(core);
    if (!linkInfo) return match;
    const targetAttr = linkInfo.external ? ' target="_blank" rel="noopener noreferrer"' : "";
    return `<a href="${linkInfo.href}"${targetAttr} style="color:#7a0019;text-decoration:underline;">${core}</a>${trailing}`;
  });
}
