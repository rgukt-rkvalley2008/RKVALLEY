"use client";

import React, { createContext, useContext, useState, useEffect } from "react";

export type SupportedLang = "en" | "te" | "ta" | "kn" | "ml";

export const SUPPORTED_LANGUAGES: { code: SupportedLang; label: string }[] = [
  { code: "en", label: "English" },
  { code: "te", label: "తెలుగు (Telugu)" },
  { code: "ta", label: "தமிழ் (Tamil)" },
  { code: "kn", label: "ಕನ್ನಡ (Kannada)" },
  { code: "ml", label: "മലയാളം (Malayalam)" }
];

interface AppContextType {
  isSearchOpen: boolean;
  openSearch: () => void;
  closeSearch: () => void;

  docModal: { isOpen: boolean; title: string; pdfName: string; customContent?: React.ReactNode };
  openDocModal: (title: string, pdfName: string, customContent?: React.ReactNode) => void;
  closeDocModal: () => void;

  isGpaOpen: boolean;
  openGpaModal: () => void;
  closeGpaModal: () => void;

  isMobileDrawerOpen: boolean;
  openMobileDrawer: () => void;
  closeMobileDrawer: () => void;

  isHighContrast: boolean;
  toggleHighContrast: () => void;

  fontSize: "font-size-sm" | "font-size-md" | "font-size-lg";
  setFontSize: (size: "font-size-sm" | "font-size-md" | "font-size-lg") => void;

  lang: SupportedLang;
  setLang: (lang: SupportedLang) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [docModal, setDocModal] = useState<{ isOpen: boolean; title: string; pdfName: string; customContent?: React.ReactNode }>({
    isOpen: false,
    title: "",
    pdfName: ""
  });
  const [isGpaOpen, setIsGpaOpen] = useState(false);
  const [isMobileDrawerOpen, setIsMobileDrawerOpen] = useState(false);
  const [isHighContrast, setIsHighContrast] = useState(false);
  const [fontSize, setFontSize] = useState<"font-size-sm" | "font-size-md" | "font-size-lg">("font-size-md");
  const [lang, setLangState] = useState<SupportedLang>("en");

  // Sync initial language from Google Translate cookie if present
  useEffect(() => {
    const match = document.cookie.match(/(?:^|;\s*)googtrans=\/en\/([a-z]{2})/);
    if (match && match[1]) {
      const code = match[1] as SupportedLang;
      if (SUPPORTED_LANGUAGES.some((l) => l.code === code)) {
        setLangState(code);
      }
    }
  }, []);

  const setLang = (targetLang: SupportedLang) => {
    setLangState(targetLang);

    const setCookie = (value: string, expires?: string) => {
      const exp = expires ? `; expires=${expires}` : "";
      document.cookie = `googtrans=${value}; path=/${exp}`;
      if (window.location.hostname.includes(".")) {
        document.cookie = `googtrans=${value}; path=/; domain=.${window.location.hostname}${exp}`;
      }
    };

    if (targetLang === "en") {
      setCookie("", "Thu, 01 Jan 1970 00:00:00 GMT");
      const selectElement = document.querySelector(".goog-te-combo") as HTMLSelectElement | null;
      if (selectElement) {
        const hasEn = Array.from(selectElement.options).some((o) => o.value === "en");
        if (hasEn) {
          selectElement.value = "en";
          selectElement.dispatchEvent(new Event("change", { bubbles: true }));
          return;
        }
      }
      if (
        document.documentElement.classList.contains("translated-ltr") ||
        document.documentElement.classList.contains("translated-rtl")
      ) {
        window.location.reload();
      }
      return;
    }

    setCookie(`/en/${targetLang}`);

    let attempts = 0;
    const triggerTranslation = () => {
      const selectElement = document.querySelector(".goog-te-combo") as HTMLSelectElement | null;
      if (selectElement) {
        selectElement.value = targetLang;
        selectElement.dispatchEvent(new Event("change", { bubbles: true }));
      } else if (attempts < 15) {
        attempts += 1;
        setTimeout(triggerTranslation, 300);
      }
    };

    triggerTranslation();
  };

  const openSearch = () => setIsSearchOpen(true);
  const closeSearch = () => setIsSearchOpen(false);

  const openDocModal = (title: string, pdfName: string, customContent?: React.ReactNode) => {
    setDocModal({ isOpen: true, title, pdfName, customContent });
  };
  const closeDocModal = () => {
    setDocModal({ isOpen: false, title: "", pdfName: "", customContent: undefined });
  };

  const openGpaModal = () => setIsGpaOpen(true);
  const closeGpaModal = () => setIsGpaOpen(false);

  const openMobileDrawer = () => setIsMobileDrawerOpen(true);
  const closeMobileDrawer = () => setIsMobileDrawerOpen(false);

  const toggleHighContrast = () => {
    setIsHighContrast((prev) => !prev);
  };

  useEffect(() => {
    if (isHighContrast) {
      document.body.classList.add("high-contrast");
    } else {
      document.body.classList.remove("high-contrast");
    }
  }, [isHighContrast]);

  useEffect(() => {
    document.body.classList.remove("font-size-sm", "font-size-md", "font-size-lg");
    document.body.classList.add(fontSize);
  }, [fontSize]);



  // Global Ctrl + K listener
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setIsSearchOpen(true);
      }
      if (e.key === "Escape") {
        setIsSearchOpen(false);
        setDocModal({ isOpen: false, title: "", pdfName: "" });
        setIsGpaOpen(false);
        setIsMobileDrawerOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <AppContext.Provider
      value={{
        isSearchOpen,
        openSearch,
        closeSearch,
        docModal,
        openDocModal,
        closeDocModal,
        isGpaOpen,
        openGpaModal,
        closeGpaModal,
        isMobileDrawerOpen,
        openMobileDrawer,
        closeMobileDrawer,
        isHighContrast,
        toggleHighContrast,
        fontSize,
        setFontSize,
        lang,
        setLang
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error("useApp must be used within an AppProvider");
  }
  return context;
}
