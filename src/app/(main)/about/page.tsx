"use client";

import React, { useRef } from "react";
import Link from "next/link";
import Image from "next/image";

export default function AboutPage() {
  const contentRef = useRef<HTMLElement>(null);

  const handleSectionClick = (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
    const container = contentRef.current;
    const target = document.getElementById(targetId);
    if (!target) return;

    if (container && window.innerWidth > 768) {
      e.preventDefault();
      const top = target.getBoundingClientRect().top - container.getBoundingClientRect().top + container.scrollTop - 16;
      container.scrollTo({ top, behavior: "smooth" });
    }
  };

  const sectionStyle = {
    background: "#ffffff",
    border: "1px solid #e2e8f0",
    borderRadius: "8px",
    padding: "2rem",
    boxShadow: "0 2px 8px rgba(0,0,0,0.03)",
    marginBottom: "2rem",
    scrollMarginTop: "96px"
  };

  const headingStyle = {
    color: "var(--primary-maroon)",
    marginBottom: "1rem",
    fontSize: "1.4rem",
    fontWeight: 700,
    borderBottom: "2px solid #f1f5f9",
    paddingBottom: "0.5rem"
  };

  const textStyle = {
    color: "#334155",
    fontSize: "1.05rem",
    lineHeight: 1.8,
    marginBottom: "1.5rem"
  };

  const listStyle = {
    ...textStyle,
    paddingLeft: "1.5rem",
    marginBottom: "1.5rem"
  };

  return (
    <div className="page-view-container">
      <style>{`
        .about-split-layout {
          display: flex;
          gap: 2.5rem;
          align-items: flex-start;
        }
        .about-sticky-sidebar {
          flex: 0 0 280px;
          position: sticky;
          top: 90px;
          align-self: flex-start;
          height: fit-content;
          background: #ffffff;
          border: 1px solid #e2e8f0;
          border-radius: 12px;
          padding: 1.5rem;
          box-shadow: 0 4px 15px rgba(0, 0, 0, 0.02);
          z-index: 10;
        }
        .about-scroll-content {
          flex: 1 1 0;
          min-width: 0;
          width: 100%;
          height: calc(100vh - 120px);
          overflow-y: auto;
          overscroll-behavior: contain;
        }
        @media (max-width: 768px) {
          .about-split-layout {
            flex-direction: column;
            gap: 1.5rem;
          }
          .about-sticky-sidebar {
            position: static;
            flex: none;
            width: 100%;
          }
          .about-scroll-content {
            height: auto;
            overflow-y: visible;
          }
        }
      `}</style>
      <div style={{ padding: "0 2rem", width: "100%", maxWidth: "1600px", margin: "0 auto" }}>
        <div className="about-split-layout">
          {/* Static Index Sidebar */}
          <aside className="about-sticky-sidebar">
            <h4 style={{ fontSize: "1.1rem", fontWeight: 700, color: "var(--primary-dark)", marginBottom: "1rem", borderBottom: "2px solid #f1f5f9", paddingBottom: "0.75rem" }}>On this page</h4>
            <ul className="about-sidebar-nav">
              <li><a href="#founding" onClick={(e) => handleSectionClick(e, "founding")} className="about-sidebar-link">Founding of RGUKT</a></li>
              <li><a href="#why-rgukt" onClick={(e) => handleSectionClick(e, "why-rgukt")} className="about-sidebar-link">Why RGUKT?</a></li>
              <li><a href="#educational-objectives" onClick={(e) => handleSectionClick(e, "educational-objectives")} className="about-sidebar-link">Educational Objectives</a></li>
              <li><a href="#university-objectives" onClick={(e) => handleSectionClick(e, "university-objectives")} className="about-sidebar-link">Objectives of the University</a></li>
              <li><a href="#management" onClick={(e) => handleSectionClick(e, "management")} className="about-sidebar-link">Management</a></li>
            </ul>
          </aside>

          {/* Independently Scrollable Main Content */}
          <article ref={contentRef} className="page-main-body about-scroll-content">
            <h2 style={{ color: "var(--primary-dark)", marginBottom: "1.5rem", fontSize: "1.8rem", fontWeight: 800 }}>About RGUKT</h2>

            <div style={sectionStyle} id="founding">
              <h3 style={headingStyle}>Founding of RGUKT</h3>
              <p style={textStyle}>
                The idea to create RGUKT germinated in April 2007 to start a University modeled on IIIT to exclusively concentrate on rural youth in imparting technology oriented higher education for bettering their employment potential.
              </p>
              <p style={textStyle}>
                In March of 2008, the AP Government created RGUKT with three campuses through an Act of the Legislature as a full-fledged university which would initially admit approximately the top 1% of the rural students into the three residential campuses located at RK Valley, Basara and Nuzvid.
              </p>
              <p style={textStyle}>
                The first batch of about 6,500 tenth class graduates was admitted into the six year integrated B.Tech program in August of 2008. The initial selection was based on the &apos;Mandal Best&apos; model wherein students securing the top marks in SSC examination in every mandal were selected.
              </p>
              <p style={textStyle}>
                Prof. Raj Reddy as the founding Chancellor of the University for a decade guided the educational philosophy of the University and also moulded the academic journey to maintain not only its uniqueness but create significant impact on the quality of outcome and the student employment profile that later transformed their lives.
              </p>
            </div>

            <div style={sectionStyle} id="why-rgukt">
              <h3 style={headingStyle}>Why RGUKT?</h3>
              <p style={textStyle}>
                A person born into a low income, rural family in India struggles to aspire to study at an IIT or aim to be selected into the IAS. This is true in many cases. The reason for this is because they start with many inherent disadvantages such as:
              </p>
              <ul style={listStyle}>
                <li>The educational level of the parents</li>
                <li>The quality of teachers and the schools they go to</li>
                <li>The ability to pay for coaching classes, and;</li>
                <li>The time and effort devoted to study the material;</li>
              </ul>
              <p style={textStyle}>
                It has been observed that, on an average, the marks obtained by the students in rural India are about 10-20% lower than the marks of students studying in private schools of urban India. As a result, most of the seats for higher education get filled by students from these private schools when the basis of selection is the marks obtained. Even if a rural student is capable, the educational system doesn&apos;t allow him to go ahead. The goal of RGUKT is to help remedy this unfortunate situation.
              </p>
              <p style={textStyle}>
                The other issue RGUKT is attempting to tackle is the issue of &quot;Early Specialization&quot;. In most cases, once a student goes into a Junior College for a pre-university program, he gets routed through coaching factories that drills him to get the top rank in entrance tests which will enable him to secure a seat in a good college or university. This kind of intensive coaching makes students uni-dimensional with very little understanding of anything other than what they have been coached in.
              </p>
              <p style={textStyle}>
                Once students get into professionals colleges, they don&apos;t get any exposure to Humanities and Social Sciences for the rest of their lives. RGUKT attempts to deal with this issue by giving students direct admission into a 6-year integrated program after class X. Here, they are not subjected to two years of torture preparing for entrance tests. Since these students are already gifted and belong to the top 1%, it is expected that they will do well naturally and don&apos;t need other entrance tests.
              </p>
              <p style={textStyle}>
                Education at RGUKT is based on the intensive use of Information Technology. Every student has access to a laptop and education uses the latest advances in Learning Sciences such as Learning by Example, Learning by Doing and Problem-based Learning. Online lectures are provided and lectures are followed by problem solving sessions that reinforce what has been covered in each lecture.
              </p>
            </div>

            <Image
              src="/images/campus-image.png"
              alt="RGUKT Campus"
              width={1200}
              height={500}
              style={{ width: "100%", height: "350px", borderRadius: "12px", marginBottom: "2rem", boxShadow: "0 8px 24px rgba(0,0,0,0.08)", objectFit: "cover", objectPosition: "center" }}
            />

            <div style={sectionStyle} id="educational-objectives">
              <h3 style={headingStyle}>RGUKT Educational Objectives</h3>
              <p style={textStyle}>
                The primary objective of establishing RGUKT was to provide high quality educational opportunities for the aimed rural youth of Andhra Pradesh. The initial goal was that at least the top 1 % of the rural graduates would be given the opportunity to study at RGUKT.
              </p>
              <p style={textStyle}>
                The top 1% of rural graduates is around 6,000 to 7,000 per year. Thus, the three campuses would need residential accommodation for about 36,000 students for the six year integrated program.
              </p>
              <p style={textStyle}>
                At present, most universities in India and in Andhra Pradesh follow the affiliated college structure model where the main role of the university is to set the curriculum and conduct examinations to ensure that the students have indeed learned the material prescribed in the curriculum. Most colleges have an entering class of 100-300. Having an entry class of 6,000 students leads to issues of scale. This is unique to RGUKT and is being attempted for the first time in India. In the US, several of the larger universities do have enrolments of 20,000 to 30,000. However not all of them tend to be residential universities. Thus RGUKT, as a green field university, represents a unique experiment in the educational arena.
              </p>
              <p style={textStyle}>
                The assumption is that ICT (Information and Communication Technologies), will permit the scaling of the learning environments by one to two orders of magnitude is currently possible.
              </p>
              <p style={textStyle}>
                Another key educational objective of RGUKT is to use advances in learning sciences and explore the use of modern cognitive science tools in education and learning.
              </p>
              <p style={textStyle}>
                Phrases such as &quot;Learning by Example&quot;, &quot;Learning by Doing&quot;, &quot;Problem-Based Learning&quot;, &quot;Self-Paced Learning&quot;, etc become facilitated when every student can be assured to have a personal computer that does not have to be shared with anyone else.
              </p>
            </div>

            <div style={sectionStyle} id="university-objectives">
              <h3 style={headingStyle}>Objectives of the University</h3>
              <ul style={listStyle}>
                <li>To impart to each student broad skills of Learning to Learn, Learning to Think and Learning to Live</li>
                <li>To reinforce core values of integrity, respect for all, and care for environment</li>
                <li>To disseminate and advance knowledge in the emerging fields such as Information Technology, Nanotechnology, etc</li>
                <li>To make special provisions for integrated courses including Humanities, Social Sciences and other interdisciplinary areas to impart broad-based education including soft skills.</li>
                <li>To function as a resource center for knowledge management and entrepreneurship development in the emerging technologies.</li>
                <li>To establish close linkage with industry to make teaching and research at the institutes relevant to the needs of the economy, at national and global levels.</li>
              </ul>
            </div>

            <div style={sectionStyle} id="management">
              <h3 style={headingStyle}>Management of the University</h3>
              <ul style={listStyle}>
                <li>
                  <a
                    href="https://rguktn.ac.in/administration/director/"
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ color: "var(--primary-maroon)", textDecoration: "underline", fontWeight: 600 }}
                  >
                    Prof. S.S.S.V. Gopala Raju
                  </a>
                  , Director (Incharge), RGUKT Nuzvid
                </li>
                <li>
                  <Link
                    href="/administration/director"
                    style={{ color: "var(--primary-maroon)", textDecoration: "underline", fontWeight: 600 }}
                  >
                    Prof. G. Vijaya Prakash
                  </Link>
                  , Director, RGUKT RK Valley
                </li>
                <li>
                  <a
                    href="https://rguktong.ac.in/instituteinfo.php?data=director"
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ color: "var(--primary-maroon)", textDecoration: "underline", fontWeight: 600 }}
                  >
                    Prof. Amarendra Kumar Sandra
                  </a>
                  , Director (Incharge), RGUKT Ongole
                </li>
                <li>
                  <a
                    href="https://rguktsklm.ac.in/the-institute/administration/director"
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ color: "var(--primary-maroon)", textDecoration: "underline", fontWeight: 600 }}
                  >
                    Prof. Giridhar Madras
                  </a>
                  , Director, RGUKT Srikakulam
                </li>
                <li>
                  <Link
                    href="/administration/chancellor"
                    style={{ color: "var(--primary-maroon)", textDecoration: "underline", fontWeight: 600 }}
                  >
                    Prof. Maddali Lakshmi Narayana Rao
                  </Link>
                  , Chancellor (FAC) &amp; Vice-Chancellor, RGUKT-AP
                </li>
              </ul>
            </div>

          </article>
        </div>
      </div>
    </div>
  );
}
