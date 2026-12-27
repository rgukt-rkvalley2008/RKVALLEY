export interface HeroHighlight {
  slug: string;
  slideClass: string;
  imageUrl: string;
  badge: string;
  title: string;
  accentWord: string;
  subtitle: string;
  paragraphs: string[];
  highlights: string[];
}

export const HERO_HIGHLIGHTS: HeroHighlight[] = [
  {
    slug: "nurturing-rural-intellect",
    slideClass: "slide-1",
    imageUrl: "/images/campus_image.png",
    badge: "Premier Technological University of Andhra Pradesh",
    title: "Nurturing Rural Intellect into Global Innovators",
    accentWord: "Rural Intellect",
    subtitle:
      "An immersive 6-year B.Tech program empowering rural youth through cutting-edge technological mastery.",
    paragraphs: [
      "Rajiv Gandhi University of Knowledge Technologies (RGUKT) – RK Valley was established to bring world-class engineering and technological education directly to talented rural youth across Andhra Pradesh.",
      "The integrated 6-year curriculum—comprising a 2-year Pre-University Course (PUC) followed by a 4-year B.Tech degree—combines rigorous foundational sciences with hands-on laboratory research, 1:1 computing, and residential campus mentorship.",
      "With state-of-the-art academic blocks, dedicated research centers, and an active innovation ecosystem, students graduate prepared to lead in global industry, academia, and entrepreneurship.",
    ],
    highlights: [
      "100% residential campus with 1:1 laptop-enabled learning",
      "Integrated 6-year B.Tech program across core & emerging engineering branches",
      "Merit-based rural inclusion model empowering top students from government schools",
    ],
  },
  {
    slug: "google-devfest-2026-inauguration",
    slideClass: "slide-2",
    imageUrl: "/images/devfest-2026-1.jpg",
    badge: "Tech & Innovation",
    title: "Google DevFest 2026 at RGUKT RK Valley",
    accentWord: "DevFest 2026",
    subtitle:
      "Welcoming industry experts and Google Developer speakers to inspire our students in cloud, AI, and modern software engineering.",
    paragraphs: [
      "RGUKT RK Valley hosted Google DevFest 2026, bringing together Google Developer Experts, industry leaders, faculty, and aspiring student developers for a day of technical sessions and hands-on learning.",
      "The inaugural session felicitated distinguished speakers and guests who shared insights on emerging technologies, open-source ecosystems, and building scalable software solutions.",
      "Events like DevFest empower rural engineering students with direct exposure to global developer communities and industry best practices.",
    ],
    highlights: [
      "Keynote talks and technical workshops by Google Developer speakers",
      "Hands-on exposure to AI, cloud computing, and modern web/mobile development",
      "Interactive networking between students, faculty, and industry mentors",
    ],
  },
  {
    slug: "google-devfest-2026-community",
    slideClass: "slide-3",
    imageUrl: "/images/devfest-2026-2.jpg",
    badge: "Developer Community",
    title: "Google DevFest 2026 Organizers & Speakers",
    accentWord: "DevFest 2026",
    subtitle:
      "Faculty coordinators, student organizers, and guest speakers uniting to foster a vibrant coding culture on campus.",
    paragraphs: [
      "The success of Google DevFest 2026 at RGUKT RK Valley was driven by collaborative efforts between the university administration, faculty mentors, and dedicated student developer communities.",
      "Participants engaged in collaborative problem-solving, live coding demonstrations, and career guidance sessions tailored for engineering undergraduates.",
      "The event reinforced RGUKT RK Valley's commitment to cultivating industry-ready software engineers and technology leaders.",
    ],
    highlights: [
      "Student-led developer community engagement and event organization",
      "Collaborative sessions bridging academic learning with industry standards",
      "Strong participation across engineering departments",
    ],
  },
  {
    slug: "gate-jam-2027-orientation",
    slideClass: "slide-4",
    imageUrl: "/images/gate-orientation-2027.jpg",
    badge: "Higher Education & Research",
    title: "GATE & JAM 2027 Orientation Programme",
    accentWord: "GATE & JAM 2027",
    subtitle:
      "Guiding students toward premier postgraduate programs and research opportunities with Prof. Suresh Kumar Rayala (IIT Madras).",
    paragraphs: [
      "RGUKT RK Valley organized a dedicated GATE & JAM 2027 Orientation Programme featuring Prof. Suresh Kumar Rayala from IIT Madras to mentor students aiming for higher studies and research.",
      "The session covered effective preparation strategies, exam patterns, time management, and pathways to M.Tech, M.S., and Ph.D. programs at IITs, IISc, and leading global universities.",
      "Faculty and students actively interacted during the programme, gaining clarity on how to align undergraduate coursework with competitive examination goals.",
    ],
    highlights: [
      "Expert guidance from IIT Madras faculty on GATE & JAM preparation",
      "Roadmap for postgraduate admissions, fellowships, and research careers",
      "Interactive Q&A addressing subject-wise preparation strategies",
    ],
  },
  {
    slug: "upsc-awareness-program",
    slideClass: "slide-5",
    imageUrl: "/images/upsc-awareness.jpg",
    badge: "Civil Services & Leadership",
    title: "UPSC Awareness Program – Sankalp",
    accentWord: "UPSC Awareness",
    subtitle:
      "Empowering RGUKT students to pursue civil services and public leadership through structured mentorship and awareness.",
    paragraphs: [
      "In collaboration with Vishnu IAS Academy, RGUKT RK Valley conducted the UPSC Awareness Program (Sankalp) to introduce students to career opportunities in the Indian Civil Services.",
      "Speakers shared practical insights on the UPSC examination structure, optional subject selection, current affairs preparation, and balancing technical degrees with civil services aspirations.",
      "The initiative reflects the institute's broader mission of nurturing not only top engineers and researchers, but also ethical administrators and nation-builders.",
    ],
    highlights: [
      "Comprehensive orientation on UPSC CSE stages and preparation roadmap",
      "Mentorship and scholarship support through the Sankalp initiative",
      "Encouraging rural youth to aspire for IAS, IPS, and allied civil services",
    ],
  },
];

export function getHeroHighlightBySlug(slug: string): HeroHighlight | undefined {
  return HERO_HIGHLIGHTS.find((h) => h.slug === slug);
}
