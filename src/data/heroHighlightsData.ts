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
    slug: "celebrating-academic-excellence",
    slideClass: "slide-2",
    imageUrl: "/images/44.jpg",
    badge: "A Tradition of Academic Excellence",
    title: "Celebrating Academic Excellence",
    accentWord: "Academic Excellence",
    subtitle:
      "Honoring the resilience and dedication of our graduates as they step into the global professional arena.",
    paragraphs: [
      "The VI Convocation at RGUKT RK Valley celebrated the hard work, perseverance, and scholarly achievements of graduating cohorts across engineering and science disciplines.",
      "University leadership, distinguished guests, faculty mentors, and proud families gathered to confer degrees and recognize gold medalists and top rankers who exemplify academic rigor and ethical leadership.",
      "Graduates of RGUKT RK Valley continue to make their mark at leading multinational technology firms, premier research institutions, civil services, and global universities.",
    ],
    highlights: [
      "Conferral of B.Tech and postgraduate degrees across all engineering departments",
      "Recognition of academic gold medalists and outstanding student researchers",
      "Strong alumni footprint across top global tech companies and premier institutes",
    ],
  },
  {
    slug: "prof-d-raj-reddy",
    slideClass: "slide-3",
    imageUrl: "/images/raja.png",
    badge: "Founding Chancellor",
    title: "Prof. D. Raj Reddy",
    accentWord: "D. Raj Reddy",
    subtitle:
      "Our Founding Chancellor and AI pioneer who laid the foundation for rural empowerment through technology.",
    paragraphs: [
      "Prof. Dabbala Rajagopal Reddy—Turing Award laureate, Padma Bhushan recipient, and pioneering computer scientist at Carnegie Mellon University—envisioned RGUKT as a transformative model for bridging the urban-rural educational divide.",
      "Guided by his vision of 'Learning by Doing' and technology-enabled self-paced mastery, RGUKT campuses were designed to give gifted students from rural backgrounds access to the same tools, mentorship, and academic standards as top global universities.",
      "His enduring legacy continues to inspire every student and faculty member at RGUKT RK Valley to pursue excellence in artificial intelligence, engineering, and socially impactful innovation.",
    ],
    highlights: [
      "ACM A.M. Turing Award laureate and Padma Bhushan awardee",
      "Architect of RGUKT's ICT-driven, student-centric pedagogy",
      "Champion of accessible, high-quality technical education for rural India",
    ],
  },
];

export function getHeroHighlightBySlug(slug: string): HeroHighlight | undefined {
  return HERO_HIGHLIGHTS.find((h) => h.slug === slug);
}
