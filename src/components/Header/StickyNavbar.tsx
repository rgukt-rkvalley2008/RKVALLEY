"use client";

import React, { useState, useRef, useEffect } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useApp } from "@/context/AppContext";
import InlineSearch from "./InlineSearch";
import LanguageDropdown from "./LanguageDropdown";

export default function StickyNavbar() {
  const pathname = usePathname();
  const { openSearch, openMobileDrawer, openGpaModal } = useApp();
  const [pinnedDropdown, setPinnedDropdown] = useState<string | null>(null);
  const [forceClosed, setForceClosed] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isFixed, setIsFixed] = useState(false);
  const [navHeight, setNavHeight] = useState(0);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [mounted, setMounted] = useState(false);
  const navRef = useRef<HTMLUListElement>(null);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const navContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    setPinnedDropdown(null);
    setForceClosed(true);
  }, [pathname]);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setPinnedDropdown(null);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    const updateHeight = () => {
      if (navContainerRef.current) {
        setNavHeight(navContainerRef.current.offsetHeight);
      }
    };
    const handleScroll = () => {
      const scrollY = window.scrollY;
      setIsScrolled(scrollY > 140);
      if (wrapperRef.current) {
        const rect = wrapperRef.current.getBoundingClientRect();
        setIsFixed(rect.top <= 0);
      }
    };

    updateHeight();
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", updateHeight);
    window.addEventListener("resize", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", updateHeight);
      window.removeEventListener("resize", handleScroll);
    };
  }, []);

  const isActive = (path: string) => {
    if (path === "/" && pathname === "/") return true;
    if (path !== "/" && pathname.startsWith(path)) return true;
    return false;
  };

  const handleDropdownClick = (e: React.MouseEvent, dropdownName: string) => {
    e.preventDefault();
    setPinnedDropdown(pinnedDropdown === dropdownName ? null : dropdownName);
  };

  return (
    <div ref={wrapperRef} style={{ height: isFixed && navHeight ? `${navHeight}px` : "auto" }}>
      <div
        ref={navContainerRef}
        className={`sticky-nav-container ${isScrolled ? "scrolled" : ""}`}
        style={
          isFixed
            ? { position: "fixed", top: 0, left: 0, right: 0, width: "100%", zIndex: 2000 }
            : undefined
        }
      >
      <div className="container navbar">
        <Link href="/home" className="mobile-nav-brand" aria-label="RGUKT RK Valley Home">
          <img src="/images/logo.png" alt="RGUKT Logo" width={28} height={28} />
          <span>RGUKT RK Valley</span>
        </Link>
        <nav aria-label="Main Navigation">
          <ul className={`nav-links-desktop ${forceClosed ? "force-closed" : ""}`} ref={navRef} onMouseLeave={() => setForceClosed(false)}>
            {/* Dynamic Logo that appears only when scrolled */}
            <li style={{ 
              width: isScrolled ? "45px" : "0px", 
              opacity: isScrolled ? 1 : 0, 
              overflow: "hidden", 
              transition: "all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)",
              display: "flex",
              alignItems: "center",
              marginRight: isScrolled ? "10px" : "0px"
            }}>
              <Link href="/home" aria-label="Go to Home" onClick={() => setPinnedDropdown(null)}>
                <svg viewBox="0 0 1105 1424" width="38" height="38" className="logo-loader">
                  <path d="M 129.50,22.00 Q 121.00,19.00 115.50,41.00 Q 110.00,63.00 115.00,115.50 Q 120.00,168.00 154.00,269.00 Q 188.00,370.00 239.00,453.50 Q 290.00,537.00 349.50,590.50 Q 409.00,644.00 313.00,718.50 Q 217.00,793.00 164.50,867.50 Q 112.00,942.00 72.50,1048.00 Q 33.00,1154.00 23.50,1224.50 Q 14.00,1295.00 17.00,1340.00 Q 20.00,1385.00 32.50,1375.00 Q 45.00,1365.00 95.50,1243.00 Q 146.00,1121.00 188.00,1059.00 Q 230.00,997.00 296.00,936.50 Q 362.00,876.00 420.50,851.00 Q 479.00,826.00 526.50,829.50 Q 574.00,833.00 645.00,870.00 Q 716.00,907.00 804.00,972.50 Q 892.00,1038.00 969.00,1121.00 Q 1046.00,1204.00 1055.00,1204.00 Q 1064.00,1204.00 1077.00,1175.00 Q 1090.00,1146.00 1080.00,1123.00 Q 1070.00,1100.00 965.00,978.00 Q 860.00,856.00 755.00,752.00 Q 650.00,648.00 741.50,590.00 Q 833.00,532.00 895.00,467.00 Q 957.00,402.00 1007.50,312.50 Q 1058.00,223.00 1070.00,182.50 Q 1082.00,142.00 1082.00,113.50 Q 1082.00,85.00 1070.00,86.50 Q 1058.00,88.00 991.50,184.50 Q 925.00,281.00 869.50,334.50 Q 814.00,388.00 749.00,421.00 Q 684.00,454.00 617.00,462.50 Q 550.00,471.00 488.50,454.00 Q 427.00,437.00 372.00,394.50 Q 317.00,352.00 274.00,294.50 Q 231.00,237.00 184.50,131.00 Q 138.00,25.00 129.50,22.00 Z M 549.50,171.00 Q 538.00,171.00 526.00,173.00 Q 514.00,175.00 506.50,177.50 Q 499.00,180.00 484.50,188.00 Q 470.00,196.00 459.00,206.00 Q 448.00,216.00 440.50,226.50 Q 433.00,237.00 427.50,249.50 Q 422.00,262.00 419.00,277.00 Q 416.00,292.00 416.00,303.00 Q 416.00,314.00 418.00,325.50 Q 420.00,337.00 426.50,352.50 Q 433.00,368.00 439.50,377.50 Q 446.00,387.00 454.50,395.50 Q 463.00,404.00 475.00,412.00 Q 487.00,420.00 498.00,424.50 Q 509.00,429.00 521.00,431.50 Q 533.00,434.00 547.50,434.00 Q 562.00,434.00 579.00,430.00 Q 596.00,426.00 608.00,420.00 Q 620.00,414.00 627.50,408.50 Q 635.00,403.00 644.50,393.00 Q 654.00,383.00 659.00,375.50 Q 664.00,368.00 670.50,352.50 Q 677.00,337.00 679.00,326.00 Q 681.00,315.00 681.00,302.00 Q 681.00,289.00 678.50,276.50 Q 676.00,264.00 671.50,252.50 Q 667.00,241.00 660.50,231.00 Q 654.00,221.00 643.00,210.00 Q 632.00,199.00 622.00,192.50 Q 612.00,186.00 601.50,181.50 Q 591.00,177.00 576.00,174.00 Q 561.00,171.00 549.50,171.00 Z" className="nav-logo-outline"></path>
                  <path d="M 129.50,22.00 Q 121.00,19.00 115.50,41.00 Q 110.00,63.00 115.00,115.50 Q 120.00,168.00 154.00,269.00 Q 188.00,370.00 239.00,453.50 Q 290.00,537.00 349.50,590.50 Q 409.00,644.00 313.00,718.50 Q 217.00,793.00 164.50,867.50 Q 112.00,942.00 72.50,1048.00 Q 33.00,1154.00 23.50,1224.50 Q 14.00,1295.00 17.00,1340.00 Q 20.00,1385.00 32.50,1375.00 Q 45.00,1365.00 95.50,1243.00 Q 146.00,1121.00 188.00,1059.00 Q 230.00,997.00 296.00,936.50 Q 362.00,876.00 420.50,851.00 Q 479.00,826.00 526.50,829.50 Q 574.00,833.00 645.00,870.00 Q 716.00,907.00 804.00,972.50 Q 892.00,1038.00 969.00,1121.00 Q 1046.00,1204.00 1055.00,1204.00 Q 1064.00,1204.00 1077.00,1175.00 Q 1090.00,1146.00 1080.00,1123.00 Q 1070.00,1100.00 965.00,978.00 Q 860.00,856.00 755.00,752.00 Q 650.00,648.00 741.50,590.00 Q 833.00,532.00 895.00,467.00 Q 957.00,402.00 1007.50,312.50 Q 1058.00,223.00 1070.00,182.50 Q 1082.00,142.00 1082.00,113.50 Q 1082.00,85.00 1070.00,86.50 Q 1058.00,88.00 991.50,184.50 Q 925.00,281.00 869.50,334.50 Q 814.00,388.00 749.00,421.00 Q 684.00,454.00 617.00,462.50 Q 550.00,471.00 488.50,454.00 Q 427.00,437.00 372.00,394.50 Q 317.00,352.00 274.00,294.50 Q 231.00,237.00 184.50,131.00 Q 138.00,25.00 129.50,22.00 Z M 549.50,171.00 Q 538.00,171.00 526.00,173.00 Q 514.00,175.00 506.50,177.50 Q 499.00,180.00 484.50,188.00 Q 470.00,196.00 459.00,206.00 Q 448.00,216.00 440.50,226.50 Q 433.00,237.00 427.50,249.50 Q 422.00,262.00 419.00,277.00 Q 416.00,292.00 416.00,303.00 Q 416.00,314.00 418.00,325.50 Q 420.00,337.00 426.50,352.50 Q 433.00,368.00 439.50,377.50 Q 446.00,387.00 454.50,395.50 Q 463.00,404.00 475.00,412.00 Q 487.00,420.00 498.00,424.50 Q 509.00,429.00 521.00,431.50 Q 533.00,434.00 547.50,434.00 Q 562.00,434.00 579.00,430.00 Q 596.00,426.00 608.00,420.00 Q 620.00,414.00 627.50,408.50 Q 635.00,403.00 644.50,393.00 Q 654.00,383.00 659.00,375.50 Q 664.00,368.00 670.50,352.50 Q 677.00,337.00 679.00,326.00 Q 681.00,315.00 681.00,302.00 Q 681.00,289.00 678.50,276.50 Q 676.00,264.00 671.50,252.50 Q 667.00,241.00 660.50,231.00 Q 654.00,221.00 643.00,210.00 Q 632.00,199.00 622.00,192.50 Q 612.00,186.00 601.50,181.50 Q 591.00,177.00 576.00,174.00 Q 561.00,171.00 549.50,171.00 Z" className="nav-logo-fill"></path>
                </svg>
              </Link>
            </li>

            <li 
              className={`nav-item ${isActive("/home") || isActive("/") ? "active" : ""}`}
              style={{
                width: isScrolled ? "auto" : "0px",
                opacity: isScrolled ? 1 : 0,
                overflow: "hidden",
                padding: isScrolled ? undefined : "0",
                marginRight: isScrolled ? "0.25rem" : "0px",
                transition: "all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)"
              }}
            >
              <Link href="/home" className="nav-link" aria-label="Home" onClick={() => setPinnedDropdown(null)}>
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path>
                  <polyline points="9 22 9 12 15 12 15 22"></polyline>
                </svg>
              </Link>
            </li>

            {/* Institute Dropdown */}
            <li 
              className={`nav-item ${isActive("/about") ? "active" : ""} ${pinnedDropdown === "institute" ? "pinned" : ""}`}
              onMouseEnter={() => { setPinnedDropdown(null); setForceClosed(false); }}
            >
              <Link href="/about" className="nav-link" onClick={(e) => handleDropdownClick(e, "institute")}>
                Institute
                <svg className="chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <polyline points="6 9 12 15 18 9"></polyline>
                </svg>
              </Link>
              <div className="dropdown-menu mega-menu" style={{ width: "600px" }}>
                <div>
                  <div className="mega-column-title">About</div>
                  <ul className="mega-menu-list">
                    <li><Link href="/about" className="dropdown-link" onClick={() => setPinnedDropdown(null)}>About RGUKT</Link></li>
                    <li><Link href="/institute/vision-mission" className="dropdown-link" onClick={() => setPinnedDropdown(null)}>Vision and Mission</Link></li>
                    <li><Link href="/institute/best-practices" className="dropdown-link" onClick={() => setPinnedDropdown(null)}>Best Practices</Link></li>
                    <li><Link href="/institute/organization-chart" className="dropdown-link" onClick={() => setPinnedDropdown(null)}>Organization Chart</Link></li>
                    <li><Link href="/institute/strategy-document" className="dropdown-link" onClick={() => setPinnedDropdown(null)}>Strategy Document</Link></li>
                    <li><a href="https://www.rguktrkv.ac.in/pdfdoc/AnnualReport.pdf" className="dropdown-link" onClick={() => setPinnedDropdown(null)}>Annual Report</a></li>
                    <li><a href="https://convo6.rgukt.in/" target="_blank" rel="noopener noreferrer" className="dropdown-link" onClick={() => setPinnedDropdown(null)}>Convocation</a></li>
                  </ul>
                </div>
                <div>
                  <div className="mega-column-title">Accreditations & Disclosures</div>
                  <ul className="mega-menu-list">
                    <li><a href="#" className="dropdown-link" onClick={(e) => { e.preventDefault(); setToastMessage("This page will be updated shortly!"); setTimeout(() => setToastMessage(null), 3500); setPinnedDropdown(null); }}>NAAC Certificate</a></li>
                    <li><Link href="/institute/nirf" className="dropdown-link" onClick={() => setPinnedDropdown(null)}>NIRF</Link></li>
                    <li><a href="https://www.rguktrkv.ac.in/pdfdoc/UGC12BStatus.jpg" className="dropdown-link" onClick={() => setPinnedDropdown(null)}>UGC Status (12B)</a></li>
                    <li><a href="https://www.rguktrkv.ac.in/pdfdoc/UGC2FStatus.pdf" className="dropdown-link" onClick={() => setPinnedDropdown(null)}>UGC Status (2F)</a></li>
                    <li><a href="https://www.rguktrkv.ac.in/pdfdoc/NAD_ABCCell.pdf" className="dropdown-link" onClick={() => setPinnedDropdown(null)}>UGC-NAD/ABC Cell</a></li>
                    <li><Link href="/institute/aicte" className="dropdown-link" onClick={() => setPinnedDropdown(null)}>AICTE Mandatory Disclosure</Link></li>
                  </ul>
                </div>
              </div>
            </li>

            {/* Administration */}
            <li 
              className={`nav-item ${isActive("/administration") ? "active" : ""} ${pinnedDropdown === "administration" ? "pinned" : ""}`}
              onMouseEnter={() => { setPinnedDropdown(null); setForceClosed(false); }}
            >
              <Link href="/administration" className="nav-link" onClick={(e) => handleDropdownClick(e, "administration")}>
                Administration
                <svg className="chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <polyline points="6 9 12 15 18 9"></polyline>
                </svg>
              </Link>
              <div className="dropdown-menu" style={{ overflow: "visible" }}>
                <div className="nested-dropdown-container">
                  <Link href="/administration" className="dropdown-link" style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }} onClick={(e) => e.preventDefault()}>
                    Central Administration
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="9 18 15 12 9 6"></polyline></svg>
                  </Link>
                  <div className="nested-menu-content" style={{ position: "absolute", left: "100%", top: 0, height: "100%", marginLeft: "-20px", paddingLeft: "28px", zIndex: 100 }}>
                    <div className="mega-menu" style={{ background: "#fff", borderRadius: "8px", boxShadow: "0 10px 25px rgba(0,0,0,0.15)", border: "1px solid #e2e8f0", minWidth: "680px", height: "100%", gridTemplateColumns: "repeat(3, 1fr)" }}>
                      <div>
                        <div className="mega-column-title">Boards &amp; Councils</div>
                        <ul className="mega-menu-list">
                          <li><Link href="/institute/governing-council" className="dropdown-link" onClick={() => setPinnedDropdown(null)}>Governing Council</Link></li>
                          <li><Link href="/administration/academic-council" className="dropdown-link" onClick={() => setPinnedDropdown(null)}>Academic Council</Link></li>
                          <li>
                            <a
                              href="#sports-board"
                              className="dropdown-link"
                              onClick={(e) => {
                                e.preventDefault();
                                setPinnedDropdown(null);
                                setForceClosed(true);
                                setToastMessage("Sports Board — The page will be live soon.");
                                setTimeout(() => setToastMessage(null), 3000);
                              }}
                            >
                              Sports Board
                            </a>
                          </li>
                        </ul>
                      </div>
                      <div>
                        <div className="mega-column-title">University Leadership</div>
                        <ul className="mega-menu-list">
                          <li><Link href="/administration/chancellor" className="dropdown-link" onClick={() => setPinnedDropdown(null)}>Chancellor</Link></li>
                          <li><Link href="/administration/vice-chancellor" className="dropdown-link" onClick={() => setPinnedDropdown(null)}>Vice Chancellor</Link></li>
                          <li><Link href="/administration/registrar" className="dropdown-link" onClick={() => setPinnedDropdown(null)}>Registrar</Link></li>
                          <li><Link href="/administration/directors" className="dropdown-link" onClick={() => setPinnedDropdown(null)}>Director(s)</Link></li>
                        </ul>
                      </div>
                      <div>
                        <div className="mega-column-title">Deans</div>
                        <ul className="mega-menu-list">
                          <li><Link href="/administration/cao" className="dropdown-link" onClick={() => setPinnedDropdown(null)}>Chief Administrative Officer</Link></li>
                          <li><Link href="/administration/dean-academics" className="dropdown-link" onClick={() => setPinnedDropdown(null)}>Dean Academics</Link></li>
                          <li><Link href="/administration" className="dropdown-link" onClick={() => setPinnedDropdown(null)}>Dean R &amp; D</Link></li>
                          <li><Link href="/administration/dean-iqac" className="dropdown-link" onClick={() => setPinnedDropdown(null)}>Dean IQAC</Link></li>
                          <li><Link href="/administration/dean-evaluation" className="dropdown-link" onClick={() => setPinnedDropdown(null)}>Dean Evaluation</Link></li>
                          <li><Link href="/administration/dean-eitp" className="dropdown-link" onClick={() => setPinnedDropdown(null)}>Dean EITP</Link></li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
                <Link href="/administration/director" className="dropdown-link" onClick={() => setPinnedDropdown(null)}>Director</Link>
                <Link href="/administration/ao" className="dropdown-link" onClick={() => setPinnedDropdown(null)}>Administrative Officer</Link>
                <Link href="/administration/doa" className="dropdown-link" onClick={() => setPinnedDropdown(null)}>Dean of Academics</Link>
                <Link href="/administration/fo" className="dropdown-link" onClick={() => setPinnedDropdown(null)}>Finance Officer</Link>
                <Link href="/administration/establishment" className="dropdown-link" onClick={() => setPinnedDropdown(null)}>Establishment Section</Link>
                <Link href="/administration/dosw" className="dropdown-link" onClick={() => setPinnedDropdown(null)}>Dean of Students Welfare</Link>
                <Link href="/administration/coe" className="dropdown-link" onClick={() => setPinnedDropdown(null)}>Controller of Examinations</Link>
                <Link href="/administration/communication-directory" className="dropdown-link" onClick={() => setPinnedDropdown(null)}>Communication Directory</Link>
              </div>
            </li>

            {/* Academics Mega Menu */}
            <li 
              className={`nav-item ${isActive("/academics") ? "active" : ""} ${pinnedDropdown === "academics" ? "pinned" : ""}`}
              onMouseEnter={() => { setPinnedDropdown(null); setForceClosed(false); }}
            >
              <Link href="/academics" className="nav-link" onClick={(e) => handleDropdownClick(e, "academics")}>
                Academics
                <svg className="chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <polyline points="6 9 12 15 18 9"></polyline>
                </svg>
              </Link>
              <div className="dropdown-menu" style={{ minWidth: "310px", padding: "0.5rem" }}>
                <Link href="/academics" className="dropdown-link" onClick={() => setPinnedDropdown(null)}>
                  6-Year Integrated B.Tech
                </Link>
                <Link href="/academics/academic-audit-reports" className="dropdown-link" onClick={() => setPinnedDropdown(null)}>
                  Academic Audit Reports
                </Link>
                <Link href="/academics/academic-calendar" className="dropdown-link" onClick={() => setPinnedDropdown(null)}>
                  Academic Calendar
                </Link>
                <Link href="/academics/academic-programmes" className="dropdown-link" onClick={() => setPinnedDropdown(null)}>
                  Academic Programmes
                </Link>
                <Link href="/academics/academic-regulations" className="dropdown-link" onClick={() => setPinnedDropdown(null)}>
                  Academic Regulations
                </Link>
                <div className="nested-dropdown-container" style={{ position: "relative" }}>
                  <Link href="/admissions" className="dropdown-link" style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }} onClick={() => setPinnedDropdown(null)}>
                    Admissions
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="9 18 15 12 9 6"></polyline></svg>
                  </Link>
                  <div className="nested-menu-content" style={{ position: "absolute", left: "100%", top: 0, marginLeft: "-12px", paddingLeft: "28px", zIndex: 100 }}>
                    <div className="mega-menu" style={{ background: "#fff", borderRadius: "8px", boxShadow: "0 10px 25px rgba(0,0,0,0.15)", border: "1px solid #e2e8f0", width: "240px", minWidth: "unset", gridTemplateColumns: "1fr", padding: "1.1rem" }}>
                      <div>
                        <div className="mega-column-title">Admissions</div>
                        <ul className="mega-menu-list">
                          <li><Link href="/admissions" className="dropdown-link" onClick={() => setPinnedDropdown(null)}>UG Admissions</Link></li>
                          <li><Link href="/admissions" className="dropdown-link" onClick={() => setPinnedDropdown(null)}>PG Admissions</Link></li>
                          <li><Link href="/admissions" className="dropdown-link" onClick={() => setPinnedDropdown(null)}>Ph.D Admissions</Link></li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
                <Link href="/curriculum" className="dropdown-link" onClick={() => setPinnedDropdown(null)}>
                  Curricula
                </Link>
                <div className="nested-dropdown-wrapper" style={{ marginRight: "-0.8rem", paddingRight: "0.8rem" }} onMouseEnter={(e) => {
                  const menu = e.currentTarget.querySelector('.nested-menu-content') as HTMLElement;
                  if (menu) menu.style.display = 'block';
                }} onMouseLeave={(e) => {
                  const menu = e.currentTarget.querySelector('.nested-menu-content') as HTMLElement;
                  if (menu) menu.style.display = 'none';
                }}>
                  <Link href="/departments" className="dropdown-link" style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }} onClick={(e) => e.preventDefault()}>
                    Departments
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="9 18 15 12 9 6"></polyline></svg>
                  </Link>
                  <div className="nested-menu-content" style={{ position: "absolute", left: "100%", top: 0, display: "none", paddingLeft: "10px", zIndex: 100 }}>
                    <div className="mega-menu" style={{ background: "#fff", borderRadius: "8px", boxShadow: "0 10px 25px rgba(0,0,0,0.15)", border: "1px solid #e2e8f0", width: "680px", minWidth: "unset", maxWidth: "calc(100vw - 560px)", gridTemplateColumns: "minmax(0, 1.35fr) minmax(0, 1fr)", gap: "1rem", padding: "1.1rem", whiteSpace: "normal", overflow: "hidden" }}>
                      <div>
                      <div className="mega-column-title">Engineering Disciplines</div>
                      <ul className="mega-menu-list">
                        <li><Link href="/departments/aiml" className="dropdown-link" onClick={() => setPinnedDropdown(null)}>Artificial Intelligence & Machine Learning (AI&ML)</Link></li>
                        <li><Link href="/departments/che" className="dropdown-link" onClick={() => setPinnedDropdown(null)}>Chemical Engineering (CHE)</Link></li>
                        <li><Link href="/departments/ce" className="dropdown-link" onClick={() => setPinnedDropdown(null)}>Civil Engineering (CE)</Link></li>
                        <li><Link href="/departments/cse" className="dropdown-link" onClick={() => setPinnedDropdown(null)}>Computer Science & Engineering (CSE)</Link></li>
                        <li><Link href="/departments/eee" className="dropdown-link" onClick={() => setPinnedDropdown(null)}>Electrical & Electronics Engineering (EEE)</Link></li>
                        <li><Link href="/departments/ece" className="dropdown-link" onClick={() => setPinnedDropdown(null)}>Electronics & Communication Engineering (ECE)</Link></li>
                        <li><Link href="/departments/me" className="dropdown-link" onClick={() => setPinnedDropdown(null)}>Mechanical Engineering (ME)</Link></li>
                        <li><Link href="/departments/mme" className="dropdown-link" onClick={() => setPinnedDropdown(null)}>Metallurgical & Materials Engineering (MME)</Link></li>
                      </ul>
                    </div>
                    <div style={{ borderLeft: "1px solid #e2e8f0", paddingLeft: "1.5rem" }}>
                      <div className="mega-column-title">Sciences & Humanities</div>
                      <ul className="mega-menu-list">
                        <li><Link href="/departments/maths" className="dropdown-link" onClick={() => setPinnedDropdown(null)}>Mathematics</Link></li>
                        <li><Link href="/departments/physics" className="dropdown-link" onClick={() => setPinnedDropdown(null)}>Physics</Link></li>
                        <li><Link href="/departments/chem" className="dropdown-link" onClick={() => setPinnedDropdown(null)}>Chemistry</Link></li>
                        <li><Link href="/departments/bio" className="dropdown-link" onClick={() => setPinnedDropdown(null)}>Bio-Sciences</Link></li>
                        <li><Link href="/departments/humanities" className="dropdown-link" onClick={() => setPinnedDropdown(null)}>Humanities & Management</Link></li>
                        <li>
                          <Link href="/departments" className="dropdown-link all-deps-link" onClick={() => setPinnedDropdown(null)} style={{ fontWeight: 700, color: "var(--accent-royal)", marginTop: "0.5rem", display: "inline-flex", alignItems: "center", gap: "6px" }}>
                            All 13 Departments
                            <svg className="animated-arrow" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ transition: "transform 0.2s ease-in-out" }}>
                              <line x1="5" y1="12" x2="19" y2="12"></line>
                              <polyline points="12 5 19 12 12 19"></polyline>
                            </svg>
                          </Link>
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
                <div className="nested-dropdown-container" style={{ position: "relative" }}>
                  <Link href="/academics/examinations" className="dropdown-link" style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }} onClick={() => setPinnedDropdown(null)}>
                    Examinations
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="9 18 15 12 9 6"></polyline></svg>
                  </Link>
                  <div className="nested-menu-content" style={{ position: "absolute", left: "100%", top: 0, marginLeft: "-12px", paddingLeft: "28px", zIndex: 100 }}>
                    <div className="mega-menu" style={{ background: "#fff", borderRadius: "8px", boxShadow: "0 10px 25px rgba(0,0,0,0.15)", border: "1px solid #e2e8f0", width: "220px", minWidth: "unset", gridTemplateColumns: "1fr", padding: "0.5rem" }}>
                      <div>
                        <ul className="mega-menu-list">
                          <li><Link href="/examinations" className="dropdown-link" onClick={() => setPinnedDropdown(null)}>Examination Circulars</Link></li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
                <Link href="/academics/faculty-ethics" className="dropdown-link" onClick={() => setPinnedDropdown(null)}>
                  Faculty Ethics
                </Link>
              </div>
            </li>


            {/* Students */}
            <li 
              className={`nav-item ${isActive("/students") || isActive("/library") ? "active" : ""} ${pinnedDropdown === "students" ? "pinned" : ""}`}
              onMouseEnter={() => { setPinnedDropdown(null); setForceClosed(false); }}
            >
              <Link href="/students" className="nav-link" onClick={(e) => handleDropdownClick(e, "students")}>
                Students
                <svg className="chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <polyline points="6 9 12 15 18 9"></polyline>
                </svg>
              </Link>
              <div className="dropdown-menu">
                <Link href="/students/education" className="dropdown-link" onClick={() => setPinnedDropdown(null)}>Education at RGUKT</Link>
                <Link href="/placements" className="dropdown-link" onClick={() => setPinnedDropdown(null)}>Career Development Cell</Link>
                <Link href="/students/clubs" className="dropdown-link" onClick={() => setPinnedDropdown(null)}>Clubs</Link>
                <Link href="/students#incubation" className="dropdown-link" onClick={() => setPinnedDropdown(null)}>Incubation Cell</Link>
                <Link href="/students#international-desk" className="dropdown-link" onClick={() => setPinnedDropdown(null)}>International Desk</Link>
                <Link href="/students/antiragging" className="dropdown-link" onClick={() => setPinnedDropdown(null)}>Anti Ragging</Link>
                <Link href="/grievance#womens-cell" className="dropdown-link" onClick={() => setPinnedDropdown(null)}>Women's Cell</Link>
                <Link href="/students#welfare-office" className="dropdown-link" onClick={() => setPinnedDropdown(null)}>Students' Welfare Office</Link>
                <Link href="/students#alumni-association" className="dropdown-link" onClick={() => setPinnedDropdown(null)}>Alumni Association</Link>
                <a href="http://alumni.rguktrkv.ac.in/" target="_blank" rel="noopener noreferrer" className="dropdown-link" onClick={() => setPinnedDropdown(null)}>Alumni Portal</a>
              </div>
            </li>

            {/* Placements */}
            <li className={`nav-item ${isActive("/placements") ? "active" : ""}`}>
              <Link href="/placements" className="nav-link" onClick={() => setPinnedDropdown(null)}>EITP &amp; CDPC</Link>
            </li>

            {/* Research */}
            <li 
              className={`nav-item ${isActive("/research") ? "active" : ""} ${pinnedDropdown === "research" ? "pinned" : ""}`}
              onMouseEnter={() => { setPinnedDropdown(null); setForceClosed(false); }}
            >
              <Link href="/research" className="nav-link" onClick={(e) => handleDropdownClick(e, "research")}>
                Research
                <svg className="chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <polyline points="6 9 12 15 18 9"></polyline>
                </svg>
              </Link>
              <div className="dropdown-menu">
                <Link href="/research/vision" className="dropdown-link" onClick={() => setPinnedDropdown(null)}>Vision</Link>
                <Link href="/research/research-head" className="dropdown-link" onClick={() => setPinnedDropdown(null)}>Research Head</Link>
                <Link href="/research/ethics-for-research" className="dropdown-link" onClick={() => setPinnedDropdown(null)}>Ethics for Research</Link>
                <Link href="/research/thrust-areas" className="dropdown-link" onClick={() => setPinnedDropdown(null)}>Thrust Areas</Link>
                <Link href="/research/research-guidelines" className="dropdown-link" onClick={() => setPinnedDropdown(null)}>Research Guidelines</Link>
                <Link href="/research/collaboration-mous" className="dropdown-link" onClick={() => setPinnedDropdown(null)}>Collaboration MoU&apos;s</Link>
                <Link href="/research/patent" className="dropdown-link" onClick={() => setPinnedDropdown(null)}>Patent</Link>
                <Link href="/research/research-and-advisory-committee" className="dropdown-link" onClick={() => setPinnedDropdown(null)}>Research and Advisory Committee</Link>
                <Link href="/research/dr-ysr-memorial-lecture-series" className="dropdown-link" onClick={() => setPinnedDropdown(null)}>Dr.YSR Memorial Lecture Series</Link>
                <Link href="/research/1st-memorial-lecture" className="dropdown-link" onClick={() => setPinnedDropdown(null)}>1st Memorial Lecture</Link>
                <Link href="/research/2nd-memorial-lecture" className="dropdown-link" onClick={() => setPinnedDropdown(null)}>2nd Memorial Lecture</Link>
                <Link href="/research/3rd-memorial-lecture" className="dropdown-link" onClick={() => setPinnedDropdown(null)}>3rd Memorial Lecture</Link>
              </div>
            </li>

            {/* Tenders */}
            <li 
              className={`nav-item ${isActive("/tenders") ? "active" : ""} ${pinnedDropdown === "tenders" ? "pinned" : ""}`}
              onMouseEnter={() => { setPinnedDropdown(null); setForceClosed(false); }}
            >
              <Link href="/tenders" className="nav-link" onClick={(e) => handleDropdownClick(e, "tenders")}>
                Tenders
                <svg className="chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <polyline points="6 9 12 15 18 9"></polyline>
                </svg>
              </Link>
              <div className="dropdown-menu">
                <Link href="/tenders" className="dropdown-link" onClick={() => setPinnedDropdown(null)}>E-Tenders & Bidding</Link>
              </div>
            </li>

            {/* Career */}
            <li className={`nav-item ${isActive("/careers") ? "active" : ""}`}>
              <Link href="/careers" className="nav-link" onClick={() => setPinnedDropdown(null)}>Career</Link>
            </li>

            {/* Contact Us */}
            <li className={`nav-item ${isActive("/contact") ? "active" : ""}`}>
              <Link href="/contact" className="nav-link" onClick={() => setPinnedDropdown(null)}>Contact Us</Link>
            </li>
          </ul>
        </nav>

        <div className="nav-actions-right">
          <InlineSearch />

          <LanguageDropdown variant="navbar" />

          <button onClick={openMobileDrawer} className="btn-mobile-toggle" aria-label="Open Mobile Menu" style={{ marginLeft: '0.5rem' }}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="3" y1="12" x2="21" y2="12"></line>
              <line x1="3" y1="6" x2="21" y2="6"></line>
              <line x1="3" y1="18" x2="21" y2="18"></line>
            </svg>
          </button>
        </div>
      </div>

      {/* Custom Toast Notification */}
      {mounted && typeof document !== "undefined" && createPortal(
        <div style={{
          position: "fixed",
          bottom: "2rem",
          right: "2rem",
          background: "var(--primary-dark)",
          color: "#ffffff",
          padding: "1rem 1.5rem",
          borderRadius: "8px",
          boxShadow: "0 10px 25px rgba(0,0,0,0.15)",
          display: "flex",
          alignItems: "center",
          gap: "0.75rem",
          zIndex: 999999,
          fontWeight: 500,
          opacity: toastMessage ? 1 : 0,
          transform: toastMessage ? "translateY(0)" : "translateY(150%)",
          transition: "transform 0.5s cubic-bezier(0.34, 1.56, 0.64, 1), opacity 0.4s ease-out",
          pointerEvents: toastMessage ? "auto" : "none"
        }}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--accent-gold)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="10"></circle>
            <line x1="12" y1="8" x2="12" y2="12"></line>
            <line x1="12" y1="16" x2="12.01" y2="16"></line>
          </svg>
          {toastMessage}
        </div>,
        document.body
      )}
      </div>
    </div>
  );
}
