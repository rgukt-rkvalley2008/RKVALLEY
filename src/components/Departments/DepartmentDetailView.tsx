"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Department } from "@/data/rguktData";
import { useApp } from "@/context/AppContext";
import { DEPARTMENT_SECTIONS } from "@/data/departmentSections";

import { FacultyProfile, getDepartmentFaculty } from "@/data/facultyData";
import { ArrowLeft, ArrowRight, Briefcase, BookOpen, Palette, Music } from "lucide-react";


interface DepartmentDetailViewProps {
  dept: Department;
  activeSection?: string;
  initialFacultyList?: FacultyProfile[];
}

export default function DepartmentDetailView({ dept, activeSection = "home", initialFacultyList }: DepartmentDetailViewProps) {
  const router = useRouter();
  const { openDocModal } = useApp();
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [staffSearchQuery, setStaffSearchQuery] = useState<string>("");
  const [selectedFaculty, setSelectedFaculty] = useState<FacultyProfile | null>(null);
  const [selectedHumanitiesDiscipline, setSelectedHumanitiesDiscipline] = useState<string | null>(null);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  useEffect(() => {
    if (sessionStorage.getItem("deptSidebarOpen") === "false") {
      setIsSidebarOpen(false);
    }
  }, []);
  const [hoveredDeptSection, setHoveredDeptSection] = useState<string | null>(null);
  const deptCloseTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  const handleDeptMouseEnter = (id: string) => {
    if (deptCloseTimeoutRef.current) {
      clearTimeout(deptCloseTimeoutRef.current);
      deptCloseTimeoutRef.current = null;
    }
    setHoveredDeptSection(id);
  };

  const handleDeptMouseLeave = () => {
    deptCloseTimeoutRef.current = setTimeout(() => {
      setHoveredDeptSection(null);
    }, 180);
  };

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [activeSection]);

  const handleBack = () => {
    if (typeof window !== "undefined" && window.history.length > 1) {
      router.back();
    } else {
      router.push("/departments");
    }
  };

  const facultyList = initialFacultyList && initialFacultyList.length > 0 ? initialFacultyList : getDepartmentFaculty(dept);
  const [liveFacultyList, setLiveFacultyList] = useState<FacultyProfile[]>(facultyList);
  const [isLoadingFaculty, setIsLoadingFaculty] = useState<boolean>(facultyList.length === 0);

  useEffect(() => {
    let isMounted = true;
    try {
      const cached = sessionStorage.getItem(`faculty_${dept.id}`);
      if (cached) {
        const parsed = JSON.parse(cached);
        if (Array.isArray(parsed) && parsed.length > 0) {
          setLiveFacultyList(parsed);
          setIsLoadingFaculty(false);
        }
      }
    } catch {}
    fetch(`/api/faculty?dept=${dept.id}&_t=${Date.now()}`, { cache: "no-store" })
      .then((res) => res.json())
      .then((data) => {
        if (isMounted && Array.isArray(data) && data.length > 0) {
          setLiveFacultyList(data);
          try {
            sessionStorage.setItem(`faculty_${dept.id}`, JSON.stringify(data));
          } catch {}
        }
      })
      .catch(() => {})
      .finally(() => {
        if (isMounted) setIsLoadingFaculty(false);
      });

    return () => {
      isMounted = false;
    };
  }, [dept.id]);

  const activeFacultyPool = liveFacultyList.length > 0 ? liveFacultyList : facultyList;
  const isNonTeaching = (f: any) => {
    const cat = String(f.category || "").toLowerCase();
    const des = String(f.designation || "").toLowerCase();
    return cat === "non-teaching" || des.includes("lab assistant") || des.includes("lab technician");
  };
  const hodFaculty = activeFacultyPool.find((f) => f.isHod) || activeFacultyPool.find((f) => !isNonTeaching(f)) || activeFacultyPool[0];

  const filteredFaculty = activeFacultyPool
    .filter((f) => !f.isHod && !isNonTeaching(f))
    .filter((f) => {
      if (!searchQuery.trim()) return true;
      const q = searchQuery.toLowerCase();
      return (
        f.name.toLowerCase().includes(q) ||
        f.designation.toLowerCase().includes(q) ||
        f.specialization.toLowerCase().includes(q) ||
        f.qualification.toLowerCase().includes(q)
      );
    })
    .sort((a, b) => {
      const getSortKey = (item: any) => {
        const raw = String(item.employeeId || (item.id && item.id.includes("-") ? item.id.split("-").pop() : "") || "").trim();
        const digits = raw.replace(/\D/g, "");
        if (digits.length >= 3) {
          const year = parseInt(digits.slice(1, 3), 10);
          const full = parseInt(digits, 10);
          return { year, full };
        }
        return { year: 999, full: Number.MAX_SAFE_INTEGER };
      };
      const ka = getSortKey(a);
      const kb = getSortKey(b);
      if (ka.year !== kb.year) return ka.year - kb.year;
      if (ka.full !== kb.full) return ka.full - kb.full;
      return (a.name || "").localeCompare(b.name || "");
    });


  const staffMembers: Array<{
    id: string;
    name: string;
    role: string;
    qualification: string;
    responsibilities: string;
    email: string;
    location: string;
    experience: string;
    gender: "m" | "f";
  }> = [];

  const filteredStaff = activeFacultyPool
    .filter((f) => isNonTeaching(f))
    .map((f: any) => ({
      id: f.id,
      name: f.name,
      role: f.designation || "Supporting Staff",
      qualification: f.qualification || "",
      responsibilities: f.specialization || "",
      email: f.email || "",
      location: f.department || dept.name,
      experience: f.experience || "",
      image: f.image || "",
      gender: (String(f.gender || "").toLowerCase().startsWith("f") ? "f" : "m") as "m" | "f"
    }))
    .filter((staff) => {
      if (!staffSearchQuery.trim()) return true;
      const q = staffSearchQuery.toLowerCase();
      return (
        staff.name.toLowerCase().includes(q) ||
        staff.role.toLowerCase().includes(q) ||
        staff.qualification.toLowerCase().includes(q) ||
        staff.responsibilities.toLowerCase().includes(q)
      );
    });

  const getDeptSubSections = (sectionId: string) => {
    switch (sectionId) {
      case "curricula":
        return [
          { title: "E1 First Year Engineering", badge: "Semester 1 & 2", desc: "Foundational engineering mathematics, physics & computing." },
          { title: "E2 Second Year Engineering", badge: "Core Branch", desc: "Core departmental subjects, professional theory & labs." },
          { title: "E3 Third Year Engineering", badge: "Electives", desc: "Advanced branch specializations & mini projects." },
          { title: "E4 Fourth Year Engineering", badge: "Capstone", desc: "Major project, industrial internship & research thesis." },
          { title: "Download Syllabus Handbook", badge: "PDF", desc: `Official verified ${dept.name} curriculum handbook.` }
        ];
      case "faculty":
        return [
          { title: "HOD Executive Profile", badge: "Leadership", desc: `${dept.hod} • Head of Department` },
          { title: "Core Faculty Directory", badge: "Distinguished", desc: "Professors, research supervisors & specialized lecturers." },
          { title: "Research Areas & Publications", badge: "Research", desc: "Departmental research initiatives, patents & grants." }
        ];
      case "staff":
        return [
          { title: "Technical Staff", badge: "Laboratories", desc: "Specialized lab technicians & system administrators." },
          { title: "Administrative Staff", badge: "Office", desc: "Department coordinators & academic office staff." }
        ];
      case "bos":
        return [
          { title: "Board of Studies Committee", badge: "Academic Council", desc: "Internal department faculty & curriculum heads." },
          { title: "External Industry Advisors", badge: "Industry & Academia", desc: "Advisors from IITs, NITs, and top tech industry." }
        ];
      case "labs":
        return [
          { title: "Department Laboratories", badge: `${dept.labs?.length || 4} Facilities`, desc: "Modern practical laboratories & computational equipment." },
          { title: "Specialized R&D Centers", badge: "Innovation", desc: "Research centers for advanced engineering projects." }
        ];
      case "contact":
        return [
          { title: "Department Office & Helpdesk", badge: "Main Campus", desc: "Academic inquiry, student affairs & consultation." },
          { title: "HOD Office Contact", badge: "Direct", desc: `hod.${dept.id}@rgukt.ac.in • Intercom 2401` }
        ];
      default:
        return [];
    }
  };

  return (
    <div className="container" style={{ paddingBottom: "3rem", maxWidth: "1440px", width: "96%" }}>
      <div style={{ marginBottom: "1rem", display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: "1rem" }}>
        <nav
          aria-label="Department Navigation"
          style={{
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            justifyContent: "center",
            gap: "0.5rem",
            padding: "0.65rem 0.85rem",
            background: "#ffffff",
            borderRadius: "12px",
            border: "1px solid #e2e8f0",
            boxShadow: "0 2px 8px rgba(15, 23, 42, 0.05)",
          }}
        >
          {DEPARTMENT_SECTIONS.map((item) => {
            const isActive = (activeSection || "home") === item.id;
            const isHovered = hoveredDeptSection === item.id;

            return (
              <Link
                key={item.id}
                href={`/departments/${dept.id}/${item.id}`}
                onMouseEnter={() => handleDeptMouseEnter(item.id)}
                onMouseLeave={handleDeptMouseLeave}
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  padding: "0.45rem 0.9rem",
                  borderRadius: "8px",
                  fontSize: "0.88rem",
                  fontWeight: isActive ? 700 : 600,
                  textDecoration: "none",
                  color: isActive ? "#ffffff" : "var(--primary-dark)",
                  background: isActive
                    ? "var(--primary-maroon)"
                    : isHovered
                    ? "#f1f5f9"
                    : "transparent",
                  border: isActive
                    ? "1px solid var(--primary-maroon)"
                    : "1px solid transparent",
                  transition: "all 0.15s ease",
                }}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
        <style>{`
          @keyframes deptBadgeEnter {
            0% {
              opacity: 0;
              transform: translateY(-6px) scale(0.97);
            }
            100% {
              opacity: 1;
              transform: translateY(0) scale(1);
            }
          }
          .dept-name-card {
            animation: deptBadgeEnter 0.45s cubic-bezier(0.16, 1, 0.3, 1) forwards;
            transition: transform 0.25s ease, box-shadow 0.25s ease, border-color 0.25s ease;
          }
          .dept-name-card:hover {
            transform: translateY(-2px);
            box-shadow: 0 6px 16px rgba(128, 0, 0, 0.12) !important;
            border-color: var(--primary-maroon) !important;
          }
        `}</style>
        <div
          className="dept-name-card"
          style={{
            fontWeight: 800,
            fontSize: "1.05rem",
            color: "var(--primary-maroon)",
            textTransform: "uppercase",
            letterSpacing: "0.04em",
            background: "#ffffff",
            borderRadius: "12px",
            border: "1px solid #e2e8f0",
            boxShadow: "0 2px 8px rgba(15, 23, 42, 0.05)",
            padding: "0.85rem 1.25rem",
            whiteSpace: "nowrap",
          }}
        >
          {dept.name}
        </div>
      </div>
      <div
        className="page-content-layout"
        style={{ gridTemplateColumns: "1fr", gap: "0px" }}
      >
        {/* Main Body with Tab Views */}
        <article className="page-main-body" style={{ minHeight: "550px" }}>
          {(activeSection || "home") === "home" && dept.coverImage && (
            <div style={{ marginBottom: "2rem", width: "100%", borderRadius: "12px", overflow: "hidden", boxShadow: "0 4px 15px rgba(0,0,0,0.1)" }}>
              <img src={dept.coverImage} alt={`${dept.name} Cover`} style={{ width: "100%", height: "auto", maxHeight: "400px", objectFit: "cover", display: "block" }} />
            </div>
          )}
          {/* Header Banner */}
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "flex-start",
              marginBottom: "1.5rem",
              paddingBottom: "1.25rem",
              borderBottom: "1px solid #e2e8f0",
              flexWrap: "wrap",
              gap: "0.75rem"
            }}
          >
            <div>
              <span className="badge-category" style={{ marginBottom: "0.4rem", display: "inline-block" }}>
                {dept.category} Discipline
              </span>
              <h2 style={{ color: "var(--primary-dark)", fontSize: "1.75rem", margin: 0 }}>
                {dept.name}
              </h2>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
              <span className="dept-code-badge" style={{ fontSize: "1.05rem", padding: "0.4rem 0.9rem" }}>
                {dept.code}
              </span>
            </div>
          </div>

          {/* Section 0: Home */}
          {activeSection === "home" && (
            <div style={{ display: "flex", flexDirection: "column", gap: "1.75rem", marginBottom: "2rem" }}>
              {/* Vision & Mission */}
              <div style={{ padding: "1.5rem", background: "#fff", borderRadius: "14px", border: "1px solid #e2e8f0" }}>
                <h3 style={{ color: "var(--primary-maroon)", fontSize: "1.15rem", fontWeight: 700, marginBottom: "0.75rem", textTransform: "uppercase", letterSpacing: "0.03em" }}>
                  Our Vision &amp; Mission
                </h3>
                {dept.id === "che" ? (
                  <>
                    <p style={{ color: "#334155", lineHeight: 1.75, marginBottom: "0.75rem" }}>
                      Empowering future leaders in chemical engineering through cutting-edge education and research, driving sustainable solutions and global impact
                    </p>
                    <p style={{ color: "#334155", lineHeight: 1.75, marginBottom: "0.75rem" }}>
                      Providing high quality teaching and research facilities.
                    </p>
                    <p style={{ color: "#334155", lineHeight: 1.75, marginBottom: "0.75rem" }}>
                      Design and deliver curricula to meet the national and global changing needs through student- centric learning methodologies.
                    </p>
                    <p style={{ color: "#334155", lineHeight: 1.75, margin: 0 }}>
                      To enrich the overall personality of the students to anticipate the technological and industrial needs of the nation, and plan and prepare to cater them.
                    </p>
                  </>
                ) : dept.id === "ce" ? (
                  <>
                    <p style={{ color: "#334155", lineHeight: 1.75, marginBottom: "0.75rem" }}>
                      The civil Engineering Department, RGUKT-RKValley strives to become a leader in imparting quality education rooted in engineering basics and performing cutting edge interdisciplinary research in infrastructure and Built Environment, to improve and maintain the quality of life in safe and sustainable manner.
                    </p>
                    <p style={{ color: "#334155", lineHeight: 1.75, margin: 0 }}>
                      The mission of the civil engineering program is to provide a comprehensive and methodical education that equips students with the knowledge, skills, and attitude needed to excel in the field of civil engineering, emphasizing innovation, productivity, and a strong foundation in problem-solving and critical thinking.
                    </p>
                  </>
                ) : dept.id === "ece" ? (
                  <>
                    <p style={{ color: "#334155", lineHeight: 1.75, marginBottom: "0.75rem" }}>
                      Our vision embraces becoming a leading technical resource for Industries while also prioritizing the well-being of humanity and contributing to societal development in the field of Electronics and Communication technology. Through our commitment to innovative technology education, we aim to foster positive impacts on both individuals and communities.
                    </p>
                    <p style={{ color: "#334155", lineHeight: 1.75, margin: 0 }}>
                      Integrating Electronic and Communication technologies as enablers for achieving Sustainable Development Goals (SDGs), focusing on key areas such as healthcare, education, and agricultural productivity in rural communities. Fostering Innovation and Entrepreneurship in establishing sustainable and cost-effective technology solutions that cater to the unique challenges faced by rural areas, promoting accessibility and inclusivity in technology adoption. Facilitating research and development projects that address specific challenges faced by rural populations to ensure sustained progress and meaningful transformation in the lives of those in rural communities. Establishing partnerships with governmental bodies and non-profit organizations to garner support and resources for comprehensive community development initiatives in the electronics and communications sector.
                    </p>
                  </>
                ) : dept.id === "me" ? (
                  <p style={{ color: "#334155", lineHeight: 1.75, margin: 0 }}>
                    Empowering future leaders in Mechanical Engineering through cutting-edge education and research, driving sustainable solutions and global impact
                  </p>
                ) : (
                  <>
                    <p style={{ color: "#334155", lineHeight: 1.75, marginBottom: "0.75rem" }}>
                      To be among the nation&apos;s premier research and teaching institutions in Computer Science and Engineering.
                    </p>
                    <p style={{ color: "#334155", lineHeight: 1.75, margin: 0 }}>
                      To create, share, and apply knowledge in the field of Computer Science, including in interdisciplinary areas that extend the scope of Computer Science and benefit humanity; to educate students to be successful, ethical and effective problem-solvers and life-long learners who will contribute positively to the economic well-being of the nation and who are prepared to tackle complex challenges facing the world.
                    </p>
                  </>
                )}
              </div>

              {/* About Department */}
              <div style={{ padding: "1.5rem", background: "#fff", borderRadius: "14px", border: "1px solid #e2e8f0" }}>
                <h3 style={{ color: "var(--primary-maroon)", fontSize: "1.15rem", fontWeight: 700, marginBottom: "0.75rem" }}>
                  About Department
                </h3>
                {dept.id === "che" ? (
                  <>
                    <p style={{ color: "#334155", lineHeight: 1.75, marginBottom: "0.75rem" }}>
                      The Department of Chemical Engineering in RGUKT-RKValley campus was established in the year 2010. Identifying its significance that Chemical engineering is indispensable to modern society, influencing diverse sectors such as chemicals, pharmaceuticals, energy, and materials. It drives innovation by designing sustainable processes, contributing to cleaner industries and environmental conservation. From developing life-saving pharmaceuticals to optimizing energy production, chemical engineers play a pivotal role in creating efficient processes and materials that impact our daily lives. Their expertise extends to water treatment, biotechnology, and addressing global challenges, showcasing the field&apos;s vital contribution to economic growth, technological advancement, and the well-being of our planet.
                    </p>
                    <p style={{ color: "#334155", lineHeight: 1.75, marginBottom: "0.75rem" }}>
                      The graduated chemical engineers have many career options to choose – like placement in MNCs, industry, teaching, research or an admission into PG courses like M.Tech, M.S or MBA in India or countries like USA, U.K, Germany and Australia. A few of our graduates turn into entrepreneurs. The department continues to upgrade chemical engineering syllabus structure, experiments and infrastructure to keep abreast with latest developments in chemical engineering and allied fields.
                    </p>
                    <p style={{ color: "#334155", lineHeight: 1.75, marginBottom: "0.75rem" }}>
                      The department has instituted Chemical Engineering Departmental Club of Innovative cell and Hobby cell to hone the skills of the students. Apart from regular class work, the students regularly update and develop through various co-curricular activities organized in the department like seminars, conferences, workshops, industrial visits, summer internship training and invited talks by eminent personalities like successful alumni, scientists and industrialists. The department has Indian Institute of Chemical Engineers (IIChE) students&apos; chapter, a professional body that was adjudged as Best Students&apos; Chapter in the country during the year 2001.
                    </p>
                    <p style={{ color: "#334155", lineHeight: 1.75, margin: 0 }}>
                      The department has highly energetic and enthusiastic staff with academic and research pursuit. They are involved in the institute level activities like Higher education cell, Competitive cell, Student Development Campus Activity cell and Student Mitra (Student body)
                    </p>
                  </>
                ) : dept.id === "ce" ? (
                  <>
                    <p style={{ color: "#334155", lineHeight: 1.75, marginBottom: "0.75rem" }}>
                      Rajiv Gandhi University of Knowledge Technologies (RGUKT) serves as a beacon of education in India, standing as a public university system with a distinctive focus on delivering high-quality education across various disciplines, notably emphasizing technology and innovation. Established with the purpose of addressing the educational needs of rural youth and fostering advancements in technology and research, RGUKT has become a cornerstone in shaping the intellectual landscape of the region. The Department of Civil Engineering at RGUKT RK Valley was established in 2010. Since then Civil Engineering Department has contributed not only in academic excellence but also in research and consultancy development from past 9 Years.
                    </p>
                    <p style={{ color: "#334155", lineHeight: 1.75, marginBottom: "0.75rem" }}>
                      The evolutionary journey of civil engineering, spanning millennia from the grand constructions of ancient civilizations to the contemporary era&apos;s cutting-edge technologies and sustainability practices, finds resonance in RGUKT&apos;s educational philosophy. This institution is committed to aligning its curriculum with the ever-changing trends in civil engineering. It integrates advanced materials, sophisticated structural analysis software, and modern technologies into its programs, ensuring that students are well-equipped with the technical prowess needed to thrive in today&apos;s dynamic engineering landscape.
                    </p>
                    <p style={{ color: "#334155", lineHeight: 1.75, marginBottom: "0.75rem" }}>
                      Furthermore, RGUKT recognizes the imperative for sustainability and resilience in civil engineering. The university places a strong emphasis on fostering a holistic approach to infrastructure development. This involves instilling in students an understanding of the importance of community engagement, social impact, and global connectivity in the planning and execution of engineering projects. RGUKT envisions its graduates not only as technically proficient engineers but also as environmentally conscious and socially responsible contributors to the field.
                    </p>
                    <p style={{ color: "#334155", lineHeight: 1.75, margin: 0 }}>
                      In this dynamic and ever-evolving educational landscape, RGUKT endeavors to prepare a cadre of civil engineering professionals who can navigate the complexities of the modern world. To obtain the most accurate and up-to-date information about RGUKT&apos;s programs, including civil engineering, interested individuals are encouraged to explore the official university website or directly contact the institution. This ensures access to comprehensive details about academic offerings, admission requirements, faculty expertise, and other pertinent information crucial for prospective students and stakeholders.
                    </p>
                  </>
                ) : dept.id === "me" ? (
                  <>
                    <p style={{ color: "#334155", lineHeight: 1.75, marginBottom: "0.75rem" }}>
                      The Department of Mechanical Engineering established in the year 2010 and offers both B.Tech courses.
                    </p>
                    <p style={{ color: "#334155", lineHeight: 1.75, marginBottom: "0.75rem" }}>
                      The department&apos;s laboratories are equipped with advanced tools, including Wire EDM, 3D printers, CMM, CNC machines, Universal Milling, Robotic Arm, and IC engines. These facilities enable students to gain practical experience with both basic and sophisticated equipment. Additionally, the Design and Simulation Laboratory, equipped with 10 high-end systems, facilitates the use of software packages such as AutoCAD, CATIA, SOLIDWORKS, ANSYS, and MATLAB, enhancing students&apos; design skills.
                    </p>
                    <p style={{ color: "#334155", lineHeight: 1.75, margin: 0 }}>
                      Graduates from the Mechanical Engineering program have secured positions in reputable companies like Mahindra &amp; Mahindra, BOSCH India, Hyundai, and others. The department&apos;s students actively participate in state and national-level competitions, consistently winning prizes and awards for their accomplishments.
                    </p>
                  </>
                ) : (
                  <>
                    <p style={{ color: "#334155", lineHeight: 1.75, marginBottom: "0.75rem" }}>
                      The Department of Computer Science and Engineering, RGUKT RK Valley campus was established in the year 2010. Since inception, the Department has maintained top standards in academics.
                    </p>
                    <p style={{ color: "#334155", lineHeight: 1.75, margin: 0 }}>
                      The Department of Computer Science and Engineering at RGUKT RKValley is committed to excellence in Computer Science and Engineering in the context of the evolving discipline. The Department has a strong core curriculum complemented by electives in the important emerging areas. It is provided with very good experimental facilities for research and a strong technical staff.
                    </p>
                  </>
                )}
              </div>

              {/* Head of the Department */}
              {hodFaculty && (
                <div style={{ padding: "1.5rem", background: "#fff", borderRadius: "14px", border: "1px solid #e2e8f0" }}>
                  <h3 style={{ color: "var(--primary-maroon)", fontSize: "1.15rem", fontWeight: 700, marginBottom: "1rem" }}>
                    Head of the Department
                  </h3>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: "1.25rem", alignItems: "center" }}>
                    <div style={{ width: "110px", height: "130px", borderRadius: "12px", overflow: "hidden", border: "2px solid var(--primary-maroon)", flexShrink: 0, background: "#f1f5f9", display: "flex", alignItems: "center", justifyContent: "center" }}>
                      {hodFaculty.image ? (
                        <img
                          src={hodFaculty.image}
                          alt={hodFaculty.name}
                          style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "top center" }}
                        />
                      ) : dept.id === "ece" ? (
                  <>
                    <p style={{ color: "#334155", lineHeight: 1.75, marginBottom: "0.75rem" }}>
                      Our vision embraces becoming a leading technical resource for Industries while also prioritizing the well-being of humanity and contributing to societal development in the field of Electronics and Communication technology. Through our commitment to innovative technology education, we aim to foster positive impacts on both individuals and communities.
                    </p>
                    <p style={{ color: "#334155", lineHeight: 1.75, margin: 0 }}>
                      Integrating Electronic and Communication technologies as enablers for achieving Sustainable Development Goals (SDGs), focusing on key areas such as healthcare, education, and agricultural productivity in rural communities. Fostering Innovation and Entrepreneurship in establishing sustainable and cost-effective technology solutions that cater to the unique challenges faced by rural areas, promoting accessibility and inclusivity in technology adoption. Facilitating research and development projects that address specific challenges faced by rural populations to ensure sustained progress and meaningful transformation in the lives of those in rural communities. Establishing partnerships with governmental bodies and non-profit organizations to garner support and resources for comprehensive community development initiatives in the electronics and communications sector.
                    </p>
                  </>
                ) : (
                        <span style={{ fontSize: "2rem", fontWeight: 800, color: "var(--primary-maroon)" }}>
                          {hodFaculty.name.split(" ").filter(Boolean).slice(-2).map((n) => n[0]).join("")}
                        </span>
                      )}
                    </div>
                    <div style={{ flex: 1, minWidth: "220px" }}>
                      <div style={{ fontWeight: 700, fontSize: "1.08rem", color: "#0f172a" }}>{hodFaculty.name}</div>
                      <div style={{ color: "var(--primary-maroon)", fontWeight: 600, fontSize: "0.92rem", marginBottom: "0.4rem" }}>{hodFaculty.designation}</div>
                      {hodFaculty.qualification && (
                        <div style={{ color: "#475569", fontSize: "0.92rem", marginBottom: "0.25rem" }}><strong>Education:</strong> {hodFaculty.qualification}</div>
                      )}
                      {hodFaculty.email && (
                        <div style={{ color: "#475569", fontSize: "0.92rem", marginBottom: "0.65rem" }}><strong>Email:</strong> {hodFaculty.email}</div>
                      )}
                      <Link
                        href={`/departments/${dept.id}/faculty/${hodFaculty.id}`}
                        className="director-profile-btn"
                        style={{ width: "auto", display: "inline-flex", padding: "0.45rem 0.9rem" }}
                      >
                        View Profile
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                          <line x1="5" y1="12" x2="19" y2="12" />
                          <polyline points="12 5 19 12 12 19" />
                        </svg>
                      </Link>
                    </div>
                  </div>
                </div>
              )}

              {/* Lab Facilities */}
              <div style={{ padding: "1.5rem", background: "#fff", borderRadius: "14px", border: "1px solid #e2e8f0" }}>
                <h3 style={{ color: "var(--primary-maroon)", fontSize: "1.15rem", fontWeight: 700, marginBottom: "0.65rem" }}>
                  Lab Facilities
                </h3>
                <p style={{ color: "#334155", lineHeight: 1.7, marginBottom: "0.75rem" }}>
                  The department has following well equipped laboratories which provide practical instruction to undergraduate students and facilities for post-graduate training, research work and consultancy.
                </p>
                <ul style={{ margin: 0, paddingLeft: 0, listStyle: "none", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: "0.65rem 1.75rem", color: "#334155", fontSize: "0.94rem" }}>
                  {dept.labs.map((lab, lIdx) => (
                    <li key={lIdx} style={{ display: "flex", alignItems: "flex-start", gap: "0.5rem", lineHeight: 1.45 }}>
                      <span style={{ color: "var(--primary-maroon)", fontWeight: 700, flexShrink: 0 }}>•</span>
                      <span>{lab}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Contact */}
              <div style={{ padding: "1.5rem", background: "#fff", borderRadius: "14px", border: "1px solid #e2e8f0" }}>
                <h3 style={{ color: "var(--primary-maroon)", fontSize: "1.15rem", fontWeight: 700, marginBottom: "0.65rem" }}>
                  Contact
                </h3>
                <p style={{ color: "#334155", lineHeight: 1.7, margin: 0 }}>
                  The Head of the Department<br />
                  Department Building of {dept.id === "che" ? "Chemical" : dept.id === "ce" ? "Civil" : dept.id === "me" ? "Mechanical" : dept.code || dept.name},<br />
                  RGUKT RKValley (Idupulapaya),<br />
                  Vempalli Mandalam,<br />
                  Kadapa District,<br />
                  Andhra Pradesh - 516330
                </p>
              </div>
            </div>
          )}

          {/* Section 1: Faculty */}
          {(activeSection === "faculty" || !activeSection) && (
            dept.id === "humanities" ? (
              <section style={{ marginBottom: "2rem" }}>
                {(() => {
                  const humanitiesDisciplines = [
                    {
                      name: "Management",
                      code: "MGMT",
                      overview: "Management studies, organizational leadership, economics, and business fundamentals.",
                      icon: <Briefcase size={22} />,
                    },
                    {
                      name: "Telugu",
                      code: "TEL",
                      overview: "Telugu language, classical & modern literature, and cultural heritage studies.",
                      icon: <BookOpen size={22} />,
                    },
                    {
                      name: "Fine Arts",
                      code: "FA",
                      overview: "Visual arts, drawing, painting, and creative design expression.",
                      icon: <Palette size={22} />,
                    },
                    {
                      name: "Music",
                      code: "MUS",
                      overview: "Vocal & instrumental music training, theory, and performing arts.",
                      icon: <Music size={22} />,
                    },
                  ];
                  const activeDiscipline = humanitiesDisciplines.find((d) => d.name === selectedHumanitiesDiscipline);

                  if (activeDiscipline) {
                    return (
                      <div>
                        <button
                          type="button"
                          onClick={() => setSelectedHumanitiesDiscipline(null)}
                          className="btn btn-secondary"
                          style={{
                            display: "inline-flex",
                            alignItems: "center",
                            gap: "0.4rem",
                            fontSize: "0.85rem",
                            padding: "0.45rem 0.9rem",
                            marginBottom: "1.5rem",
                          }}
                        >
                          <ArrowLeft size={15} />
                          Back to Departments
                        </button>

                        <div
                          style={{
                            background: "#ffffff",
                            border: "1px solid #e2e8f0",
                            borderLeft: "4px solid var(--accent-royal)",
                            borderRadius: "12px",
                            padding: "2rem",
                            boxShadow: "0 4px 14px rgba(15, 23, 42, 0.05)",
                          }}
                        >
                          <div className="dept-header" style={{ marginBottom: "1rem" }}>
                            <div
                              className="dept-icon-box"
                              style={{ background: "#fee2e2", color: "var(--accent-royal)" }}
                            >
                              {activeDiscipline.icon}
                            </div>
                            <span
                              className="dept-code-badge"
                              style={{
                                color: "var(--accent-royal)",
                                background: "#fdf2f4",
                                borderColor: "#fecdd3",
                              }}
                            >
                              {activeDiscipline.code}
                            </span>
                          </div>

                          <h3 style={{ color: "var(--accent-royal)", fontSize: "1.5rem", fontWeight: 800, margin: "0 0 0.6rem 0" }}>
                            {activeDiscipline.name}
                          </h3>
                          <p style={{ color: "#475569", fontSize: "1rem", lineHeight: 1.7, margin: "0 0 1.5rem 0" }}>
                            {activeDiscipline.overview}
                          </p>

                          <div
                            style={{
                              background: "#f8fafc",
                              border: "1px dashed #cbd5e1",
                              borderRadius: "8px",
                              padding: "1.25rem",
                              marginBottom: "1.5rem",
                              color: "#64748b",
                              fontSize: "0.95rem",
                            }}
                          >
                            Detailed faculty profiles and course information for <strong>{activeDiscipline.name}</strong> will be updated soon.
                          </div>

                          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem" }}>
                            <Link href="/departments/humanities/staff" className="btn btn-secondary" style={{ fontSize: "0.85rem", textDecoration: "none" }}>
                              View Staff
                            </Link>
                            <Link href="/departments/humanities/curricula" className="btn btn-secondary" style={{ fontSize: "0.85rem", textDecoration: "none" }}>
                              View Curricula
                            </Link>
                            <Link href="/departments/humanities/bos" className="btn btn-secondary" style={{ fontSize: "0.85rem", textDecoration: "none" }}>
                              Board of Studies
                            </Link>
                            <Link href="/departments/humanities/contact" className="btn btn-primary" style={{ fontSize: "0.85rem", textDecoration: "none" }}>
                              Contact Department
                            </Link>
                          </div>
                        </div>
                      </div>
                    );
                  }

                  return (
                    <>
                      <div style={{ marginBottom: "1.5rem" }}>
                        <h3 style={{ color: "var(--primary-dark)", fontSize: "1.35rem", margin: "0 0 0.35rem 0", fontWeight: 800 }}>
                          Departments
                        </h3>
                        <p style={{ fontSize: "0.92rem", color: "#64748b", margin: 0 }}>
                          Disciplines under the Department of {dept.name}.
                        </p>
                      </div>

                      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: "1.5rem" }}>
                        {humanitiesDisciplines.map((item) => (
                          <div
                            key={item.name}
                            className="department-card dept-card-red"
                            role="button"
                            tabIndex={0}
                            onClick={() => setSelectedHumanitiesDiscipline(item.name)}
                            onKeyDown={(e) => {
                              if (e.key === "Enter" || e.key === " ") {
                                e.preventDefault();
                                setSelectedHumanitiesDiscipline(item.name);
                              }
                            }}
                            style={{ cursor: "pointer" }}
                          >
                            <div className="dept-header">
                              <div
                                className="dept-icon-box"
                                style={{
                                  background: "#fee2e2",
                                  color: "var(--accent-royal)",
                                }}
                              >
                                {item.icon}
                              </div>
                              <span
                                className="dept-code-badge"
                                style={{
                                  color: "var(--accent-royal)",
                                  background: "#fdf2f4",
                                  borderColor: "#fecdd3",
                                }}
                              >
                                {item.code}
                              </span>
                            </div>
                            <h4 className="dept-title" style={{ color: "var(--accent-royal)" }}>
                              {item.name}
                            </h4>
                            <p className="dept-overview">{item.overview}</p>
                            <div className="dept-action-row" style={{ justifyContent: "flex-end" }}>
                              <button
                                type="button"
                                className="btn-dept-explore"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  setSelectedHumanitiesDiscipline(item.name);
                                }}
                                style={{ cursor: "pointer" }}
                              >
                                Explore <ArrowRight size={13} style={{ display: "inline-block", marginLeft: "2px", verticalAlign: "middle" }} />
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    </>
                  );
                })()}
              </section>
            ) : (
            <section style={{ marginBottom: "2rem" }}>
            <div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", flexWrap: "wrap", gap: "1rem", marginBottom: "1.5rem" }}>
                <div>
                  <h3 style={{ color: "var(--primary-dark)", fontSize: "1.35rem", margin: "0 0 0.35rem 0", fontWeight: 800 }}>
                    Faculty Directory & Profiles
                  </h3>
                  <p style={{ fontSize: "0.92rem", color: "#64748b", margin: 0 }}>
                    Meet the professors, research mentors, and educators shaping the future of {dept.name}.
                  </p>
                </div>

                {/* Quick Search Filter */}
                <div style={{ position: "relative", minWidth: "260px" }}>
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search faculty, research area..."
                    style={{
                      width: "100%",
                      padding: "0.55rem 0.85rem 0.55rem 2.2rem",
                      fontSize: "0.85rem",
                      borderRadius: "6px",
                      border: "1px solid #cbd5e1",
                      outline: "none",
                      background: "#f8fafc"
                    }}
                  />
                  <svg
                    style={{ position: "absolute", left: "0.75rem", top: "50%", transform: "translateY(-50%)", width: "15px", height: "15px", color: "#94a3b8" }}
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <circle cx="11" cy="11" r="8"></circle>
                    <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
                  </svg>
                </div>
              </div>

              {/* HOD Executive Spotlight Card */}
              {(!searchQuery || hodFaculty.name.toLowerCase().includes(searchQuery.toLowerCase())) && (
                <div
                  style={{
                    background: "#ffffff",
                    border: "1px solid #e2e8f0",
                    borderRadius: "12px",
                    padding: "1.25rem 1.5rem",
                    marginBottom: "1.75rem",
                    boxShadow: "0 2px 8px rgba(15, 23, 42, 0.04)",
                    display: "flex",
                    gap: "1.25rem",
                    alignItems: "center",
                    flexWrap: "wrap"
                  }}
                >
                  {/* Portrait Avatar */}
                  <div
                    style={{
                      width: "80px",
                      width: "120px",
                      height: "145px",
                      borderRadius: "12px",
                      border: "1px solid #e2e8f0",
                      background: hodFaculty.image ? `url(${hodFaculty.image}) center top / cover no-repeat` : "#7a0019",
                      color: "#ffffff",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      flexShrink: 0,
                    }}
                  >
                    {!hodFaculty.image && (
                      <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                        <circle cx="12" cy="7" r="4"></circle>
                      </svg>
                    )}
                  </div>

                  <div style={{ flex: 1, minWidth: "220px" }}>
                    <div style={{ fontSize: "0.75rem", fontWeight: 700, color: "var(--primary-maroon)", textTransform: "uppercase", letterSpacing: "0.04em", marginBottom: "0.2rem" }}>
                      Head of the Department
                    </div>
                    <h4 style={{ margin: "0 0 0.25rem 0", color: "var(--primary-dark)", fontSize: "1.2rem", fontWeight: 700 }}>
                      {hodFaculty.name}
                    </h4>
                    <div style={{ fontSize: "0.86rem", color: "#475569", marginBottom: "0.25rem" }}>
                      {hodFaculty.qualification}
                    </div>
                    <div style={{ fontSize: "0.85rem", color: "#64748b" }}>
                      <a href={`mailto:${hodFaculty.email}`} style={{ color: "var(--primary-maroon)", fontWeight: 600, textDecoration: "none" }}>
                        {hodFaculty.email}
                      </a>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => router.push(`/departments/${dept.id}/faculty/${hodFaculty.id}`)}
                    className="btn btn-primary"
                    style={{
                      fontSize: "0.75rem",
                      padding: "0.3rem 0.75rem",
                      whiteSpace: "nowrap",
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "0.25rem",
                      borderRadius: "5px",
                      boxShadow: "0 2px 6px rgba(122, 0, 25, 0.25)"
                    }}
                  >
                    View Profile
                    <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                      <path d="M5 12h14M12 5l7 7-7 7" />
                    </svg>
                  </button>
                </div>
              )}

              {/* Faculty Directory Header */}
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "1rem", marginBottom: "1rem" }}>
                <div style={{ fontSize: "0.92rem", fontWeight: 700, color: "var(--primary-dark)" }}>
                  Showing {filteredFaculty.length} Faculty Members
                </div>
              </div>

              {/* Faculty List View */}
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "0.85rem"
                }}
              >
                {filteredFaculty.map((fac) => {
                  const expText = fac.experience?.trim();
                  const qualText = fac.qualification?.trim();
                  const specText = fac.specialization?.trim();
                  const desigText = fac.designation?.split("&")[0].trim().toUpperCase();

                  return (
                    <div
                      key={fac.id}
                      style={{
                        background: "#ffffff",
                        border: "1px solid #e2e8f0",
                        borderLeft: "4px solid var(--primary-maroon)",
                        borderRadius: "10px",
                        padding: "0.85rem 1.15rem",
                        boxShadow: "0 2px 8px rgba(15, 23, 42, 0.04)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        gap: "1rem",
                        flexWrap: "wrap",
                        transition: "all 0.2s ease"
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.boxShadow = "0 8px 20px -6px rgba(122, 0, 25, 0.12)";
                        e.currentTarget.style.transform = "translateY(-1px)";
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.boxShadow = "0 2px 8px rgba(15, 23, 42, 0.04)";
                        e.currentTarget.style.transform = "translateY(0)";
                      }}
                    >
                      <div style={{ display: "flex", alignItems: "center", gap: "1rem", flex: "1 1 320px", minWidth: 0 }}>
                        {/* Portrait Avatar with graceful fallback */}
                        <div
                          style={{
                            width: "92px",
                            height: "112px",
                            borderRadius: "10px",
                            border: "1.5px solid #e2e8f0",
                            background: "linear-gradient(135deg, #7a0019 0%, #4a000e 100%)",
                            color: "#ffffff",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            flexShrink: 0,
                            overflow: "hidden",
                            position: "relative"
                          }}
                        >
                          {fac.image ? (
                            <img
                              src={fac.image}
                              alt={fac.name}
                              style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center top" }}
                              onError={(e) => {
                                e.currentTarget.style.display = "none";
                              }}
                            />
                          ) : dept.id === "ece" ? (
                  <>
                    <p style={{ color: "#334155", lineHeight: 1.75, marginBottom: "0.75rem" }}>
                      Our vision embraces becoming a leading technical resource for Industries while also prioritizing the well-being of humanity and contributing to societal development in the field of Electronics and Communication technology. Through our commitment to innovative technology education, we aim to foster positive impacts on both individuals and communities.
                    </p>
                    <p style={{ color: "#334155", lineHeight: 1.75, margin: 0 }}>
                      Integrating Electronic and Communication technologies as enablers for achieving Sustainable Development Goals (SDGs), focusing on key areas such as healthcare, education, and agricultural productivity in rural communities. Fostering Innovation and Entrepreneurship in establishing sustainable and cost-effective technology solutions that cater to the unique challenges faced by rural areas, promoting accessibility and inclusivity in technology adoption. Facilitating research and development projects that address specific challenges faced by rural populations to ensure sustained progress and meaningful transformation in the lives of those in rural communities. Establishing partnerships with governmental bodies and non-profit organizations to garner support and resources for comprehensive community development initiatives in the electronics and communications sector.
                    </p>
                  </>
                ) : (
                            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                              <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                              <circle cx="12" cy="7" r="4"></circle>
                            </svg>
                          )}
                        </div>

                        <div style={{ flex: 1, minWidth: 0 }}>
                          <h4 style={{ margin: "0 0 0.25rem 0", fontSize: "1.05rem", color: "var(--primary-dark)", fontWeight: 700, lineHeight: 1.3 }}>
                            {fac.name}
                          </h4>

                          {(desigText || expText) && (
                            <div style={{ display: "flex", alignItems: "center", gap: "0.45rem", marginBottom: "0.35rem", flexWrap: "wrap" }}>
                              {desigText && (
                                <span
                                  style={{
                                    fontSize: "0.66rem",
                                    fontWeight: 700,
                                    background: fac.isHod ? "var(--primary-maroon)" : "#fdf2f4",
                                    color: fac.isHod ? "#ffffff" : "var(--primary-maroon)",
                                    border: "1px solid #f9d5dc",
                                    padding: "0.14rem 0.45rem",
                                    borderRadius: "4px",
                                    letterSpacing: "0.3px"
                                  }}
                                >
                                  {desigText}
                                </span>
                              )}
                              {expText && (
                                <span style={{ fontSize: "0.74rem", color: "#64748b", fontWeight: 500 }}>
                                  • {expText.split(" ")[0]} Years Exp
                                </span>
                              )}
                            </div>
                          )}

                          {qualText && (
                            <div style={{ fontSize: "0.82rem", color: "#475569", marginBottom: "0.18rem", lineHeight: 1.35 }}>
                              <strong style={{ color: "#334155" }}>Qualification:</strong> {qualText}
                            </div>
                          )}

                          {specText && (
                            <div style={{ fontSize: "0.82rem", color: "#475569", lineHeight: 1.35 }}>
                              <strong style={{ color: "#334155" }}>Specialization:</strong> {specText}
                            </div>
                          )}
                        </div>
                      </div>

                      {/* Right Side: View Profile Button */}
                      <div style={{ flexShrink: 0 }}>
                        <button
                          type="button"
                          onClick={() => router.push(`/departments/${dept.id}/faculty/${fac.id}`)}
                          className="btn"
                          style={{
                            background: "linear-gradient(135deg, #7a0019 0%, #4a000e 100%)",
                            color: "#ffffff",
                            border: "none",
                            padding: "0.4rem 0.9rem",
                            fontSize: "0.78rem",
                            fontWeight: 600,
                            borderRadius: "6px",
                            display: "inline-flex",
                            alignItems: "center",
                            gap: "0.3rem",
                            whiteSpace: "nowrap",
                            boxShadow: "0 2px 5px rgba(122, 0, 25, 0.2)",
                            cursor: "pointer"
                          }}
                        >
                          View Profile <ArrowRight size={15} />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>


              {isLoadingFaculty && filteredFaculty.length === 0 ? (
                <div className="spinning-loader-wrap" style={{ padding: "2.5rem 1rem" }}>
                  <div className="spinning-loader" />
                  <p style={{ margin: 0, fontSize: "0.9rem", fontWeight: 500 }}>Loading faculty profiles...</p>
                </div>
              ) : filteredFaculty.length === 0 && (!searchQuery || !hodFaculty?.name?.toLowerCase().includes(searchQuery.toLowerCase())) ? (
                <div style={{ textAlign: "center", padding: "3rem 1rem", background: "#f8fafc", borderRadius: "8px", color: "#64748b" }}>
                  <p>No faculty members found{searchQuery ? ` matching "${searchQuery}"` : ""}.</p>
                  {searchQuery && (
                    <button type="button" onClick={() => setSearchQuery("")} className="btn btn-secondary" style={{ fontSize: "0.85rem", marginTop: "0.5rem" }}>
                      Clear Search Filter
                    </button>
                  )}
                </div>
              ) : null}
            </div>
            </section>
            )
          )}

          {/* Section 2: Staff */}
          {activeSection === "staff" && (
            <section style={{ marginBottom: "2rem" }}>
            <div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", flexWrap: "wrap", gap: "1rem", marginBottom: "1.5rem" }}>
                <div>
                  <h3 style={{ color: "var(--primary-dark)", fontSize: "1.35rem", margin: "0 0 0.35rem 0", fontWeight: 800 }}>
                    Department Supporting Staff
                  </h3>
                  <p style={{ fontSize: "0.92rem", color: "#64748b", margin: 0 }}>
                    Dedicated technical officers, laboratory assistants, and administrative personnel ensuring smooth day-to-day operations.
                  </p>
                </div>

                {/* Quick Search Filter */}
                <div style={{ position: "relative", minWidth: "260px" }}>
                  <input
                    type="text"
                    value={staffSearchQuery}
                    onChange={(e) => setStaffSearchQuery(e.target.value)}
                    placeholder="Search staff, role, specialization..."
                    style={{
                      width: "100%",
                      padding: "0.55rem 0.85rem 0.55rem 2.2rem",
                      fontSize: "0.85rem",
                      borderRadius: "6px",
                      border: "1px solid #cbd5e1",
                      outline: "none",
                      background: "#f8fafc"
                    }}
                  />
                  <svg
                    style={{ position: "absolute", left: "0.75rem", top: "50%", transform: "translateY(-50%)", width: "15px", height: "15px", color: "#94a3b8" }}
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <circle cx="11" cy="11" r="8"></circle>
                    <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
                  </svg>
                </div>
              </div>

              {/* Staff Directory Header */}
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "1rem", marginBottom: "1rem" }}>
                <div style={{ fontSize: "0.92rem", fontWeight: 700, color: "var(--primary-dark)" }}>
                  Showing {filteredStaff.length} Supporting Staff Members
                </div>
              </div>

              {/* Staff List View (Identical to Faculty Profiles) */}
              <div style={{ display: "flex", flexDirection: "column", gap: "0.85rem" }}>
                {filteredStaff.map((staff) => {
                  const expText = staff.experience?.trim();
                  const qualText = staff.qualification?.trim();
                  const respText = staff.responsibilities?.trim();
                  const roleText = staff.role?.trim().toUpperCase();

                  return (
                    <div
                      key={staff.id}
                      style={{
                        background: "#ffffff",
                        border: "1px solid #e2e8f0",
                        borderLeft: "4px solid var(--primary-maroon)",
                        borderRadius: "10px",
                        padding: "0.85rem 1.15rem",
                        boxShadow: "0 2px 8px rgba(15, 23, 42, 0.04)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        gap: "1rem",
                        flexWrap: "wrap",
                        transition: "all 0.2s ease"
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.boxShadow = "0 8px 20px -6px rgba(122, 0, 25, 0.12)";
                        e.currentTarget.style.transform = "translateY(-1px)";
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.boxShadow = "0 2px 8px rgba(15, 23, 42, 0.04)";
                        e.currentTarget.style.transform = "translateY(0)";
                      }}
                    >
                      <div style={{ display: "flex", alignItems: "center", gap: "1rem", flex: "1 1 320px", minWidth: 0 }}>
                        <div
                          style={{
                            width: "92px",
                            height: "112px",
                            borderRadius: "10px",
                            border: "1.5px solid #e2e8f0",
                            background: "linear-gradient(135deg, #7a0019 0%, #4a000e 100%)",
                            color: "#ffffff",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            flexShrink: 0,
                            overflow: "hidden",
                            position: "relative"
                          }}
                        >
                          {staff.image ? (
                            <img
                              src={staff.image}
                              alt={staff.name}
                              style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center top" }}
                              onError={(e) => {
                                e.currentTarget.style.display = "none";
                              }}
                            />
                          ) : dept.id === "ece" ? (
                  <>
                    <p style={{ color: "#334155", lineHeight: 1.75, marginBottom: "0.75rem" }}>
                      Our vision embraces becoming a leading technical resource for Industries while also prioritizing the well-being of humanity and contributing to societal development in the field of Electronics and Communication technology. Through our commitment to innovative technology education, we aim to foster positive impacts on both individuals and communities.
                    </p>
                    <p style={{ color: "#334155", lineHeight: 1.75, margin: 0 }}>
                      Integrating Electronic and Communication technologies as enablers for achieving Sustainable Development Goals (SDGs), focusing on key areas such as healthcare, education, and agricultural productivity in rural communities. Fostering Innovation and Entrepreneurship in establishing sustainable and cost-effective technology solutions that cater to the unique challenges faced by rural areas, promoting accessibility and inclusivity in technology adoption. Facilitating research and development projects that address specific challenges faced by rural populations to ensure sustained progress and meaningful transformation in the lives of those in rural communities. Establishing partnerships with governmental bodies and non-profit organizations to garner support and resources for comprehensive community development initiatives in the electronics and communications sector.
                    </p>
                  </>
                ) : (
                            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                              <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                              <circle cx="12" cy="7" r="4"></circle>
                            </svg>
                          )}
                        </div>

                        <div style={{ flex: 1, minWidth: 0 }}>
                          <h4 style={{ margin: "0 0 0.25rem 0", fontSize: "1.05rem", color: "var(--primary-dark)", fontWeight: 700, lineHeight: 1.3 }}>
                            {staff.name}
                          </h4>

                          {(roleText || expText) && (
                            <div style={{ display: "flex", alignItems: "center", gap: "0.45rem", marginBottom: "0.35rem", flexWrap: "wrap" }}>
                              {roleText && (
                                <span
                                  style={{
                                    fontSize: "0.66rem",
                                    fontWeight: 700,
                                    background: "#fdf2f4",
                                    color: "var(--primary-maroon)",
                                    border: "1px solid #f9d5dc",
                                    padding: "0.14rem 0.45rem",
                                    borderRadius: "4px",
                                    letterSpacing: "0.3px"
                                  }}
                                >
                                  {roleText}
                                </span>
                              )}
                              {expText && (
                                <span style={{ fontSize: "0.74rem", color: "#64748b", fontWeight: 500 }}>
                                  • {expText}
                                </span>
                              )}
                            </div>
                          )}

                          {qualText && (
                            <div style={{ fontSize: "0.82rem", color: "#475569", marginBottom: "0.18rem", lineHeight: 1.35 }}>
                              <strong style={{ color: "#334155" }}>Qualification:</strong> {qualText}
                            </div>
                          )}

                          {respText && (
                            <div style={{ fontSize: "0.82rem", color: "#475569", lineHeight: 1.35 }}>
                              <strong style={{ color: "#334155" }}>Key Responsibilities:</strong> {respText}
                            </div>
                          )}
                        </div>
                      </div>

                      <div style={{ flexShrink: 0 }}>
                        <button
                          type="button"
                          onClick={() => router.push(`/departments/${dept.id}/faculty/${staff.id}`)}
                          className="btn"
                          style={{
                            background: "linear-gradient(135deg, #7a0019 0%, #4a000e 100%)",
                            color: "#ffffff",
                            border: "none",
                            padding: "0.4rem 0.9rem",
                            fontSize: "0.78rem",
                            fontWeight: 600,
                            borderRadius: "6px",
                            display: "inline-flex",
                            alignItems: "center",
                            gap: "0.3rem",
                            whiteSpace: "nowrap",
                            boxShadow: "0 2px 5px rgba(122, 0, 25, 0.2)",
                            cursor: "pointer"
                          }}
                        >
                          View Profile <ArrowRight size={15} />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>

              {filteredStaff.length === 0 && staffSearchQuery && (
                <div style={{ textAlign: "center", padding: "3rem 1rem", background: "#f8fafc", borderRadius: "8px", color: "#64748b", marginTop: "1rem" }}>
                  <p>No staff members found matching &quot;{staffSearchQuery}&quot;.</p>
                  <button type="button" onClick={() => setStaffSearchQuery("")} className="btn btn-secondary" style={{ fontSize: "0.85rem", marginTop: "0.5rem" }}>
                    Clear Search Filter
                  </button>
                </div>
              )}
            </div>
            </section>
          )}

          {/* Section 3: Curricula */}
          {activeSection === "curricula" && (
            <section style={{ marginBottom: "2rem" }}>
            <div>
              <h3 style={{ color: "var(--primary-dark)", fontSize: "1.35rem", marginBottom: "0.5rem", fontWeight: 800 }}>
                Course Curricula & Academic Regulations
              </h3>
              <p style={{ fontSize: "0.92rem", color: "#64748b", marginBottom: "1.5rem" }}>
                Industry-aligned 4-Year B.Tech curriculum designed in accordance with AICTE model framework, Bloom’s Taxonomy, and National Education Policy (NEP 2020).
              </p>

              <div className="curricula-years-grid">
                <div
                  style={{
                    background: "#ffffff",
                    padding: "1.35rem 1.5rem",
                    borderRadius: "8px",
                    borderTop: "1px solid #f2cfd5",
                    borderRight: "1px solid #f2cfd5",
                    borderBottom: "1px solid #f2cfd5",
                    borderLeft: "5px solid var(--primary-maroon)",
                    boxShadow: "0 2px 6px rgba(122, 0, 25, 0.04)"
                  }}
                >
                  <h4 style={{ margin: "0 0 0.35rem 0", color: "var(--primary-maroon)", fontSize: "1.05rem", fontWeight: 700 }}>
                    Engineering Year 1 (E1)
                  </h4>
                  <p style={{ fontSize: "0.88rem", color: "#475569", margin: 0, lineHeight: 1.5 }}>
                    Foundations in Mathematics, Programming, Engineering Physics &amp; Basic Sciences.
                  </p>
                </div>

                <div
                  style={{
                    background: "#ffffff",
                    padding: "1.35rem 1.5rem",
                    borderRadius: "8px",
                    borderTop: "1px solid #fef08a",
                    borderRight: "1px solid #fef08a",
                    borderBottom: "1px solid #fef08a",
                    borderLeft: "5px solid #d97706",
                    boxShadow: "0 2px 6px rgba(217, 119, 6, 0.04)"
                  }}
                >
                  <h4 style={{ margin: "0 0 0.35rem 0", color: "#b45309", fontSize: "1.05rem", fontWeight: 700 }}>
                    Engineering Year 2 (E2)
                  </h4>
                  <p style={{ fontSize: "0.88rem", color: "#475569", margin: 0, lineHeight: 1.5 }}>
                    Core departmental theory, algorithm analysis, circuit design &amp; laboratory practicums.
                  </p>
                </div>

                <div
                  style={{
                    background: "#ffffff",
                    padding: "1.35rem 1.5rem",
                    borderRadius: "8px",
                    borderTop: "1px solid #f2cfd5",
                    borderRight: "1px solid #f2cfd5",
                    borderBottom: "1px solid #f2cfd5",
                    borderLeft: "5px solid var(--primary-maroon)",
                    boxShadow: "0 2px 6px rgba(122, 0, 25, 0.04)"
                  }}
                >
                  <h4 style={{ margin: "0 0 0.35rem 0", color: "var(--primary-maroon)", fontSize: "1.05rem", fontWeight: 700 }}>
                    Engineering Year 3 (E3)
                  </h4>
                  <p style={{ fontSize: "0.88rem", color: "#475569", margin: 0, lineHeight: 1.5 }}>
                    Professional electives, summer internships, mini-project, and specialized domain labs.
                  </p>
                </div>

                <div
                  style={{
                    background: "#ffffff",
                    padding: "1.35rem 1.5rem",
                    borderRadius: "8px",
                    borderTop: "1px solid #fef08a",
                    borderRight: "1px solid #fef08a",
                    borderBottom: "1px solid #fef08a",
                    borderLeft: "5px solid #d97706",
                    boxShadow: "0 2px 6px rgba(217, 119, 6, 0.04)"
                  }}
                >
                  <h4 style={{ margin: "0 0 0.35rem 0", color: "#b45309", fontSize: "1.05rem", fontWeight: 700 }}>
                    Engineering Year 4 (E4)
                  </h4>
                  <p style={{ fontSize: "0.88rem", color: "#475569", margin: 0, lineHeight: 1.5 }}>
                    Capstone major project, open interdisciplinary electives &amp; industry placement semesters.
                  </p>
                </div>
              </div>

              <div style={{ background: "#fdf2f4", border: "1px solid #f9d5dc", padding: "1.25rem", borderRadius: "8px", marginBottom: "1.5rem" }}>
                <h4 style={{ color: "var(--primary-maroon)", margin: "0 0 0.5rem 0", fontSize: "1.05rem" }}>Official Syllabus Documents</h4>
                <p style={{ fontSize: "0.88rem", color: "#64748b", marginBottom: "1rem" }}>
                  Download the complete semester-wise scheme of instruction, course outcomes (COs), and syllabus guidelines.
                </p>
                <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap" }}>
                  <button
                    type="button"
                    onClick={() => openDocModal(`${dept.name} Complete Curriculum Structure`, `${dept.code}_Curriculum_2026.pdf`)}
                    className="btn btn-primary"
                    style={{ fontSize: "0.85rem", padding: "0.5rem 1rem" }}
                  >
                    Download Curriculum Structure (PDF)
                  </button>
                  <button
                    type="button"
                    onClick={() => openDocModal(`${dept.name} Detailed Syllabus Handbook`, `${dept.code}_Syllabus_Handbook.pdf`)}
                    className="btn btn-secondary"
                    style={{ fontSize: "0.85rem", padding: "0.5rem 1rem" }}
                  >
                    Download Syllabus Handbook (PDF)
                  </button>
                </div>
              </div>
            </div>
            </section>
          )}

          {/* Section 4: Board of Studies (BoS) */}
          {activeSection === "bos" && (
            <section style={{ marginBottom: "2rem" }}>
            <div>
              <h3 style={{ color: "var(--primary-dark)", fontSize: "1.35rem", marginBottom: "0.5rem", fontWeight: 800 }}>
                Board of Studies (BoS)
              </h3>
              <p style={{ fontSize: "0.92rem", color: "#64748b", marginBottom: "1.5rem" }}>
                The statutory academic authority responsible for formulating courses of study, updating academic regulations, and reviewing question papers.
              </p>

              <div style={{ background: "#ffffff", border: "1px solid #e2e8f0", borderRadius: "8px", overflow: "hidden", marginBottom: "2rem" }}>
                <div style={{ background: "var(--primary-maroon)", color: "#ffffff", padding: "0.85rem 1.25rem", fontWeight: 700, fontSize: "0.95rem" }}>
                  Department Board of Studies Committee
                </div>
                <div style={{ padding: "1.25rem" }}>
                  <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "0.88rem" }}>
                    <tbody>
                      <tr style={{ borderBottom: "1px solid #f1f5f9" }}>
                        <td style={{ padding: "0.75rem 0.5rem", fontWeight: 700, width: "35%", color: "#334155" }}>Chairman</td>
                        <td style={{ padding: "0.75rem 0.5rem", color: "#0f172a" }}>{dept.hod} (Head of Department)</td>
                      </tr>
                      <tr style={{ borderBottom: "1px solid #f1f5f9" }}>
                        <td style={{ padding: "0.75rem 0.5rem", fontWeight: 700, color: "#334155" }}>External Academic Expert 1</td>
                        <td style={{ padding: "0.75rem 0.5rem", color: "#0f172a" }}>Prof. K. V. L. Subramaniam, Senior Professor, Indian Institute of Technology (IIT) Hyderabad</td>
                      </tr>
                      <tr style={{ borderBottom: "1px solid #f1f5f9" }}>
                        <td style={{ padding: "0.75rem 0.5rem", fontWeight: 700, color: "#334155" }}>External Academic Expert 2</td>
                        <td style={{ padding: "0.75rem 0.5rem", color: "#0f172a" }}>Prof. M. B. Srinivas, Professor of Engineering, BITS Pilani (Hyderabad Campus)</td>
                      </tr>
                      <tr style={{ borderBottom: "1px solid #f1f5f9" }}>
                        <td style={{ padding: "0.75rem 0.5rem", fontWeight: 700, color: "#334155" }}>Industry Representative</td>
                        <td style={{ padding: "0.75rem 0.5rem", color: "#0f172a" }}>Dr. V. Ramachandra, Director of R&D & Technology Fellow, Core Engineering Partner</td>
                      </tr>
                      <tr style={{ borderBottom: "1px solid #f1f5f9" }}>
                        <td style={{ padding: "0.75rem 0.5rem", fontWeight: 700, color: "#334155" }}>Internal Faculty Members</td>
                        <td style={{ padding: "0.75rem 0.5rem", color: "#0f172a" }}>All Senior Professors & Associate Professors of {dept.code} Department, RGUKT RK Valley</td>
                      </tr>
                      <tr>
                        <td style={{ padding: "0.75rem 0.5rem", fontWeight: 700, color: "#334155" }}>Alumni Representative</td>
                        <td style={{ padding: "0.75rem 0.5rem", color: "#0f172a" }}>Er. S. Teja Reddy (Alumnus, Senior Staff Engineer, Global R&D)</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

              <div style={{ background: "#f8fafc", padding: "1.25rem", borderRadius: "8px", border: "1px solid #e2e8f0" }}>
                <h4 style={{ margin: "0 0 0.5rem 0", color: "#0f172a", fontSize: "0.95rem" }}>Key Mandates & Meeting Resolutions</h4>
                <ul style={{ paddingLeft: "1.25rem", margin: 0, fontSize: "0.85rem", color: "#475569", display: "flex", flexDirection: "column", gap: "0.4rem" }}>
                  <li>Continuous alignment of the course curriculum with emerging industry domains and practical case studies.</li>
                  <li>Inclusion of 30% hands-on laboratory assessment components in all core engineering modules.</li>
                  <li>Promotion of interdisciplinary research electives with Basic Sciences and Humanities.</li>
                </ul>
              </div>
            </div>
            </section>
          )}

          {/* Section 5: Lab Facilities */}
          {activeSection === "labs" && (
            <section style={{ marginBottom: "2rem" }}>
            <div>
              <h3 style={{ color: "var(--primary-dark)", fontSize: "1.35rem", marginBottom: "0.5rem", fontWeight: 800 }}>
                Laboratories & Experimental Studios
              </h3>
              <p style={{ fontSize: "0.92rem", color: "#64748b", marginBottom: "1.5rem" }}>
                Equipped with modern test benches, cutting-edge software licenses, high-speed workstations, and specialized hardware test rigs.
              </p>

              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "1.25rem" }}>
                {dept.labs.map((lab, index) => (
                  <div
                    key={index}
                    style={{
                      background: "#ffffff",
                      border: "1px solid #e2e8f0",
                      borderRadius: "8px",
                      padding: "1.25rem",
                      borderTop: "3px solid var(--primary-maroon)"
                    }}
                  >
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "0.5rem" }}>
                      <span style={{ fontSize: "0.75rem", fontWeight: 800, color: "var(--primary-maroon)", background: "#fdf2f4", padding: "0.2rem 0.5rem", borderRadius: "4px" }}>
                        LAB 0{index + 1}
                      </span>
                      <span style={{ fontSize: "0.75rem", color: "#10b981", fontWeight: 600 }}>● Fully Operational</span>
                    </div>
                    <h4 style={{ margin: "0 0 0.5rem 0", fontSize: "1.05rem", color: "#0f172a" }}>
                      {lab}
                    </h4>
                    <p style={{ fontSize: "0.82rem", color: "#64748b", lineHeight: 1.5, margin: 0 }}>
                      State-of-the-art facility supporting B.Tech practicums, faculty research initiatives, and capstone prototyping projects.
                    </p>
                  </div>
                ))}
              </div>

              <div style={{ marginTop: "2rem", background: "#f8fafc", padding: "1.25rem", borderRadius: "8px", border: "1px solid #e2e8f0" }}>
                <h4 style={{ margin: "0 0 0.5rem 0", color: "#0f172a", fontSize: "0.95rem" }}>General Laboratory Norms & Timings</h4>
                <p style={{ fontSize: "0.85rem", color: "#475569", margin: 0 }}>
                  <strong>Working Hours:</strong> Monday – Saturday, 8:30 AM – 7:30 PM (extended access during semester project weeks). Safety apparel, ID badges, and adherence to standard SOPs are strictly enforced.
                </p>
              </div>
            </div>
            </section>
          )}

          {/* Section 6: Contact */}
          {activeSection === "contact" && (
            <section style={{ marginBottom: "2rem" }}>
            <div>
              <h3 style={{ color: "var(--primary-dark)", fontSize: "1.35rem", marginBottom: "0.5rem", fontWeight: 800 }}>
                Department Office & Contact Information
              </h3>
              <p style={{ fontSize: "0.92rem", color: "#64748b", marginBottom: "1.5rem" }}>
                Reach out to the department secretariat for admissions, academic inquiries, research collaborations, or student verifications.
              </p>

              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "1.5rem" }}>
                <div style={{ background: "#f8fafc", padding: "1.5rem", borderRadius: "8px", border: "1px solid #e2e8f0" }}>
                  <h4 style={{ margin: "0 0 1rem 0", color: "var(--primary-maroon)", fontSize: "1.05rem" }}>Office Location</h4>
                  <p style={{ fontSize: "0.88rem", color: "#334155", lineHeight: 1.6, margin: 0 }}>
                    <strong>Department of {dept.name}</strong><br />
                    Academic Block - I (First Floor)<br />
                    Rajiv Gandhi University of Knowledge Technologies (RGUKT - RK Valley)<br />
                    Idupulapaya (Vill), Vempalli (Mdl), YSR Kadapa District<br />
                    Andhra Pradesh - 516330, India.
                  </p>
                </div>

                <div style={{ background: "#f8fafc", padding: "1.5rem", borderRadius: "8px", border: "1px solid #e2e8f0" }}>
                  <h4 style={{ margin: "0 0 1rem 0", color: "var(--primary-maroon)", fontSize: "1.05rem" }}>Head of Department Desk</h4>
                  <div style={{ fontSize: "0.88rem", color: "#334155", display: "flex", flexDirection: "column", gap: "0.5rem" }}>
                    <div><strong>HOD:</strong> {dept.hod}</div>
                    <div><strong>Official Email:</strong> <a href={`mailto:${dept.hodEmail}`} style={{ color: "var(--primary-maroon)" }}>{dept.hodEmail}</a></div>
                    <div><strong>Campus Phone:</strong> +91 8560 287834 (Ext. {dept.code})</div>
                    <div><strong>Working Hours:</strong> Mon – Sat: 9:00 AM – 5:30 PM</div>
                  </div>
                </div>
              </div>
            </div>
            </section>
          )}
        </article>
      </div>

    </div>
  );
}
