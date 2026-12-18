"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useApp } from "@/context/AppContext";

const HEADER_TRANSLATIONS = [
  {
    code: "en",
    title: "RAJIV GANDHI UNIVERSITY OF KNOWLEDGE TECHNOLOGIES - R.K.VALLEY",
    subAct: "(Constituted under the Act 18 of 2008, Govt. of Andhra Pradesh)",
    address: "RK Valley (Idupulapaya), Vempalli (M), Y.S.R. Kadapa Dist., Andhra Pradesh - 516330",
  },
  {
    code: "hi",
    title: "राजीव गांधी ज्ञान प्रौद्योगिकी विश्वविद्यालय - आर.के. वैली",
    subAct: "(आंध्र प्रदेश सरकार के 2008 के अधिनियम 18 के तहत गठित)",
    address: "आर.के. वैली (इडुपुलपाया), वेम्पल्ली (मं), वाई.एस.आर. कडपा जिला, आंध्र प्रदेश - 516330",
  },
  {
    code: "te",
    title: "రాజీవ్ గాంధీ వైజ్ఞానిక సాంకేతిక విశ్వవిద్యాలయం - ఆర్కే వ్యాలీ",
    subAct: "(ఆంధ్రప్రదేశ్ ప్రభుత్వం చట్టం 18, 2008 ద్వారా ఏర్పడినది)",
    address: "ఆర్కే వ్యాలీ (ఇడుపులపాయ), వేంపల్లి (మం), వైఎస్సార్ కడప జిల్లా, ఆంధ్రప్రదేశ్ - 516330",
  },
] as const;

export default function MainHeader() {
  const { lang } = useApp();
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const initialIdx = HEADER_TRANSLATIONS.findIndex((item) => item.code === lang);
    if (initialIdx !== -1) {
      setActiveIndex(initialIdx);
    }
  }, [lang]);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HEADER_TRANSLATIONS.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const current = HEADER_TRANSLATIONS[activeIndex];

  return (
    <header className="main-header" role="banner">
      <div className="container header-container">
        <div className="brand-section">
          <Link href="/home" aria-label="Go to Home" className="university-logo-link">
            {/* Official RGUKT Logo */}
            <div className="university-logo-container" aria-hidden="true">
              <img
                src="/images/logo.png"
                alt="RGUKT RK Valley Official Logo"
                className="university-logo-img"
                width={88}
                height={88}
              />
            </div>
          </Link>

          <div className="brand-text brand-text-stack" aria-live="polite">
            {HEADER_TRANSLATIONS.map((item, idx) => {
              const isActive = idx === activeIndex;
              return (
                <div
                  key={item.code}
                  className={`brand-text-slide ${isActive ? "is-active" : ""}`}
                  lang={item.code}
                  aria-hidden={!isActive}
                >
                  <h1 className="brand-main-title">{item.title}</h1>
                  <p className="brand-sub-act">{item.subAct}</p>
                  <p className="brand-address-text">{item.address}</p>
                </div>
              );
            })}
          </div>
        </div>

        <div className="header-affiliations" style={{ display: 'flex', alignItems: 'center', gap: '2.5rem', marginLeft: 'auto', marginRight: '3rem' }}>
          <img src="/images/header/naac.png" alt="NAAC" style={{ height: '70px', objectFit: 'contain' }} />
          <img src="/images/header/g2.png" alt="G20" style={{ height: '70px', objectFit: 'contain' }} />
          <img src="/images/header/75.png" alt="75 Years of Independence" style={{ height: '70px', objectFit: 'contain' }} />
        </div>
      </div>
    </header>
  );
}
