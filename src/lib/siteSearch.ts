import { RGUKT_DATA, Notice, Tender } from "@/data/rguktData";
import { FacultyProfile } from "@/data/facultyData";

export interface SiteSearchResult {
  id: string;
  type: string;
  title: string;
  info: string;
  link?: string;
  pdf?: { name: string; title: string };
  searchText: string;
  score?: number;
}

const ALL_SITE_PAGES: { title: string; link: string; desc: string; keywords: string }[] = [
  { title: "Home", link: "/home", desc: "RGUKT RK Valley Official Portal Home", keywords: "home main portal dashboard university campus updates" },
  { title: "All Important News", link: "/news", desc: "Complete archive of urgent & campus news updates", keywords: "news urgent announcement campus updates archive" },
  { title: "All Notices & Circulars", link: "/notices", desc: "Academic circulars, exam notifications, admissions & tenders", keywords: "notices circulars announcements notifications academic exams admissions" },
  { title: "About RGUKT RK Valley", link: "/about", desc: "Vision, Mission, History, Act 18 of 2008 & 330-Acre Campus", keywords: "about vision mission history act 18 2008 campus idupulapaya kadapa" },
  { title: "Institute Overview", link: "/institute", desc: "Institutional profile, governance & statutory disclosures", keywords: "institute profile overview governance" },
  { title: "AICTE Approvals", link: "/institute/aicte", desc: "AICTE mandatory disclosures and approval letters", keywords: "aicte approval mandatory disclosure" },
  { title: "NIRF Ranking & Data", link: "/institute/nirf", desc: "National Institutional Ranking Framework submissions", keywords: "nirf ranking framework data" },
  { title: "Governing Council", link: "/institute/governing-council", desc: "Members and resolutions of the Governing Council", keywords: "governing council members board" },
  { title: "Organization Chart", link: "/institute/organization-chart", desc: "University administrative hierarchy and structure", keywords: "organization chart hierarchy administration structure" },
  { title: "Strategy Document", link: "/institute/strategy-document", desc: "Institutional strategic plan and roadmap", keywords: "strategy document vision roadmap plan" },
  { title: "Administration", link: "/administration", desc: "Chancellor, Vice Chancellor, Director, Deans & Officers", keywords: "administration chancellor vice chancellor director dean registrar officer" },
  { title: "Leadership", link: "/leadership", desc: "University leadership messages and profiles", keywords: "leadership chancellor director dean message profile" },
  { title: "6-Year Integrated B.Tech", link: "/academics", desc: "Overview of PUC + B.Tech 6-Year Integrated Programme", keywords: "academics btech puc 6 year integrated programme degree" },
  { title: "Academic Programmes", link: "/academics/academic-programmes", desc: "UG-Programme, PG-Programme & Summer Programmes", keywords: "programmes ug pg mtech btech summer courses" },
  { title: "Academic Audit Reports", link: "/academics/academic-audit-reports", desc: "Official Academic Audit Reports", keywords: "audit reports quality academic" },
  { title: "Minutes of Academic Council Meetings", link: "/academics/academic-council-minutes", desc: "Official Academic Council meeting minutes", keywords: "academic council minutes meetings" },
  { title: "Faculty Professional Ethics", link: "/academics/faculty-ethics", desc: "Code of Professional Ethics for Faculty", keywords: "faculty ethics code conduct" },
  { title: "Academic Regulations (UG)", link: "/academics/academic-regulations", desc: "6-Year Integrated B.Tech Academic Rules & Regulations", keywords: "regulations rules credits attendance promotion" },
  { title: "Academic Calendar", link: "/academics/academic-calendar", desc: "Official Academic Calendars & Schedules for PUC & B.Tech", keywords: "calendar schedule semester holidays exams" },
  { title: "Curriculum", link: "/curriculum", desc: "Branch-wise curriculum structure & credit distribution", keywords: "curriculum subjects credits courses branch" },
  { title: "Syllabus", link: "/syllabus", desc: "Detailed course syllabus for PUC & Engineering branches", keywords: "syllabus subjects units textbooks" },
  { title: "Departments Directory", link: "/departments", desc: "AI&ML, Chemical, Civil, CSE, EEE, ECE, Mechanical, MME, Sciences", keywords: "departments branches engineering sciences humanities" },
  { title: "Admissions 2026-27", link: "/admissions", desc: "Eligibility, Deprivation points, Application instructions & FAQs", keywords: "admissions 2026 apply eligibility merit seat fee scholarship" },
  { title: "Examinations & Evaluation System", link: "/academics/examinations", desc: "10-Point Grading Scale, Exam Regulations, SGPA/CGPA", keywords: "examinations grading sgpa cgpa gpa marks results malpractice" },
  { title: "Examinations Cell", link: "/examinations", desc: "Exam timetables, results, hall tickets & grading", keywords: "examinations cell timetables results hall ticket" },
  { title: "Placements Cell (CDPC)", link: "/placements", desc: "Highest CTC, Top Recruiters, Statistics & Training Roadmap", keywords: "placements cdpc jobs packages recruiters internships company" },
  { title: "Central Digital Library", link: "/library", desc: "Digital Library, Books, E-Journals & OPAC", keywords: "library books journals opac digital reading" },
  { title: "Research & Innovation", link: "/research", desc: "Sponsored research, patents, publications & innovation", keywords: "research patents publications projects innovation" },
  { title: "Student Welfare & Campus Life", link: "/students", desc: "Hostels, Mess, SAC Clubs, Healthcare, Bank & Sports", keywords: "students hostels mess sac clubs sports health bank wifi" },
  { title: "Campus Facilities", link: "/students/facilities", desc: "Auditorium, Computer Center, Labs, Hospital & Sports", keywords: "facilities auditorium labs hospital sports stadium gym" },
  { title: "Campus Gallery", link: "/gallery", desc: "Photos of campus landmarks, SAC, Computer Center & events", keywords: "gallery photos images campus sac" },
  { title: "Anti-Ragging & Grievance Cell", link: "/grievance", desc: "Zero tolerance policy, RTI, Anti-Ragging & Grievance portal", keywords: "grievance anti ragging rti complaint helpline" },
  { title: "Tenders & Procurement", link: "/tenders", desc: "Active e-procurement tenders & bidding notices", keywords: "tenders procurement bid quotation emd" },
  { title: "Careers & Recruitment", link: "/careers", desc: "Faculty & staff employment advertisements", keywords: "careers recruitment jobs faculty vacancy hiring" },
  { title: "ERP & Student Portal", link: "/erp", desc: "University ERP & Student Management System", keywords: "erp sms portal login attendance marks" },
  { title: "Contact Us & Map", link: "/contact", desc: "Postal address, telephone directory, email & location", keywords: "contact phone email address map location idupulapaya" },
  { title: "Developer & CSC", link: "/developer", desc: "Computer Science Center & Website Team", keywords: "developer csc website team" },
];

export function buildStaticSearchIndex(): SiteSearchResult[] {
  const items: SiteSearchResult[] = [];

  ALL_SITE_PAGES.forEach((p, idx) => {
    items.push({
      id: `page-${idx}`,
      type: "Page",
      title: p.title,
      link: p.link,
      info: p.desc,
      searchText: `${p.title} ${p.desc} ${p.keywords}`.toLowerCase(),
    });
  });

  RGUKT_DATA.departments.forEach((d) => {
    items.push({
      id: `dept-${d.id}`,
      type: "Department",
      title: `${d.name} (${d.code})`,
      link: `/departments/${d.id}`,
      info: `HOD: ${d.hod}`,
      searchText: `${d.name} ${d.code} ${d.hod} ${d.overview || ""}`.toLowerCase(),
    });
  });

  RGUKT_DATA.leadership.forEach((l) => {
    items.push({
      id: `lead-${l.id}`,
      type: "Leadership",
      title: l.name,
      link: `/leadership/${l.id}`,
      info: l.designation,
      searchText: `${l.name} ${l.designation} ${l.message} ${l.profile}`.toLowerCase(),
    });
  });

  RGUKT_DATA.careers.forEach((c, idx) => {
    items.push({
      id: `career-${idx}`,
      type: "Career",
      title: c.post,
      link: "/careers",
      info: c.department,
      searchText: `${c.post} ${c.department} career job recruitment`.toLowerCase(),
    });
  });

  RGUKT_DATA.campusFacilities.forEach((f, idx) => {
    items.push({
      id: `facility-${idx}`,
      type: "Facility",
      title: f.title,
      link: "/students/facilities",
      info: f.category,
      searchText: `${f.title} ${f.description} ${f.category}`.toLowerCase(),
    });
  });

  RGUKT_DATA.admissionFAQ.forEach((faq, idx) => {
    items.push({
      id: `faq-${idx}`,
      type: "FAQ",
      title: faq.q,
      link: "/admissions",
      info: faq.a.slice(0, 90) + (faq.a.length > 90 ? "..." : ""),
      searchText: `${faq.q} ${faq.a}`.toLowerCase(),
    });
  });

  return items;
}

export function buildDynamicSearchIndex(
  notices: Notice[],
  tenders: Tender[],
  faculty: FacultyProfile[]
): SiteSearchResult[] {
  const items: SiteSearchResult[] = [];

  notices.forEach((n) => {
    const isNews = n.category === "News";
    items.push({
      id: `notice-${n.id}`,
      type: isNews ? "News" : "Notice",
      title: n.title,
      link: isNews ? "/news" : "/notices",
      pdf: n.pdfName ? { name: n.pdfName, title: n.title } : undefined,
      info: `${n.date} • ${n.tag || n.category}`,
      searchText: `${n.title} ${n.summary || ""} ${n.category} ${n.tag || ""} ${n.date}`.toLowerCase(),
    });
  });

  tenders.forEach((t) => {
    items.push({
      id: `tender-${t.id}`,
      type: "Tender",
      title: t.title,
      link: "/tenders",
      pdf: t.docUrl ? { name: t.docUrl, title: t.title } : undefined,
      info: `Ref: ${t.refNo} • ${t.status}`,
      searchText: `${t.title} ${t.refNo} ${t.category} ${t.status} ${t.publishDate} ${t.closingDate}`.toLowerCase(),
    });
  });

  faculty.forEach((f) => {
    const deptId = f.departmentId || "cse";
    items.push({
      id: `faculty-${f.id}`,
      type: "Faculty",
      title: f.name,
      link: `/departments/${deptId}/faculty/${f.id}`,
      info: `${f.designation} • ${f.department}`,
      searchText: `${f.name} ${f.designation} ${f.department} ${f.specialization || ""} ${f.qualification || ""} ${(f.researchAreas || []).join(" ")} ${f.email || ""}`.toLowerCase(),
    });
  });

  return items;
}

export function searchSiteItems(
  allItems: SiteSearchResult[],
  rawQuery: string,
  limit = 15
): SiteSearchResult[] {
  const q = rawQuery.trim().toLowerCase();
  if (!q) {
    return allItems.filter((i) => i.type === "Page").slice(0, limit);
  }

  const tokens = q.split(/\s+/).filter(Boolean);
  const scored: SiteSearchResult[] = [];

  for (const item of allItems) {
    const matchesAll = tokens.every((tok) => item.searchText.includes(tok));
    if (!matchesAll) continue;

    const lowerTitle = item.title.toLowerCase();
    let score = 1;
    if (lowerTitle === q) score += 100;
    else if (lowerTitle.startsWith(q)) score += 50;
    else if (lowerTitle.includes(q)) score += 30;
    else if (tokens.every((t) => lowerTitle.includes(t))) score += 20;

    scored.push({ ...item, score });
  }

  scored.sort((a, b) => (b.score ?? 0) - (a.score ?? 0));
  return scored.slice(0, limit);
}
