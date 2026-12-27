"use client";

import React, { useState, useRef, useEffect } from "react";
import { Globe, ChevronDown, Check } from "lucide-react";
import { useApp, SUPPORTED_LANGUAGES, type SupportedLang } from "@/context/AppContext";

interface LanguageDropdownProps {
  variant?: "topbar" | "navbar" | "drawer";
  onSelectComplete?: () => void;
}

const SHORT_LABELS: Record<SupportedLang, string> = {
  en: "English",
  te: "తెలుగు",
  ta: "தமிழ்",
  kn: "ಕನ್ನಡ",
  ml: "മലയാളം",
};

export default function LanguageDropdown({
  variant = "navbar",
  onSelectComplete,
}: LanguageDropdownProps) {
  const { lang, setLang } = useApp();
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsOpen(false);
    };
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  const handleSelect = (code: SupportedLang) => {
    setLang(code);
    setIsOpen(false);
    onSelectComplete?.();
  };

  return (
    <div
      ref={containerRef}
      className={`custom-lang-dropdown custom-lang-dropdown--${variant} notranslate`}
    >
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          setIsOpen((prev) => !prev);
        }}
        className="custom-lang-trigger"
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        aria-label="Select Language"
        title="Select Language"
      >
        <Globe size={13} className="custom-lang-globe" />
        <span className="custom-lang-label">{SHORT_LABELS[lang]}</span>
        <ChevronDown
          size={13}
          className={`custom-lang-chevron ${isOpen ? "open" : ""}`}
        />
      </button>

      {isOpen && (
        <ul className="custom-lang-menu" role="listbox" aria-label="Languages">
          {SUPPORTED_LANGUAGES.map((item) => {
            const isActive = item.code === lang;
            return (
              <li key={item.code} role="option" aria-selected={isActive}>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleSelect(item.code);
                  }}
                  className={`custom-lang-option ${isActive ? "active" : ""}`}
                >
                  <span>{SHORT_LABELS[item.code]}</span>
                  {isActive && <Check size={13} className="custom-lang-check" />}
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
