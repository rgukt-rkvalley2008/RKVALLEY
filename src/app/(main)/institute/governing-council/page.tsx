"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import ExecutiveLeadershipSlider from "@/components/Leadership/ExecutiveLeadershipSlider";

const councilMembers = [
  {
    name: "Prof. K. Madhu Murthy",
    designation: "Chancellor (FAC),\nRGUKT, AP",
    email: "chancellor@rgukt.in",
    role: "Chairman/Member-Convener",
    image: "/images/governing-council/KMadhuMurthy_Pr.jpeg",
    link: "/leadership/chancellor"
  },
  {
    name: "Prof. Maddali Lakshmi Narayana Rao (M.L.N. Rao)",
    designation: "Vice-Chancellor,\nRGUKT, AP",
    email: "vc@rgukt.in",
    role: "Member",
    image: "/images/governing-council/mlnrao.jpg"
  },
  {
    name: "Sri. Katamneni Bhaskar, IAS",
    designation: "Secretary to Government\nIT & C Department, Govt. of AP.",
    email: "",
    role: "Member",
    image: "/images/governing-council/katambhaskar.jpg"
  },
  {
    name: "Sri Kona Sasidhar IAS",
    designation: "Secretary to Government\nHigher Education Department, Govt. of AP.",
    email: "",
    role: "Member",
    image: "/images/governing-council/konasasidhar.png"
  },
  {
    name: "Sri V. Vinay Chand IAS",
    designation: "Secretary to Government\nFinance Department, Govt. of AP.",
    email: "",
    role: "Member",
    image: "/images/governing-council/FMIAS.jpg"
  },
  {
    name: "Prof. K. Madhu Murthy",
    designation: "Chairman, APSCHE\n\nMangalagiri",
    email: "",
    role: "Member",
    image: "/images/governing-council/KMadhuMurthy_Pr (1).jpeg",
    link: "/leadership/chancellor"
  },
  {
    name: "Prof. Sandeep Kumar Shukla",
    designation: "Director, IIIT-Hyderabad",
    email: "",
    role: "Member",
    image: "/images/governing-council/Sandeep-Kumar-Shukla.jpg",
    link: "https://www.iiit.ac.in/faculty/sandeep-kumar-shukla/"
  },
  {
    name: "Prof. G. Vijaya Prakash",
    designation: "FNASc, FRSC (UK), FInstP (UK)\nDirector, RGUKT RKValley (Idupulapaya) Campus\nOn lien: Institute Chair Professor and HAG Professor of Physics, IIT Delhi, New Delhi",
    email: "director@rguktrkv.ac.in",
    role: "Member",
    image: "/images/governing-council/GVijayprakash.jpg",
    objectPosition: "center 15%",
    link: "/leadership/director"
  },
  {
    name: "Prof. SSSV Gopala Raju",
    designation: "In-Charge Director,\nRGUKT Nuzvid Campus",
    email: "director@rguktn.ac.in",
    role: "Member",
    image: "/images/governing-council/GR.jpg"
  },
  {
    name: "Prof. Amarendra Kumar Sandra",
    designation: "Director,\nRGUKT Ongole Campus",
    email: "director.ongole@rgukt.in",
    role: "Member",
    image: "/images/governing-council/1161503.jpg",
    link: "https://rguktong.ac.in/instituteinfo.php?data=director"
  },
  {
    name: "Prof. Giridhar Madras",
    designation: "Director,\nRGUKT Srikakulam Campus",
    email: "director.sklm@rgukt.in",
    role: "Member",
    image: "/images/governing-council/Giridhar_Madras.jpg",
    link: "https://rguktsklm.ac.in/the-institute/administration/director/"
  },
  {
    name: "Prof. N.Balakrishnan",
    designation: "Former Associate Director,\nIndian Institute of Science, Bangalore",
    email: "",
    role: "Member",
    image: "/images/governing-council/profnbalakrishnan.jpg"
  },
  {
    name: "Dr. Sudha Murthy",
    designation: "Chairperson,\nInfosys Foundation, Bangalore.",
    email: "",
    role: "Member",
    image: "/images/governing-council/drsudhamurthy.jpg"
  },
  {
    name: "Shri. K.Nityananda Reddy",
    designation: "Vice-Chairman, Aurobindo Pharma",
    email: "",
    role: "Member",
    image: "/images/governing-council/nityananda-reddy.jpg"
  },
  {
    name: "Prof K.N. Satyanarayana",
    designation: "Director, IIT-Tirupati",
    email: "",
    role: "Special Invitee",
    image: "/images/governing-council/iittptydirector.jpg"
  },
  {
    name: "Prof. Amarendra Kumar Sandra",
    designation: "Registrar,\nRGUKT",
    email: "registrar@rgukt.in",
    role: "Special Invitee",
    image: "/images/governing-council/1161503 (1).jpg",
    link: "https://rguktong.ac.in/instituteinfo.php?data=director"
  }
];

export default function GoverningCouncilPage() {
  return (
    <div className="container" style={{ padding: "4rem 1rem", width: "100%", margin: "0 auto", minHeight: "80vh" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "2rem", flexWrap: "wrap", gap: "1rem" }}>
        <h1 style={{ color: "var(--primary-dark)", fontSize: "2.2rem", fontWeight: 800, margin: 0 }}>
          Governing Council
        </h1>
      </div>
      
      <div style={{ background: "#ffffff", padding: "3rem", borderRadius: "12px", boxShadow: "0 4px 15px rgba(0,0,0,0.05)", lineHeight: 1.75, color: "#334155", fontSize: "1.05rem" }}>
        <div style={{ marginBottom: "2.5rem" }}>
          <h2 style={{ color: "var(--primary-maroon)", fontSize: "1.45rem", marginBottom: "1rem", fontWeight: 700 }}>
            About Governing Council
          </h2>
          <p style={{ fontSize: "1.05rem", color: "#334155", lineHeight: 1.75, marginBottom: "0" }}>
            The Government of Andhra Pradesh established Rajiv Gandhi University of Knowledge Technologies (RGUKT) in 2008 to cater to the educational needs of the meritorious rural youth of Andhra Pradesh. Four Institutions (IIITs) are established under RGUKT, one each at Nuzivid (Eluru dt), RK Valley (Kadapa dt), Ongole and Srikakulam. These autonomous Institutions will specialize in teaching and research in Information Technology and other emerging engineering and other disciplines under the control of a common University Governing Council and following a common syllabus.
          </p>
        </div>

        <div style={{ marginBottom: "2.5rem" }}>
          <h2 style={{ color: "var(--primary-maroon)", fontSize: "1.45rem", marginBottom: "1.25rem", fontWeight: 700, display: "flex", alignItems: "center", gap: "0.75rem" }}>
            <span style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", width: "36px", height: "36px", borderRadius: "10px", background: "#f8ecee", color: "var(--primary-maroon)" }}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" /></svg>
            </span>
            Executive Leadership
          </h2>
          <ExecutiveLeadershipSlider />
        </div>

        <div style={{ marginBottom: "2.5rem" }}>
          <h2 style={{ color: "var(--primary-maroon)", fontSize: "1.45rem", marginBottom: "1.25rem", fontWeight: 700, display: "flex", alignItems: "center", gap: "0.75rem" }}>
            <span style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", width: "36px", height: "36px", borderRadius: "10px", background: "#f8ecee", color: "var(--primary-maroon)" }}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 21h18" /><path d="M5 21V7l7-4 7 4v14" /><path d="M9 21v-4h6v4" /><path d="M9 10h.01" /><path d="M15 10h.01" /><path d="M9 14h.01" /><path d="M15 14h.01" /></svg>
            </span>
            Ex-Officio Government Members
          </h2>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "1.5rem", alignItems: "stretch" }}>
            {[
              { name: "Shri Kona Sasidhar, I.A.S.", image: "/images/governing-council/konasasidhar.png" },
              { name: "Shri V. Vinay Chand, I.A.S.", image: "/images/governing-council/FMIAS.jpg" },
              { name: "Shri Bhaskar Katamneni, I.A.S.", image: "/images/governing-council/katambhaskar.jpg" },
            ].map((member) => (
              <div
                key={member.name}
                style={{
                  display: "inline-flex",
                  flexDirection: "column",
                  width: "260px",
                  background: "#ffffff",
                  borderRadius: "16px",
                  overflow: "hidden",
                  border: "1px solid #e2e8f0",
                  boxShadow: "0 10px 30px -8px rgba(15, 23, 42, 0.12)",
                }}
              >
                <div style={{ width: "100%", aspectRatio: "4 / 4.6", background: "#f1f5f9", overflow: "hidden" }}>
                  <img
                    src={member.image}
                    alt={member.name}
                    style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "objectPosition" in member ? (member as { objectPosition: string }).objectPosition : "top center" }}
                  />
                </div>
                <div style={{ padding: "1rem 1.1rem 1.15rem", textAlign: "center", borderTop: "3px solid var(--primary-maroon)", background: "#ffffff", flex: 1, display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <p style={{ margin: 0, fontWeight: 700, color: "#0f172a", fontSize: "0.98rem", lineHeight: 1.4 }}>
                    {member.name}
                  </p>
                </div>
              </div>
            ))}
            <ExecutiveLeadershipSlider />
          </div>
        </div>

        <div style={{ marginBottom: "2.5rem" }}>
          <h2 style={{ color: "var(--primary-maroon)", fontSize: "1.45rem", marginBottom: "1.25rem", fontWeight: 700, display: "flex", alignItems: "center", gap: "0.75rem" }}>
            <span style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", width: "36px", height: "36px", borderRadius: "10px", background: "#f8ecee", color: "var(--primary-maroon)" }}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 10v6M2 10l10-5 10 5-10 5z" /><path d="M6 12v5c3 3 9 3 12 0v-5" /></svg>
            </span>
            Nominated Academicians &amp; Industry Representatives
          </h2>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "1.5rem", alignItems: "stretch" }}>
            {[
              { name: "Prof. Sandeep Kumar Shukla", image: "/images/governing-council/Sandeep-Kumar-Shukla.jpg" },
              { name: "Prof. N. Balakrishnan", image: "/images/governing-council/profnbalakrishnan.jpg" },
              { name: "Dr. Sudha Murthy", image: "/images/governing-council/drsudhamurthy.jpg" },
              { name: "Sri K. Nityananda Reddy", image: "/images/governing-council/nityananda-reddy.jpg" },
            ].map((member) => (
              <div
                key={member.name}
                style={{
                  display: "inline-flex",
                  flexDirection: "column",
                  width: "260px",
                  background: "#ffffff",
                  borderRadius: "16px",
                  overflow: "hidden",
                  border: "1px solid #e2e8f0",
                  boxShadow: "0 10px 30px -8px rgba(15, 23, 42, 0.12)",
                }}
              >
                <div style={{ width: "100%", aspectRatio: "4 / 4.6", background: "#f1f5f9", overflow: "hidden" }}>
                  <img
                    src={member.image}
                    alt={member.name}
                    style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "objectPosition" in member ? (member as { objectPosition: string }).objectPosition : "top center" }}
                  />
                </div>
                <div style={{ padding: "1rem 1.1rem 1.15rem", textAlign: "center", borderTop: "3px solid var(--primary-maroon)", background: "#ffffff", flex: 1, display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <p style={{ margin: 0, fontWeight: 700, color: "#0f172a", fontSize: "0.98rem", lineHeight: 1.4 }}>
                    {member.name}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div style={{ marginBottom: "2.5rem" }}>
          <h2 style={{ color: "var(--primary-maroon)", fontSize: "1.45rem", marginBottom: "1.25rem", fontWeight: 700, display: "flex", alignItems: "center", gap: "0.75rem" }}>
            <span style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", width: "36px", height: "36px", borderRadius: "10px", background: "#f8ecee", color: "var(--primary-maroon)" }}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" /><polyline points="9 22 9 12 15 12 15 22" /></svg>
            </span>
            Campus Directors
          </h2>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "1.5rem", alignItems: "stretch" }}>
            {[
              { name: "Prof. S.S.S.V. Gopala Raju", image: "/images/governing-council/GR.jpg" },
              { name: "Prof. G. Vijaya Prakash", image: "/images/governing-council/GVijayprakash.jpg" },
              { name: "Prof. Amarendra Kumar Sandra", image: "/images/governing-council/1161503.jpg" },
              { name: "Prof. Giridhar Madras", image: "/images/governing-council/Giridhar_Madras.jpg" },
            ].map((member) => (
              <div
                key={member.name}
                style={{
                  display: "inline-flex",
                  flexDirection: "column",
                  width: "260px",
                  background: "#ffffff",
                  borderRadius: "16px",
                  overflow: "hidden",
                  border: "1px solid #e2e8f0",
                  boxShadow: "0 10px 30px -8px rgba(15, 23, 42, 0.12)",
                }}
              >
                <div style={{ width: "100%", aspectRatio: "4 / 4.6", background: "#f1f5f9", overflow: "hidden" }}>
                  <img
                    src={member.image}
                    alt={member.name}
                    style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "objectPosition" in member ? (member as { objectPosition: string }).objectPosition : "top center" }}
                  />
                </div>
                <div style={{ padding: "1rem 1.1rem 1.15rem", textAlign: "center", borderTop: "3px solid var(--primary-maroon)", background: "#ffffff", flex: 1, display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <p style={{ margin: 0, fontWeight: 700, color: "#0f172a", fontSize: "0.98rem", lineHeight: 1.4 }}>
                    {member.name}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div style={{ marginBottom: "2.5rem" }}>
          <h2 style={{ color: "var(--primary-maroon)", fontSize: "1.45rem", marginBottom: "1.25rem", fontWeight: 700, display: "flex", alignItems: "center", gap: "0.75rem" }}>
            <span style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", width: "36px", height: "36px", borderRadius: "10px", background: "#f8ecee", color: "var(--primary-maroon)" }}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /><circle cx="8.5" cy="7" r="4" /><line x1="20" y1="8" x2="20" y2="14" /><line x1="23" y1="11" x2="17" y2="11" /></svg>
            </span>
            Special Invitees
          </h2>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "1.5rem", alignItems: "stretch" }}>
            {[
              { name: "Prof. K. N. Satyanarayana", image: "/images/governing-council/iittptydirector.jpg", objectPosition: "top center" },
              { name: "Prof. Amarendra Kumar Sandra", image: "/images/governing-council/1161503 (1).jpg", objectPosition: "top center" },
              { name: "Dr. D. V. Nagarjana Devi", image: "/images/governing-council/nagarjanadevi.jpg", objectPosition: "center 75%" },
            ].map((member) => (
              <div
                key={member.name}
                style={{
                  display: "inline-flex",
                  flexDirection: "column",
                  width: "260px",
                  background: "#ffffff",
                  borderRadius: "16px",
                  overflow: "hidden",
                  border: "1px solid #e2e8f0",
                  boxShadow: "0 10px 30px -8px rgba(15, 23, 42, 0.12)",
                }}
              >
                <div style={{ width: "100%", aspectRatio: "4 / 4.6", background: "#f1f5f9", overflow: "hidden" }}>
                  <img
                    src={member.image}
                    alt={member.name}
                    style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "objectPosition" in member ? (member as { objectPosition: string }).objectPosition : "top center" }}
                  />
                </div>
                <div style={{ padding: "1rem 1.1rem 1.15rem", textAlign: "center", borderTop: "3px solid var(--primary-maroon)", background: "#ffffff", flex: 1, display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <p style={{ margin: 0, fontWeight: 700, color: "#0f172a", fontSize: "0.98rem", lineHeight: 1.4 }}>
                    {member.name}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div style={{ marginBottom: "2.5rem" }}>
          <h2 style={{ color: "var(--primary-maroon)", fontSize: "1.45rem", marginBottom: "1.25rem", fontWeight: 700, display: "flex", alignItems: "center", gap: "0.75rem" }}>
            <span style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", width: "36px", height: "36px", borderRadius: "10px", background: "#f8ecee", color: "var(--primary-maroon)" }}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><polyline points="14 2 14 8 20 8" /><line x1="16" y1="13" x2="8" y2="13" /><line x1="16" y1="17" x2="8" y2="17" /></svg>
            </span>
            Documents
          </h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "1.25rem" }}>
            {[
              { title: "RGUKT Act 18 of 2008 (Official Legislative Act)", size: "4.4 KB", href: "https://www.rgukt.in/docs/governance/rgukt-act-2008.pdf" },
              { title: "RGUKT Statutory Framework & Governance Statutes", size: "3.6 KB", href: "https://www.rgukt.in/docs/governance/statutory-framework.pdf" },
              { title: "Governing Council — 8th Meeting Minutes (2025)", size: "5.3 KB", href: "https://www.rgukt.in/docs/academics/governing-council-8-2025.pdf" },
            ].map((doc) => (
              <a
                key={doc.title}
                href={doc.href}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  gap: "1.1rem",
                  padding: "1.25rem",
                  background: "#ffffff",
                  borderRadius: "14px",
                  border: "1px solid #e2e8f0",
                  borderTop: "3px solid var(--primary-maroon)",
                  boxShadow: "0 8px 24px -8px rgba(15, 23, 42, 0.08)",
                  textDecoration: "none",
                  transition: "transform 0.2s ease, box-shadow 0.2s ease",
                }}
              >
                <div style={{ display: "flex", alignItems: "flex-start", gap: "0.9rem" }}>
                  <span
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      justifyContent: "center",
                      width: "42px",
                      height: "42px",
                      borderRadius: "10px",
                      background: "#f8ecee",
                      color: "var(--primary-maroon)",
                      fontWeight: 800,
                      fontSize: "0.75rem",
                      letterSpacing: "0.05em",
                      flexShrink: 0,
                    }}
                  >
                    PDF
                  </span>
                  <div style={{ color: "#0f172a", fontWeight: 700, fontSize: "0.98rem", lineHeight: 1.4 }}>
                    {doc.title}
                  </div>
                </div>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", paddingTop: "0.75rem", borderTop: "1px solid #f1f5f9" }}>
                  <span style={{ color: "#64748b", fontSize: "0.82rem", fontWeight: 600 }}>
                    {doc.size}
                  </span>
                  <span style={{ display: "inline-flex", alignItems: "center", gap: "0.4rem", color: "var(--primary-maroon)", fontSize: "0.85rem", fontWeight: 700 }}>
                    Open PDF
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                      <polyline points="15 3 21 3 21 9" />
                      <line x1="10" y1="14" x2="21" y2="3" />
                    </svg>
                  </span>
                </div>
              </a>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
