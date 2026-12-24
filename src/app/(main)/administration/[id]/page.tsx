import React from "react";
import Link from "next/link";
import Breadcrumb from "@/components/Common/Breadcrumb";
import PlaceholderLink from "@/components/Common/PlaceholderLink";
import ImagePopup from "@/components/Common/ImagePopup";
import RkvDirectorSlider from "@/components/Leadership/RkvDirectorSlider";
import { Users, Mail, Phone, MapPin, Building2, ShieldCheck, Home } from "lucide-react";
import { RGUKT_DATA } from "@/data/rguktData";

export function generateStaticParams() {
  return [
    { id: 'director' },
    { id: 'ao' },
    { id: 'fo' },
    { id: 'establishment' },
    { id: 'doa' },
    { id: 'dosw' },
    { id: 'coe' },
    { id: 'cao' },
  ];
}

export default async function AdministrationSectionPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = await params;
  const id = resolvedParams.id;
  const leader = RGUKT_DATA.leadership.find((l) => l.id === id);

  return (
    <div className="page-view-container">
      <Breadcrumb
        title={
          id === 'dosw'
            ? "Students' Welfare"
            : id === 'cao'
              ? "Chief Administrative Officer"
              : "University Administration & Leadership"
        }
        category="Administration"
      />

      <div className="container">
        <div className="page-content-layout" style={{ gridTemplateColumns: "1fr" }}>
          <article className="page-main-body">
            {id === 'dosw' ? (
              <div style={{ marginTop: "0.5rem", marginBottom: "2.5rem", fontFamily: "var(--font-body)" }}>
                {/* Hero Overview Card */}
                <section
                  style={{
                    background: "#ffffff",
                    borderRadius: "16px",
                    border: "1px solid #e2e8f0",
                    borderTop: "4px solid var(--primary-maroon)",
                    boxShadow: "0 10px 30px -8px rgba(15, 23, 42, 0.08)",
                    padding: "2rem 2.25rem",
                    marginBottom: "2rem",
                  }}
                >
                  <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "flex-start", gap: "1.25rem" }}>
                    <div style={{ flex: "1 1 360px", minWidth: 0 }}>
                      <span
                        style={{
                          display: "inline-block",
                          fontSize: "0.75rem",
                          fontWeight: 700,
                          letterSpacing: "0.06em",
                          textTransform: "uppercase",
                          color: "var(--primary-maroon)",
                          background: "#fdf2f4",
                          border: "1px solid #fecdd3",
                          padding: "0.28rem 0.75rem",
                          borderRadius: "9999px",
                          marginBottom: "0.75rem",
                        }}
                      >
                        Administration &bull; RGUKT RK Valley
                      </span>
                      <h2
                        style={{
                          fontFamily: "var(--font-heading)",
                          color: "var(--primary-dark)",
                          fontSize: "clamp(1.65rem, 2.8vw, 2.15rem)",
                          fontWeight: 800,
                          lineHeight: 1.2,
                          letterSpacing: "-0.02em",
                          margin: "0 0 0.65rem 0",
                        }}
                      >
                        Students&apos; Welfare Office
                      </h2>
                      <p style={{ color: "#475569", fontSize: "0.98rem", lineHeight: 1.65, margin: 0, maxWidth: "62ch" }}>
                        Office of the Deans of Students&apos; Welfare, Associate Deans, and Hostel Wardens overseeing student residential life across Girls&apos; and Boys&apos; hostels at IIIT-RK Valley.
                      </p>
                    </div>

                    <div
                      style={{
                        display: "grid",
                        gridTemplateColumns: "repeat(3, minmax(76px, 1fr))",
                        gap: "0.75rem",
                        alignSelf: "center",
                      }}
                    >
                      {[
                        { value: "2", label: "Deans" },
                        { value: "2", label: "Assoc. Deans" },
                        { value: "8", label: "Wardens" },
                      ].map((stat) => (
                        <div
                          key={stat.label}
                          style={{
                            background: "#f8fafc",
                            border: "1px solid #e2e8f0",
                            borderRadius: "12px",
                            padding: "0.75rem 0.9rem",
                            textAlign: "center",
                          }}
                        >
                          <div style={{ fontFamily: "var(--font-heading)", color: "var(--primary-maroon)", fontSize: "1.45rem", fontWeight: 800, lineHeight: 1.1 }}>
                            {stat.value}
                          </div>
                          <div style={{ color: "#64748b", fontSize: "0.74rem", fontWeight: 600, marginTop: "0.2rem", whiteSpace: "nowrap" }}>
                            {stat.label}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div
                    style={{
                      display: "flex",
                      flexWrap: "wrap",
                      gap: "1rem 2rem",
                      marginTop: "1.5rem",
                      paddingTop: "1.25rem",
                      borderTop: "1px solid #e2e8f0",
                      fontSize: "0.9rem",
                      color: "#334155",
                    }}
                  >
                    <a href="mailto:dsw@rguktrkv.ac.in" style={{ display: "inline-flex", alignItems: "center", gap: "0.45rem", color: "var(--primary-maroon)", fontWeight: 600, textDecoration: "none" }}>
                      <Mail size={16} />
                      dsw@rguktrkv.ac.in
                    </a>
                    <a href="tel:08588283687" style={{ display: "inline-flex", alignItems: "center", gap: "0.45rem", color: "#0f172a", fontWeight: 600, textDecoration: "none" }}>
                      <Phone size={16} style={{ color: "var(--primary-maroon)" }} />
                      08588-283687
                    </a>
                    <span style={{ display: "inline-flex", alignItems: "center", gap: "0.45rem", color: "#475569", fontWeight: 500 }}>
                      <Building2 size={16} style={{ color: "var(--primary-maroon)" }} />
                      Academic Block-2, First Floor, Room No : F-12
                    </span>
                  </div>
                </section>

                {/* Deans & Associate Deans Featured Sections */}
                {[
                  {
                    sectionTitle: "Deans of Students' Welfare",
                    icon: <ShieldCheck size={18} />,
                    members: [
                      {
                        roleTitle: "Dean Student Welfare (Girls)",
                        name: "Mrs. Deepika Bala",
                        initials: "DB",
                        qualification: "M.Sc (SVU Tirupathi)",
                        position: "Lecturer",
                        department: "Dept. of Physics",
                        email: "dsw@rguktrkv.ac.in",
                        phone: "08588-283687",
                        office: "Academic Block-2, First Floor, Room No : F-12",
                        image: "/images/dsw/deepika-bala.jpg",
                      },
                      {
                        roleTitle: "Dean Student Welfare (Boys)",
                        name: "Mr. P. Venkata Ramana Reddy",
                        initials: "VR",
                        qualification: "",
                        position: "Physical Director",
                        department: "Dept. of Physical Education",
                        email: "dsw@rguktrkv.ac.in",
                        phone: "08588-283687",
                        office: "Academic Block-2, First Floor, Room No : F-12",
                        image: "/images/dsw/venkata-ramana-reddy.jpg",
                      },
                    ],
                  },
                  {
                    sectionTitle: "Associate Deans of Students' Welfare",
                    icon: <Users size={18} />,
                    members: [
                      {
                        roleTitle: "Associate Dean of Students Welfare",
                        name: "Dr. G. Tirupati Reddy",
                        initials: "TR",
                        qualification: "M.Sc, B.Ed, Ph.D",
                        position: "Mentor",
                        department: "Dept. of Biology",
                        email: "dsw@rguktrkv.ac.in",
                        phone: "08588-283687",
                        office: "Academic Block-2, First Floor, Room No : F-12",
                        image: "/images/dsw/tirupati-reddy.jpg",
                      },
                      {
                        roleTitle: "Associate Dean of Students Welfare",
                        name: "Dr. D. Prabhavathi",
                        initials: "DP",
                        qualification: "M.A., M.Phil., Ph.D (UOH)",
                        position: "Mentor",
                        department: "Dept. of Telugu",
                        email: "dsw@rguktrkv.ac.in",
                        phone: "08588-283687",
                        office: "Academic Block-2, First Floor, Room No : F-12",
                        image: "/images/dsw/prabhavathi.jpg",
                      },
                    ],
                  },
                ].map((group) => (
                  <section
                    key={group.sectionTitle}
                    style={{
                      background: "#ffffff",
                      borderRadius: "16px",
                      border: "1px solid #e2e8f0",
                      boxShadow: "0 10px 30px -8px rgba(15, 23, 42, 0.08)",
                      padding: "2rem 2.25rem",
                      marginBottom: "2rem",
                    }}
                  >
                    <h3
                      style={{
                        fontFamily: "var(--font-heading)",
                        color: "var(--primary-maroon)",
                        fontSize: "1.4rem",
                        fontWeight: 700,
                        margin: "0 0 1.5rem 0",
                        paddingBottom: "0.85rem",
                        borderBottom: "1px solid #e2e8f0",
                        display: "flex",
                        alignItems: "center",
                        gap: "0.75rem",
                      }}
                    >
                      <span
                        style={{
                          display: "inline-flex",
                          alignItems: "center",
                          justifyContent: "center",
                          width: "36px",
                          height: "36px",
                          borderRadius: "10px",
                          background: "#f8ecee",
                          color: "var(--primary-maroon)",
                          flexShrink: 0,
                        }}
                      >
                        {group.icon}
                      </span>
                      {group.sectionTitle}
                    </h3>

                    <div
                      style={{
                        display: "grid",
                        gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 440px), 1fr))",
                        gap: "1.5rem",
                      }}
                    >
                      {group.members.map((member) => (
                        <article
                          key={`${member.roleTitle}-${member.name}`}
                          style={{
                            background: "#f8fafc",
                            borderRadius: "14px",
                            border: "1px solid #e2e8f0",
                            borderLeft: "4px solid var(--primary-maroon)",
                            padding: "1.35rem",
                            display: "flex",
                            flexWrap: "wrap",
                            gap: "1.25rem",
                            alignItems: "flex-start",
                          }}
                        >
                          <div
                            style={{
                              width: "126px",
                              height: "154px",
                              borderRadius: "12px",
                              overflow: "hidden",
                              border: "2px solid #ffffff",
                              boxShadow: "0 4px 12px rgba(15, 23, 42, 0.12)",
                              background: "#e2e8f0",
                              flexShrink: 0,
                            }}
                          >
                            <ImagePopup
                              src={member.image}
                              alt={member.name}
                              width={320}
                              containerStyle={{ width: "100%", height: "100%" }}
                              imageStyle={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "top center" }}
                            />
                          </div>

                          <div style={{ flex: "1 1 220px", minWidth: 0, display: "flex", flexDirection: "column", gap: "0.3rem" }}>
                            <span
                              style={{
                                display: "inline-block",
                                alignSelf: "flex-start",
                                fontSize: "0.72rem",
                                fontWeight: 700,
                                letterSpacing: "0.04em",
                                textTransform: "uppercase",
                                color: "var(--primary-maroon)",
                                background: "#fdf2f4",
                                border: "1px solid #fecdd3",
                                padding: "0.2rem 0.6rem",
                                borderRadius: "6px",
                                marginBottom: "0.15rem",
                              }}
                            >
                              {member.roleTitle}
                            </span>

                            <h4
                              style={{
                                fontFamily: "var(--font-heading)",
                                color: "var(--primary-dark)",
                                fontSize: "1.18rem",
                                fontWeight: 800,
                                lineHeight: 1.3,
                                margin: 0,
                              }}
                            >
                              {member.name}
                            </h4>

                            {member.qualification && (
                              <div style={{ color: "#475569", fontSize: "0.86rem", fontWeight: 600 }}>
                                {member.qualification}
                              </div>
                            )}

                            <div style={{ color: "#334155", fontSize: "0.9rem", lineHeight: 1.45 }}>
                              {member.position} &bull; {member.department}
                            </div>

                            <div
                              style={{
                                marginTop: "0.55rem",
                                paddingTop: "0.65rem",
                                borderTop: "1px solid #e2e8f0",
                                display: "flex",
                                flexDirection: "column",
                                gap: "0.32rem",
                                fontSize: "0.84rem",
                                color: "#334155",
                              }}
                            >
                              <a href={`mailto:${member.email}`} style={{ display: "inline-flex", alignItems: "center", gap: "0.45rem", color: "var(--primary-maroon)", textDecoration: "none", fontWeight: 600 }}>
                                <Mail size={14} style={{ flexShrink: 0 }} />
                                {member.email}
                              </a>
                              <a href={`tel:${member.phone.replace(/[^0-9+]/g, "")}`} style={{ display: "inline-flex", alignItems: "center", gap: "0.45rem", color: "#0f172a", textDecoration: "none", fontWeight: 600 }}>
                                <Phone size={14} style={{ flexShrink: 0, color: "var(--primary-maroon)" }} />
                                {member.phone}
                              </a>
                              <span style={{ display: "inline-flex", alignItems: "flex-start", gap: "0.45rem", color: "#475569", lineHeight: 1.4 }}>
                                <MapPin size={14} style={{ flexShrink: 0, marginTop: "2px", color: "var(--primary-maroon)" }} />
                                {member.office}
                              </span>
                            </div>
                          </div>
                        </article>
                      ))}
                    </div>
                  </section>
                ))}

                {/* Hostel Wardens Vertical Portrait Grid (matches Governing Council / Academic Council cards) */}
                <section
                  style={{
                    background: "#ffffff",
                    borderRadius: "16px",
                    border: "1px solid #e2e8f0",
                    boxShadow: "0 10px 30px -8px rgba(15, 23, 42, 0.08)",
                    padding: "2rem 2.25rem",
                    marginBottom: "2rem",
                  }}
                >
                  <h3
                    style={{
                      fontFamily: "var(--font-heading)",
                      color: "var(--primary-maroon)",
                      fontSize: "1.4rem",
                      fontWeight: 700,
                      margin: "0 0 1.5rem 0",
                      paddingBottom: "0.85rem",
                      borderBottom: "1px solid #e2e8f0",
                      display: "flex",
                      alignItems: "center",
                      gap: "0.75rem",
                    }}
                  >
                    <span
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        justifyContent: "center",
                        width: "36px",
                        height: "36px",
                        borderRadius: "10px",
                        background: "#f8ecee",
                        color: "var(--primary-maroon)",
                        flexShrink: 0,
                      }}
                    >
                      <Home size={18} />
                    </span>
                    Hostel Wardens
                  </h3>

                  <div
                    style={{
                      display: "grid",
                      gridTemplateColumns: "repeat(auto-fill, minmax(235px, 1fr))",
                      gap: "1.5rem",
                      alignItems: "stretch",
                    }}
                  >
                    {[
                      {
                        roleTitle: "Warden GH-3 Prefab (Rho and Theta)",
                        hostelTag: "Girls Hostel",
                        name: "Dr. Vimala Perisis Thyagaraj",
                        initials: "VT",
                        qualification: "Ph.D",
                        position: "Warden",
                        department: "Dept. of DSW",
                        phone: "08588-283687",
                        image: "",
                      },
                      {
                        roleTitle: "Warden for GH-1 Prefab (Alpha and Beta)",
                        hostelTag: "Girls Hostel",
                        name: "Mrs. M. Anitha",
                        initials: "MA",
                        qualification: "M.Tech",
                        position: "Assistant Professor",
                        department: "Dept. of Electronics and Communication Engg",
                        phone: "08588-283687",
                        image: "/images/dsw/anitha.jpg",
                      },
                      {
                        roleTitle: "Warden GH-2 Prefab (Gamma and Delta)",
                        hostelTag: "Girls Hostel",
                        name: "Mrs. P. Girija",
                        initials: "PG",
                        qualification: "M.Sc",
                        position: "Guest Faculty",
                        department: "Dept. of Physics",
                        phone: "08588-283687",
                        image: "",
                      },
                      {
                        roleTitle: "Warden for GH-1 Kundu",
                        hostelTag: "Girls Hostel",
                        name: "Ms. Aruna Santhi Kanki",
                        initials: "AK",
                        qualification: "M.Tech",
                        position: "Assistant Professor",
                        department: "Dept. of Mechanical Engineering",
                        phone: "08588-283687",
                        image: "",
                      },
                      {
                        roleTitle: "Warden for GH-2 Chitravathi",
                        hostelTag: "Girls Hostel",
                        name: "Ms. Swapna Pedakota",
                        initials: "SP",
                        qualification: "M.Tech",
                        position: "Assistant Professor",
                        department: "Dept. of Computer Science and Engineering",
                        phone: "08588-283687",
                        image: "",
                      },
                      {
                        roleTitle: "Warden for BH-1 Front Side",
                        hostelTag: "Boys Hostel",
                        name: "Dr. Gangi Reddy Chavva",
                        initials: "GR",
                        qualification: "M.Sc., Ph.D",
                        position: "Assistant Professor",
                        department: "Dept. of Mathematics",
                        phone: "08588-283687",
                        image: "/images/dsw/gangi-reddy.jpg",
                      },
                      {
                        roleTitle: "Warden for BH-1 Back Side",
                        hostelTag: "Boys Hostel",
                        name: "Mr. B Anand Kumar",
                        initials: "AK",
                        qualification: "",
                        position: "Mentor",
                        department: "Dept. of Information Technology",
                        phone: "08588-283687",
                        image: "",
                      },
                      {
                        roleTitle: "Warden for BH-2 Back Side",
                        hostelTag: "Boys Hostel",
                        name: "D Lokanadham",
                        initials: "DL",
                        qualification: "",
                        position: "Guest Faculty",
                        department: "Dept. of Telugu",
                        phone: "08588-283687",
                        image: "",
                      },
                    ].map((warden) => (
                      <article
                        key={`${warden.roleTitle}-${warden.name}`}
                        style={{
                          display: "flex",
                          flexDirection: "column",
                          background: "#ffffff",
                          borderRadius: "14px",
                          overflow: "hidden",
                          border: "1px solid #e2e8f0",
                          boxShadow: "0 8px 24px -10px rgba(15, 23, 42, 0.12)",
                        }}
                      >
                        <div
                          style={{
                            position: "relative",
                            width: "100%",
                            aspectRatio: "4 / 4.2",
                            background: warden.image
                              ? "#f1f5f9"
                              : "linear-gradient(135deg, #fdf2f4 0%, #f1f5f9 100%)",
                            overflow: "hidden",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                          }}
                        >
                          {warden.image ? (
                            <ImagePopup
                              src={warden.image}
                              alt={warden.name}
                              width={360}
                              containerStyle={{ width: "100%", height: "100%" }}
                              imageStyle={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "top center" }}
                            />
                          ) : (
                            <div
                              aria-hidden="true"
                              style={{
                                width: "78px",
                                height: "78px",
                                borderRadius: "50%",
                                background: "var(--primary-maroon)",
                                color: "#ffffff",
                                fontFamily: "var(--font-heading)",
                                fontSize: "1.6rem",
                                fontWeight: 800,
                                letterSpacing: "0.02em",
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                boxShadow: "0 8px 20px rgba(122, 0, 25, 0.22)",
                              }}
                            >
                              {warden.initials}
                            </div>
                          )}

                          <span
                            style={{
                              position: "absolute",
                              top: "10px",
                              left: "10px",
                              fontSize: "0.68rem",
                              fontWeight: 700,
                              letterSpacing: "0.04em",
                              textTransform: "uppercase",
                              padding: "0.2rem 0.55rem",
                              borderRadius: "9999px",
                              background: warden.hostelTag === "Girls Hostel" ? "rgba(122, 0, 25, 0.9)" : "rgba(15, 23, 42, 0.85)",
                              color: "#ffffff",
                            }}
                          >
                            {warden.hostelTag}
                          </span>
                        </div>

                        <div
                          style={{
                            flex: 1,
                            padding: "1rem 1.1rem 1.1rem",
                            borderTop: "3px solid var(--primary-maroon)",
                            display: "flex",
                            flexDirection: "column",
                            textAlign: "center",
                            gap: "0.25rem",
                          }}
                        >
                          <div style={{ color: "var(--primary-maroon)", fontSize: "0.78rem", fontWeight: 700, lineHeight: 1.35 }}>
                            {warden.roleTitle}
                          </div>
                          <h4 style={{ fontFamily: "var(--font-heading)", color: "var(--primary-dark)", fontSize: "1.02rem", fontWeight: 800, lineHeight: 1.3, margin: "0.1rem 0 0 0" }}>
                            {warden.name}
                          </h4>
                          {warden.qualification && (
                            <div style={{ color: "#475569", fontSize: "0.8rem", fontWeight: 600 }}>
                              {warden.qualification}
                            </div>
                          )}
                          <div style={{ color: "#64748b", fontSize: "0.82rem", lineHeight: 1.4, marginTop: "0.1rem" }}>
                            {warden.position} &bull; {warden.department}
                          </div>

                          <div
                            style={{
                              marginTop: "auto",
                              paddingTop: "0.75rem",
                              borderTop: "1px solid #f1f5f9",
                              fontSize: "0.8rem",
                              color: "#475569",
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "center",
                              gap: "0.35rem",
                            }}
                          >
                            <Phone size={13} style={{ color: "var(--primary-maroon)", flexShrink: 0 }} />
                            <a href={`tel:${warden.phone.replace(/[^0-9+]/g, "")}`} style={{ color: "#334155", fontWeight: 600, textDecoration: "none" }}>
                              {warden.phone}
                            </a>
                          </div>
                        </div>
                      </article>
                    ))}
                  </div>
                </section>

                {/* Office Address & Contact Card */}
                <section
                  style={{
                    background: "#ffffff",
                    borderRadius: "16px",
                    border: "1px solid #e2e8f0",
                    borderLeft: "4px solid var(--primary-maroon)",
                    boxShadow: "0 10px 30px -8px rgba(15, 23, 42, 0.08)",
                    padding: "2rem 2.25rem",
                    display: "grid",
                    gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 280px), 1fr))",
                    gap: "2rem",
                  }}
                >
                  <div>
                    <h3 style={{ fontFamily: "var(--font-heading)", color: "var(--primary-maroon)", fontSize: "1.2rem", fontWeight: 700, margin: "0 0 0.85rem 0", display: "flex", alignItems: "center", gap: "0.6rem" }}>
                      <span style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", width: "32px", height: "32px", borderRadius: "8px", background: "#f8ecee", color: "var(--primary-maroon)" }}>
                        <MapPin size={16} />
                      </span>
                      Office Address
                    </h3>
                    <address style={{ fontStyle: "normal", color: "#334155", fontSize: "0.95rem", lineHeight: 1.75 }}>
                      The Dean Students&apos; Welfare,<br />
                      First Floor, Academic Block - 2,<br />
                      Room No : 12<br />
                      IIIT-RK Valley, RGUKT-AP,<br />
                      Idupulapaya (Vill), Vempally (Mdl),<br />
                      YSR Kadapa District,<br />
                      Andhra Pradesh -516 330
                    </address>
                  </div>

                  <div>
                    <h3 style={{ fontFamily: "var(--font-heading)", color: "var(--primary-maroon)", fontSize: "1.2rem", fontWeight: 700, margin: "0 0 0.85rem 0", display: "flex", alignItems: "center", gap: "0.6rem" }}>
                      <span style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", width: "32px", height: "32px", borderRadius: "8px", background: "#f8ecee", color: "var(--primary-maroon)" }}>
                        <Phone size={16} />
                      </span>
                      Direct Contact
                    </h3>
                    <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem", fontSize: "0.95rem" }}>
                      <div style={{ display: "flex", alignItems: "center", gap: "0.6rem" }}>
                        <Mail size={16} style={{ color: "var(--primary-maroon)", flexShrink: 0 }} />
                        <a href="mailto:dsw@rguktrkv.ac.in" style={{ color: "var(--primary-maroon)", fontWeight: 600, textDecoration: "none" }}>
                          dsw@rguktrkv.ac.in
                        </a>
                      </div>
                      <div style={{ display: "flex", alignItems: "center", gap: "0.6rem" }}>
                        <Phone size={16} style={{ color: "var(--primary-maroon)", flexShrink: 0 }} />
                        <a href="tel:08588283687" style={{ color: "#0f172a", fontWeight: 600, textDecoration: "none" }}>
                          08588-283687
                        </a>
                      </div>
                      <div style={{ display: "flex", alignItems: "flex-start", gap: "0.6rem", color: "#475569" }}>
                        <Building2 size={16} style={{ color: "var(--primary-maroon)", flexShrink: 0, marginTop: "3px" }} />
                        <span>Dean Students Welfare Office, Academic Block-2, First Floor, Room No : F-12</span>
                      </div>
                    </div>
                  </div>
                </section>
              </div>
            ) : id === 'cao' ? (
              <div style={{ marginBottom: "3rem", marginTop: "1rem" }}>
                <div style={{ marginBottom: "1.5rem", borderBottom: "1px solid #e2e8f0", paddingBottom: "0.75rem" }}>
                  <h2 style={{ color: "var(--primary-maroon)", fontSize: "1.75rem", fontWeight: 700, margin: 0 }}>
                    Chief Administrative Officer
                  </h2>
                </div>

                <p style={{ color: "#334155", lineHeight: 1.8, fontSize: "1rem", textAlign: "justify", marginBottom: "2rem" }}>
                  The Chief Administrative Officer (CAO) heads the central non-academic administration of Rajiv Gandhi University of Knowledge Technologies - Andhra Pradesh. Working in close coordination with the Vice-Chancellor and the Registrar, the CAO oversees university establishment sections, campus estates, general services, civil infrastructure maintenance, security, procurement, and inter-campus operational logistics across Nuzvid, RK Valley, Ongole, and Srikakulam campuses.
                </p>

                <div style={{ display: "flex", flexWrap: "wrap", gap: "2rem", alignItems: "flex-start" }}>
                  {/* Left: Portrait with caption */}
                  <div style={{ flex: "0 0 320px", maxWidth: "100%", display: "flex", flexDirection: "column", alignItems: "center" }}>
                    <ImagePopup
                      src="/images/leadership/chief-administrative-officer.jpg"
                      alt="Dr. B. Prasad - Chief Administrative Officer"
                      width={480}
                      containerStyle={{
                        width: "100%",
                        height: "auto",
                        borderRadius: "10px",
                        overflow: "hidden",
                        border: "3px solid #b91c1c",
                        boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
                      }}
                      imageStyle={{ height: "auto", objectFit: "cover" }}
                    />
                    <p style={{ marginTop: "0.75rem", marginBottom: 0, fontWeight: 700, fontSize: "1.05rem", color: "#0f172a", textAlign: "center" }}>
                      Dr. B. Prasad
                    </p>
                  </div>

                  {/* Right: Details & Contact Card */}
                  <div
                    style={{
                      flex: "1 1 320px",
                      background: "#fff",
                      border: "1px solid #e2e8f0",
                      borderRadius: "12px",
                      padding: "2rem 2.25rem",
                      boxShadow: "0 2px 10px rgba(0,0,0,0.03)",
                    }}
                  >
                    <h3 style={{ color: "#0f172a", fontSize: "1.75rem", fontWeight: 700, margin: "0 0 0.4rem 0", lineHeight: 1.25 }}>
                      Dr. B. Prasad
                    </h3>
                    <div style={{ color: "var(--primary-maroon)", fontSize: "1.05rem", fontWeight: 600, marginBottom: "0.4rem" }}>
                      Chief Administrative Officer (CAO), RGUKT-AP
                    </div>
                    <p style={{ color: "#475569", fontSize: "0.95rem", lineHeight: 1.5, margin: 0 }}>
                      Assistant Professor, Department of Electrical &amp; Electronics Engineering, RGUKT Nuzvid
                    </p>

                    <hr style={{ border: "none", borderTop: "1px solid #e2e8f0", margin: "1.25rem 0" }} />

                    <h4 style={{ color: "#0f172a", fontSize: "1.25rem", fontWeight: 700, margin: "0 0 1rem 0" }}>
                      Contact Details
                    </h4>

                    <div style={{ display: "flex", flexDirection: "column", gap: "0.85rem", fontSize: "0.98rem", lineHeight: 1.6, color: "#334155" }}>
                      <div>
                        <strong style={{ color: "#0f172a" }}>Email:</strong>{" "}
                        <a href="mailto:cao@rgukt.in" style={{ color: "var(--primary-maroon)", textDecoration: "none" }}>
                          cao@rgukt.in
                        </a>
                      </div>
                      <div>
                        <strong style={{ color: "#0f172a" }}>Phone:</strong>{" "}
                        <a href="tel:+918632344705" style={{ color: "var(--primary-maroon)", textDecoration: "none" }}>
                          +91-863-2344705
                        </a>
                      </div>
                      <div>
                        <strong style={{ color: "#0f172a" }}>Office:</strong>{" "}
                        Administrative Block (I-3), RGUKT-AP / Nuzvid Campus, Krishna District, AP - 521202
                      </div>
                      <div>
                        <strong style={{ color: "#0f172a" }}>More Info:</strong>{" "}
                        <a
                          href="https://rguktn.ac.in/profile/RN061116001"
                          target="_blank"
                          rel="noreferrer"
                          style={{ color: "var(--primary-maroon)", textDecoration: "underline", fontWeight: 600 }}
                        >
                          Profile &#8599;
                        </a>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Administrative Responsibilities */}
                <div style={{ marginTop: "2.5rem", background: "#f8f9fc", borderRadius: "10px", padding: "1.75rem 2rem" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", marginBottom: "1.15rem" }}>
                    <div
                      style={{
                        width: "36px",
                        height: "36px",
                        borderRadius: "8px",
                        background: "rgba(122, 0, 25, 0.08)",
                        color: "var(--primary-maroon)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        flexShrink: 0,
                      }}
                    >
                      <Users size={18} strokeWidth={1.9} />
                    </div>
                    <h3 style={{ color: "#0f172a", fontSize: "1.3rem", fontWeight: 700, margin: 0 }}>
                      Administrative Responsibilities
                    </h3>
                  </div>

                  <ul
                    style={{
                      listStyleType: "disc",
                      paddingLeft: "1.5rem",
                      margin: 0,
                      display: "flex",
                      flexDirection: "column",
                      gap: "0.85rem",
                      color: "#475569",
                      fontSize: "0.98rem",
                      lineHeight: 1.75,
                    }}
                  >
                    <li>
                      Non-Academic &amp; Establishment Administration: Manages central university establishment, personnel service matters, administrative staffing, and general institutional services.
                    </li>
                    <li>
                      Campus Estates &amp; Infrastructure Coordination: Coordinates campus master development, engineering estate maintenance, electrical power distribution, health centers, and civil works across all four constituent campuses.
                    </li>
                    <li>
                      Inter-Campus Operational Oversight: Liaises with Campus Administrative Officers (AOs) to ensure seamless day-to-day administrative functioning, procurement, campus security, transport, and facility management.
                    </li>
                  </ul>
                </div>
              </div>
            ) : leader && id === 'coe' ? (
              <div style={{ marginBottom: "3rem", marginTop: "1rem" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "2rem", borderBottom: "1px solid #e2e8f0", paddingBottom: "0.5rem" }}>
                  <h2 style={{ color: "var(--primary-maroon)", fontSize: "1.75rem", fontWeight: 700, margin: 0 }}>
                    Examination Cell
                  </h2>
                  <a href="https://www.rguktrkv.ac.in/pdfdoc/EducationalVerification.pdf" data-pdf-title="Educational Details Verification" className="coe-verification-btn" style={{ background: "#fef3c7", border: "1px solid #d97706", borderRadius: "4px", padding: "0.5rem 1rem", color: "#d97706", fontWeight: 600, fontSize: "0.9rem", display: "flex", alignItems: "center", gap: "0.5rem", textDecoration: "none" }}>
                    Educational Details Verification of the Students
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="7 10 12 15 17 10"></polyline><line x1="12" y1="15" x2="12" y2="3"></line></svg>
                  </a>
                </div>
                
                <h3 style={{ color: "#0f172a", fontSize: "1.25rem", fontWeight: 600, marginBottom: "1rem" }}>
                  Controller of Examination
                </h3>
                
                <div style={{ display: "flex", gap: "1rem", marginBottom: "2rem" }}>
                  {/* COE Card */}
                  <div style={{ display: "flex", gap: "1rem", alignItems: "flex-start", background: "#fff", padding: "1rem", borderRadius: "12px", border: "1px solid #e2e8f0", flex: 1, minWidth: "300px" }}>
                    <div style={{ flexShrink: 0 }}>
                      <ImagePopup 
                        src={leader.image} 
                        alt={leader.name}
                        width={400} 
                        containerStyle={{ width: "120px", height: "140px", borderRadius: "8px", overflow: "hidden", border: "1px solid #e2e8f0" }} 
                      />
                    </div>
                    <div style={{ display: "flex", flexDirection: "column" }}>
                      <h4 style={{ color: "var(--primary-dark)", fontSize: "1.1rem", fontWeight: 700, marginBottom: "0.15rem" }}>{leader.name}</h4>
                      <div style={{ color: "var(--primary-dark)", fontSize: "0.9rem", fontWeight: 600, marginBottom: "0.15rem" }}>{leader.designation},</div>
                      <div style={{ color: "var(--primary-dark)", fontSize: "0.9rem", marginBottom: "0.75rem" }}>{leader.qualifications}</div>
                      
                      <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "0.25rem" }}>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#1e293b" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>
                        <a href={`mailto:${leader.extendedProfile?.contact?.email}`} style={{ color: "#1e293b", fontSize: "0.9rem", textDecoration: "none" }}>: {leader.extendedProfile?.contact?.email}</a>
                      </div>
                      <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#1e293b" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>
                        <span style={{ color: "#1e293b", fontSize: "0.9rem" }}>: {leader.extendedProfile?.contact?.phone}</span>
                      </div>
                    </div>
                  </div>
                </div>
                
                {leader.extendedProfile?.peshi && leader.extendedProfile.peshi.length > 0 && (
                  <>
                    <h3 style={{ color: "#0f172a", fontSize: "1.25rem", fontWeight: 600, marginBottom: "1rem", marginTop: "2rem", borderTop: "1px solid #e2e8f0", paddingTop: "2rem" }}>
                      Associate Controller of Examinations
                    </h3>
                    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(350px, 1fr))", gap: "1rem" }}>
                      {leader.extendedProfile.peshi.map((person, idx) => (
                        <div key={idx} style={{ background: "#fff", borderRadius: "12px", border: "1px solid #e2e8f0", padding: "1rem", display: "flex", gap: "1rem", alignItems: "flex-start" }}>
                          {person.image && (
                            <div style={{ flexShrink: 0, width: "100px", height: "120px", borderRadius: "8px", overflow: "hidden", border: "1px solid #e2e8f0" }}>
                              <img src={person.image} alt={person.name} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                            </div>
                          )}
                          <div style={{ display: "flex", flexDirection: "column" }}>
                            <h4 style={{ color: "var(--primary-dark)", fontSize: "1.1rem", fontWeight: 700, marginBottom: "0.15rem" }}>{person.name}</h4>
                            <div style={{ color: "var(--primary-dark)", fontSize: "0.9rem", fontWeight: 600, marginBottom: "0.15rem" }}>{person.role.split(',')[0]} ,</div>
                            {person.role.includes(',') && (
                              <div style={{ color: "var(--primary-dark)", fontSize: "0.9rem", marginBottom: "0.75rem" }}>
                                {person.role.split(',').slice(1).join(',').trim()}
                              </div>
                            )}
                            {person.email && (
                              <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginTop: "0.25rem" }}>
                                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#1e293b" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>
                                <a href={`mailto:${person.email}`} style={{ color: "#1e293b", fontSize: "0.9rem", textDecoration: "none" }}>
                                  : {person.email}
                                </a>
                              </div>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </>
                )}
                
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(350px, 1fr))", gap: "1.5rem", marginTop: "3rem" }}>
                  {/* For Students Card */}
                  <div style={{ background: "#fff", borderRadius: "4px", border: "1px solid #e2e8f0", borderLeft: "4px solid var(--primary-maroon)", padding: "1.5rem", boxShadow: "0 2px 4px rgba(0,0,0,0.02)" }}>
                    <h3 style={{ color: "var(--primary-maroon)", fontSize: "1.35rem", fontWeight: 700, marginBottom: "1.25rem", borderBottom: "none" }}>For Students</h3>
                    <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "0.75rem" }}>
                      {[
                        { title: "Fee Structure of Certificates", link: "https://www.rguktrkv.ac.in/pdfdoc/EC-FeeStructureofCertificates.pdf" },
                        { title: "Guidelines for Exams", link: "#" },
                        { title: "Exam Time Tables", link: "#" },
                        { title: "Results", link: "#" }
                      ].map((item, idx) => (
                        <li key={idx} style={{ display: "flex", alignItems: "flex-start", gap: "0.5rem" }}>
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--primary-maroon)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginTop: "0.2rem", flexShrink: 0 }}><circle cx="12" cy="12" r="10"></circle><polyline points="12 16 16 12 12 8"></polyline><line x1="8" y1="12" x2="16" y2="12"></line></svg>
                          <PlaceholderLink href={item.link} title={item.title} style={{ color: "var(--primary-dark)", textDecoration: "none", fontSize: "0.95rem", fontWeight: 600 }} />
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Other Useful Information Card */}
                  <div style={{ background: "#fff", borderRadius: "4px", border: "1px solid #e2e8f0", borderLeft: "4px solid var(--primary-maroon)", padding: "1.5rem", boxShadow: "0 2px 4px rgba(0,0,0,0.02)" }}>
                    <h3 style={{ color: "var(--primary-maroon)", fontSize: "1.35rem", fontWeight: 700, marginBottom: "1.25rem", borderBottom: "none" }}>Other Useful Information</h3>
                    <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "0.75rem" }}>
                      {[
                        { title: "PUC Equivalent to Intermediate Certificate", link: "https://www.rguktrkv.ac.in/pdfdoc/PUC-EquivalentCerificate.pdf" },
                        { title: "Conversation of CGPA into Percentage", link: "https://www.rguktrkv.ac.in/pdfdoc/ConversationCGPA.pdf" },
                        { title: "Invigilation Duties", link: "#" },
                        { title: "Format for Paper Setting", link: "#" }
                      ].map((item, idx) => (
                        <li key={idx} style={{ display: "flex", alignItems: "flex-start", gap: "0.5rem" }}>
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--primary-maroon)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginTop: "0.2rem", flexShrink: 0 }}><circle cx="12" cy="12" r="10"></circle><polyline points="12 16 16 12 12 8"></polyline><line x1="8" y1="12" x2="16" y2="12"></line></svg>
                          <PlaceholderLink href={item.link} title={item.title} style={{ color: "var(--primary-dark)", textDecoration: "none", fontSize: "0.95rem", fontWeight: 600 }} />
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Policies and Regulations Card */}
                  <div style={{ background: "#fff", borderRadius: "4px", border: "1px solid #e2e8f0", borderLeft: "4px solid var(--primary-maroon)", padding: "1.5rem", boxShadow: "0 2px 4px rgba(0,0,0,0.02)" }}>
                    <h3 style={{ color: "var(--primary-maroon)", fontSize: "1.35rem", fontWeight: 700, marginBottom: "1.25rem", borderBottom: "none" }}>Policies and Regulations</h3>
                    <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "0.75rem" }}>
                      {[
                        { title: "Regular Examinations", link: `/administration/${id}/regular-examinations` },
                        { title: "Remedial/ Grade Improvement Examinations", link: "#" },
                        { title: "Results Committee", link: "#" },
                        { title: "Examination Pattern", link: "#" },
                        { title: "Grading Procedure", link: "#" },
                        { title: "SGPA and CGPA calculations", link: "#" },
                        { title: "Reduction in pass marks for PH students (G.O Ms. No. 183)", link: "#" },
                        { title: "Recounting process", link: "#" },
                        { title: "Examination Malpractice Rules", link: "#" }
                      ].map((item, idx) => (
                        <li key={idx} style={{ display: "flex", alignItems: "flex-start", gap: "0.5rem" }}>
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--primary-maroon)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginTop: "0.2rem", flexShrink: 0 }}><circle cx="12" cy="12" r="10"></circle><polyline points="12 16 16 12 12 8"></polyline><line x1="8" y1="12" x2="16" y2="12"></line></svg>
                          <PlaceholderLink href={item.link} title={item.title} style={{ color: "var(--primary-dark)", textDecoration: "none", fontSize: "0.95rem", fontWeight: 600 }} />
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
                
                {/* Who to Contact Section */}
                <div style={{ marginTop: "3rem", background: "#f8fafc", borderRadius: "8px", border: "1px solid #e2e8f0", padding: "2rem" }}>
                  <h3 style={{ color: "var(--primary-dark)", fontSize: "1.35rem", fontWeight: 700, marginBottom: "1rem" }}>Who to Contact</h3>
                  <div style={{ display: "flex", gap: "1rem", alignItems: "flex-start" }}>
                    <div style={{ color: "var(--primary-maroon)", marginTop: "0.25rem" }}>
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                        <circle cx="12" cy="10" r="3"></circle>
                      </svg>
                    </div>
                    <div>
                      <h4 style={{ color: "#334155", fontSize: "1.05rem", fontWeight: 700, marginBottom: "0.5rem" }}>Address</h4>
                      <div style={{ color: "#475569", fontSize: "0.95rem", lineHeight: 1.6 }}>
                        The Controller of Examination,<br />
                        IIIT-RK Valley (Idupulapaya), RGUKT-AP,<br />
                        Academic Block - 1, Third Floor,<br />
                        Idupulapaya (Vill), Vempally (Mdl),<br />
                        YSR Kadapa District,<br />
                        Andhra Pradesh - 516 330.
                      </div>
                    </div>
                  </div>
                </div>

              </div>
            ) : leader ? (
              <>
                <h3>Statutory Officers & Key Administration</h3>
                <div style={{ marginBottom: "3rem", marginTop: "2rem" }}>
                  <div key={leader.id} id={leader.id} style={{ background: "transparent", padding: "0" }}>

                    {/* Header Section */}
                    <div style={{ marginBottom: "2rem" }}>
                      <h2 style={{ color: "var(--primary-dark)", marginBottom: "0.1rem", fontSize: "2rem", fontWeight: 800, letterSpacing: "-0.5px" }}>
                        {leader.name}
                      </h2>
                      <p style={{ color: "#64748b", fontSize: "0.95rem", fontWeight: 600, marginBottom: "1rem" }}>
                        {leader.qualifications}
                      </p>

                      <div style={{ display: "inline-block", background: "#f8fafc", padding: "0.5rem 1rem", borderRadius: "8px", borderLeft: "4px solid var(--primary-maroon)" }}>
                        <div style={{ color: "var(--primary-maroon)", fontSize: "0.95rem", fontWeight: 700, marginBottom: "0.15rem", textTransform: "uppercase", letterSpacing: "0.5px" }}>
                          {leader.title}
                      </div>
                      {leader.message && (
                        <div style={{ color: "#475569", fontSize: "0.85rem" }}>
                          {leader.message}
                        </div>
                      )}
                    </div>

                    <hr style={{ border: "none", borderTop: "1px solid #e2e8f0", marginTop: "2rem" }} />
                  </div>

                  {/* About Section */}
                  <div style={{ marginBottom: "3rem", position: "relative" }}>
                    <h3 style={{ color: "var(--accent-royal)", marginBottom: "1rem", fontSize: "1.4rem", fontWeight: 700 }}>
                      About {leader.title}
                    </h3>

                    <div style={{ display: "block" }}>
                      <div style={{ float: "right", marginLeft: "2rem", marginBottom: "1rem", width: "250px", display: "flex", flexDirection: "column", alignItems: "flex-end" }}>
                        {id === 'director' ? (
                          <div style={{ position: "relative", width: "100%", aspectRatio: "4 / 4.8", borderRadius: "12px", overflow: "hidden", boxShadow: "0 4px 15px rgba(0,0,0,0.1)", marginBottom: "1rem" }}>
                            <RkvDirectorSlider />
                          </div>
                        ) : (
                          <ImagePopup 
                            src={leader.image} 
                            alt={leader.name} 
                            width={450}
                            containerStyle={{ width: "100%", height: "auto", borderRadius: "12px", boxShadow: "0 4px 15px rgba(0,0,0,0.1)", marginBottom: "1rem" }}
                            imageStyle={{ borderRadius: "12px" }}
                          />
                        )}
                        {leader.extendedProfile?.link && leader.extendedProfile.link.endsWith('.pdf') && (
                          <a href={leader.extendedProfile.link} data-pdf-title={`${leader.name} - Profile Document`} target="_blank" rel="noreferrer" className="director-profile-btn" style={{ marginTop: "0.25rem" }}>
                            Click here to know more
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                              <line x1="5" y1="12" x2="19" y2="12" />
                              <polyline points="12 5 19 12 12 19" />
                            </svg>
                          </a>
                        )}
                        {leader.extendedProfile?.link && !leader.extendedProfile.link.endsWith('.pdf') && (
                          <a href={leader.extendedProfile.link} target="_blank" rel="noreferrer" className="director-profile-btn" style={{ marginTop: "0.25rem" }}>
                            Click here to know more
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                              <line x1="5" y1="12" x2="19" y2="12" />
                              <polyline points="12 5 19 12 12 19" />
                            </svg>
                          </a>
                        )}
                      </div>
                      <div style={{ color: "#334155", lineHeight: 1.8, fontSize: "0.95rem", textAlign: "justify" }} dangerouslySetInnerHTML={{ __html: leader.profile }} />
                    </div>
                    <div style={{ clear: "both" }}></div>
                  </div>

                  {leader.extendedProfile && (
                    <>
                      {/* Contact Details */}
                      {leader.extendedProfile.contact && (
                        <div style={{ marginBottom: "3rem" }}>
                          <h3 style={{ color: "var(--primary-dark)", marginBottom: "1.5rem", fontSize: "1.5rem", fontWeight: 700 }}>
                            Contact Details
                          </h3>
                          <div style={{ maxWidth: "500px", background: "#fff", borderRadius: "12px", border: "1px solid #e2e8f0", boxShadow: "0 4px 6px -1px rgba(0,0,0,0.05)", overflow: "hidden" }}>
                            {leader.extendedProfile.contact.phone && (
                              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "1.25rem 1.5rem", borderBottom: "1px solid #f1f5f9" }}>
                                <div style={{ color: "#64748b", fontWeight: 600, fontSize: "0.95rem", textTransform: "uppercase", letterSpacing: "0.5px" }}>Phone</div>
                                <div style={{ color: "#0f172a", fontWeight: 700, fontSize: "1.05rem" }}>{leader.extendedProfile.contact.phone}</div>
                              </div>
                            )}
                            {leader.extendedProfile.contact.fax && (
                              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "1.25rem 1.5rem", borderBottom: "1px solid #f1f5f9" }}>
                                <div style={{ color: "#64748b", fontWeight: 600, fontSize: "0.95rem", textTransform: "uppercase", letterSpacing: "0.5px" }}>Fax</div>
                                <div style={{ color: "#0f172a", fontWeight: 700, fontSize: "1.05rem" }}>{leader.extendedProfile.contact.fax}</div>
                              </div>
                            )}
                            {leader.extendedProfile.contact.email && (
                              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "1.25rem 1.5rem" }}>
                                <div style={{ color: "#64748b", fontWeight: 600, fontSize: "0.95rem", textTransform: "uppercase", letterSpacing: "0.5px" }}>Email</div>
                                <div style={{ color: "var(--primary-maroon)", fontWeight: 700, fontSize: "1.05rem" }}>
                                  <a href={`mailto:${leader.extendedProfile.contact.email}`} style={{ textDecoration: "none", color: "inherit" }}>
                                    {leader.extendedProfile.contact.email}
                                  </a>
                                </div>
                              </div>
                            )}
                          </div>
                        </div>
                      )}

                      {/* Director's Peshi */}
                      {leader.extendedProfile.peshi && leader.extendedProfile.peshi.length > 0 && (
                        <div style={{ marginBottom: "3rem" }}>
                          {leader.id !== 'establishment' && (
                            <h3 style={{ color: "var(--primary-dark)", marginBottom: "1.5rem", fontSize: "1.5rem", fontWeight: 700 }}>
                              {leader.title}&apos;s Peshi
                            </h3>
                          )}
                          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 400px), 1fr))", gap: "1.5rem" }}>
                            {leader.extendedProfile.peshi.map((person, idx) => (
                              <div key={idx} style={{ background: "#fff", borderRadius: "12px", border: "1px solid #e2e8f0", boxShadow: "0 4px 6px -1px rgba(0,0,0,0.05)", padding: "1.25rem", display: "flex", gap: "1.25rem", alignItems: "center" }}>
                                {person.image ? (
                                  <div style={{ flexShrink: 0, width: "100px", height: "120px", borderRadius: "8px", overflow: "hidden", border: "1px solid #e2e8f0" }}>
                                    {person.profileLink ? (
                                      <Link href={person.profileLink}>
                                        <img src={person.image} alt={person.name} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                                      </Link>
                                    ) : (
                                      <img src={person.image} alt={person.name} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                                    )}
                                  </div>
                                ) : (
                                  <div style={{ flexShrink: 0, width: "60px", height: "60px", borderRadius: "50%", background: "var(--primary-maroon)", color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "1.5rem", fontWeight: 800 }}>
                                    {person.name.charAt(0)}
                                  </div>
                                )}
                                <div style={{ display: "flex", flexDirection: "column", flex: 1 }}>
                                  {person.profileLink ? (
                                    <Link href={person.profileLink} style={{ textDecoration: 'none' }}>
                                      <h4 style={{ color: "var(--primary-dark)", fontSize: "1.1rem", fontWeight: 700, marginBottom: "0.25rem" }}>
                                        {person.name}
                                      </h4>
                                    </Link>
                                  ) : (
                                    <h4 style={{ color: "var(--primary-dark)", fontSize: "1.1rem", fontWeight: 700, marginBottom: "0.25rem" }}>
                                      {person.name}
                                    </h4>
                                  )}
                                  <div style={{ color: "var(--primary-maroon)", fontSize: "0.9rem", fontWeight: 600, marginBottom: "0.25rem" }}>{person.role.split(',')[0]}</div>
                                  {person.role.includes(',') && (
                                    <div style={{ color: "#475569", fontSize: "0.85rem", marginBottom: "0.5rem" }}>
                                      {person.role.split(',').slice(1).join(',').trim()}
                                    </div>
                                  )}
                                  {person.email && (
                                    <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginTop: "0.25rem" }}>
                                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#64748b" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>
                                      <a href={`mailto:${person.email}`} style={{ color: "#0f172a", fontWeight: 600, fontSize: "0.85rem", textDecoration: "none" }}>
                                        {person.email}
                                      </a>
                                    </div>
                                  )}
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* Address */}
                      {leader.extendedProfile.address && (
                        <div style={{ marginBottom: "3rem" }}>
                          <h3 style={{ color: "var(--primary-dark)", marginBottom: "1.5rem", fontSize: "1.5rem", fontWeight: 700 }}>
                            Address
                          </h3>
                          <div style={{ background: "#fff", border: "1px solid #e2e8f0", borderRadius: "12px", padding: "1.5rem", boxShadow: "0 4px 6px -1px rgba(0,0,0,0.05)", display: "flex", gap: "1.25rem", alignItems: "flex-start", maxWidth: "500px" }}>
                            <div style={{ color: "var(--primary-maroon)", marginTop: "0.25rem" }}>
                              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                                <circle cx="12" cy="10" r="3"></circle>
                              </svg>
                            </div>
                            <div style={{ color: "#334155", fontSize: "1.05rem", lineHeight: 1.8, whiteSpace: "pre-line" }}>
                              {leader.extendedProfile.address}
                            </div>
                          </div>
                        </div>
                      )}
                    </>
                  )}
                </div>
              </div>
              </>
            ) : (
              <div style={{ marginBottom: "3rem", padding: "4rem", textAlign: "center", background: "#f8fafc", borderRadius: "12px", border: "1px dashed #cbd5e1", marginTop: "2rem" }}>
                <h4 style={{ color: "#64748b", fontSize: "1.2rem", fontWeight: 600 }}>Profile details will be updated soon.</h4>
                <p style={{ color: "#94a3b8", fontSize: "0.95rem", marginTop: "0.5rem" }}>The requested administrative profile is currently being compiled.</p>
              </div>
            )}
          </article>
        </div>
      </div>
    </div>
  );
}
