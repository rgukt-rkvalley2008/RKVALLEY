/**
 * RGUKT RK Valley Official Portal - Structured Data Models & Datasets
 * Rajiv Gandhi University of Knowledge Technologies - RK Valley (Idupulapaya)
 */

export interface LeadershipMember {
  id: string;
  title: string;
  name: string;
  qualifications: string;
  designation: string;
  image: string;
  message: string;
  profile: string;
  extendedProfile?: {
    link?: string;
    contact?: {
      phone?: string;
      fax?: string;
      email?: string;
    };
    peshi?: Array<{
      name: string;
      role: string;
      email: string;
      image?: string;
      profileLink?: string;
    }>;
    address?: string;
  };
}

export interface AdministrativeOfficer {
  role: string;
  name: string;
  email: string;
  phone: string;
}

export interface Department {
  id: string;
  code: string;
  name: string;
  category: "Engineering" | "Sciences" | "Humanities";
  icon: string;
  hod: string;
  hodEmail: string;
  facultyCount: number;
  studentCount: number;
  labsCount: number;
  overview: string;
  labs: string[];
  highlights: string[];
  coverImage?: string;
}

export interface Notice {
  id: string;
  title: string;
  category: "Admissions" | "Academic" | "Examinations" | "Recruitment" | "Tenders" | "Events" | "News";
  date: string;
  urgent: boolean;
  tag: string;
  summary: string;
  pdfName: string;
  size: string;
}

export interface Tender {
  id: string;
  refNo: string;
  title: string;
  category: string;
  publishDate: string;
  closingDate: string;
  emd: string;
  status: "Active" | "Under Evaluation" | "Awarded";
  docUrl: string;
}

export interface Career {
  id: string;
  advtNo: string;
  post: string;
  department: string;
  qualification: string;
  lastDate: string;
  status: "Open" | "Closed";
  type: string;
  formUrl: string;
}

export interface Facility {
  id: string;
  title: string;
  category: "Campus" | "Academic" | "Labs" | "Sports" | "SAC" | "Academics" | "Departments" | "CSE";
  image: string;
  description: string;
  galleryImages?: string[];
}

export interface GradeItem {
  grade: string;
  description: string;
  points: number;
  marksRange: string;
}

export interface FAQItem {
  q: string;
  a: string;
}

export const RGUKT_DATA = {
  university: {
    name: "Rajiv Gandhi University of Knowledge Technologies",
    campus: "RK Valley (Idupulapaya)",
    shortName: "RGUKT RK Valley",
    teluguName: "రాజీవ్ గాంధీ వైజ్ఞానిక సాంకేతిక విశ్వవిద్యాలయం - ఆర్.కె. వ్యాలీ",
    tagline: "Catering to the Educational Needs of Gifted Rural Youth",
    established: "2008 (AP Act 18 of 2008)",
    type: "State University, Govt. of Andhra Pradesh",
    recognition: "UGC 2(f) & 12(B) | AICTE Approved | NAAC Accredited",
    location: "Idupulapaya, Vempalli (M), YSR Kadapa District, Andhra Pradesh - 516330",
    phone: "+91 85602 87834 / +91 85602 87839",
    admissionsPhone: "+91 85602 87840",
    email: "director@rguktrkv.ac.in",
    aoEmail: "ao@rguktrkv.ac.in",
    examEmail: "coe@rguktrkv.ac.in",
    placementEmail: "cdpc@rguktrkv.ac.in",
    workingHours: "Monday – Saturday: 9:00 AM – 5:30 PM",
    stats: {
      studentsEnrolled: "6,500+",
      facultyMembers: "240+",
      departments: "13",
      campusAcres: "330+",
      placementRate: "87.4%",
      highestPackage: "₹28.5 LPA",
      avgPackage: "₹6.8 LPA",
      alumniGlobal: "18,000+"
    }
  },

  leadership: [
    {
      id: "director",
      title: "Director",
      name: "Prof. G. Vijaya Prakash",
      qualifications: "FNASc, FRSC (UK), FInstP (UK)",
      designation: "Director, RGUKT RK Valley Campus",
      image: "/images/campus_director_image.png",
      message: "On lien: Institute Chair Professor and HAG Professor of Physics, IIT Delhi. A pioneer in Nanophotonics with over two decades of contributions in next-generation solar cells, LEDs, and optoelectronic devices.",
      profile: "After joining IIT Delhi in 2005, Prof. G. Vijaya Prakash initiated the new research field, “Nanophotonics”: the study of nanostructures in photonic environment. His research interests span quantum functional materials, nonlinear optics and glass photonics. His extensive and more than two decades long contributions is in the field of Inorganic-Organic hybrid perovskites, witnessed the commercial realization of next-generation solar cells and LEDs. He is one of the few initiators of research on photonic crystals in India, specifically focusing on experimental realization of electron-photon strong coupling and nonlinear device methodologies. He is widely known for nonlinear rare-earth spectroscopy/imaging of specialty glasses and phosphors for optoelectronic devices. Some of his notable research works are in demonstrating optical gain from silicon nanocrystals, shortest confocal laser cavity for atom manipulation and strong coupling, low-cost SERS substrate commercialization. He was instrumental in establishing DST-FIST Ultrafast Optics Lab at IITD. So far, he has guided/guiding more than 25 Ph.Ds and guided more than 40 post graduate students. He was keynote speaker, invited speaker, session chair for many notable international conferences. He holds research grants of more than Rs.65 Cr as PI/Co-PI from different funding agencies, since 2005. His scholarly work is evidenced by more than 240+ scientific journal publications with more than 6825 citations, h-index of 49 and i10-index of 141. His research has been recognized internationally as top 2% world scientists and top 10000 Asia scientists, since 2016. He has been a recipient of several research awards from UKIERI (UK), Royal Society (UK), INFM (Italy) and IIT Delhi (‘High Impact Research Award’), Best Teacher award and KL Chopra Faculty Basic Research Award. He also held several administrative responsibilities such as Professor in-charge of academic facilities, and All- India Organising Chairperson for JAM-2025, GATE -2025 Chairperson and GATE-JAM Vice- Chairperson (2022-23, 2023-24) and professor-in-charge for Institute Timetable for more than 06 years. Currently he is Fellow of National Academy of Sciences (FNASc) India, Fellow of Royal Society of Chemistry (FRSC) UK, Fellow of Institute of Physics (FInstP) UK and Highest Academic Grade (HAG) and Institute Chair Professor, group leader of Nanophotonics research lab. He is the recipient of Basic Research Award ( Prof. KL Chopra Faculty research Award)( 2024-25) and Teaching Excellence Award (2020-21). He has been a long-term visiting faculty, since 2007, at University Southampton and University of Cambridge, UK.",
      extendedProfile: {
        link: "https://nanophotonics.iitd.ac.in/",
        contact: {
          phone: "08588-283603",
          fax: "08588-283602",
          email: "director@rguktrkv.ac.in"
        },
        peshi: [
          {
            name: "Mr. Sake Ramakrishna",
            role: "Personal Assistant (PA) to the Director, Mentor, Department of Information Technology",
            email: "patodirector@rguktrkv.ac.in"
          },
          {
            name: "Mr. SM Basha",
            role: "Public Relational Officer",
            email: "pro@rguktrkv.ac.in"
          }
        ],
        address: "The Director,\nRGUKT-RK Valley, RGUKT-AP,\nAdministrative Block (Oppsite to Dept. of MME),\nIdupulapaya (Vill), Vempally (Mdl),\nYSR Kadapa District,\nAndhra Pradesh - 516 330."
      }
    },
    {
      id: "ao",
      title: "Administrative Officer",
      name: "Dr. Ratna Kumari. Ch",
      qualifications: "Assistant Professor, Department of Computer Science and Engineering | PhD, M.Tech (University of Hyderabad)",
      designation: "Administrative Officer(I/c)",
      image: "/images/leadership/ratna-kumari.jpg",
      message: "Dr. Ratna Kumari. Ch brings extensive academic leadership in Computer Science and Engineering along with rich administrative experience at RGUKT RK Valley.",
      profile: `<p><strong>Assistant Professor</strong> &mdash; Department of Computer Science and Engineering, RGUKT RK Valley.</p>
<p style="margin-top: 0.75rem;">
  <strong>Education:</strong> PhD, M.Tech (University of Hyderabad)<br />
  <strong>Department:</strong> Computer Science and Engineering<br />
  <strong>Email:</strong> <a href="mailto:ratnamala3784@gmail.com" style="color: var(--primary-maroon); text-decoration: none; font-weight: 600;">ratnamala3784@gmail.com</a>
</p>

<h4 style="color: var(--primary-dark); margin-top: 2rem; margin-bottom: 0.75rem; font-size: 1.15rem; font-weight: 700;">Follow Me</h4>
<div style="display: flex; flex-wrap: wrap; gap: 0.75rem; margin-bottom: 1.5rem;">
  <a href="https://scholar.google.co.in/citations?user=SSjzdzgAAAAJ&amp;hl=en" target="_blank" rel="noopener noreferrer" style="display: inline-flex; align-items: center; padding: 0.45rem 0.9rem; border-radius: 8px; background: #fdf2f4; border: 1px solid #fecdd3; color: var(--primary-maroon); font-weight: 600; font-size: 0.88rem; text-decoration: none;">Google Scholar (h-index: 6, Citations: 143)</a>
  <a href="https://www.scopus.com/authid/detail.uri?authorId=57052904000" target="_blank" rel="noopener noreferrer" style="display: inline-flex; align-items: center; padding: 0.45rem 0.9rem; border-radius: 8px; background: #fdf2f4; border: 1px solid #fecdd3; color: var(--primary-maroon); font-weight: 600; font-size: 0.88rem; text-decoration: none;">Scopus Author ID: 57052904000</a>
  <a href="https://dblp.org/pid/190/2210.html" target="_blank" rel="noopener noreferrer" style="display: inline-flex; align-items: center; padding: 0.45rem 0.9rem; border-radius: 8px; background: #fdf2f4; border: 1px solid #fecdd3; color: var(--primary-maroon); font-weight: 600; font-size: 0.88rem; text-decoration: none;">DBLP</a>
</div>

<h4 style="color: var(--primary-dark); margin-top: 2rem; margin-bottom: 0.75rem; font-size: 1.15rem; font-weight: 700;">Education</h4>
<table style="width: 100%; border-collapse: collapse; margin-bottom: 1.5rem; border: 1px solid #e2e8f0; border-radius: 8px; font-size: 0.88rem;">
  <thead style="background: #f8fafc; text-align: left;">
    <tr>
      <th style="width: 14%; padding: 0.55rem 0.75rem; border-bottom: 1px solid #e2e8f0; border-right: 1px solid #e2e8f0;">Year</th>
      <th style="width: 46%; padding: 0.55rem 0.75rem; border-bottom: 1px solid #e2e8f0; border-right: 1px solid #e2e8f0;">Degree</th>
      <th style="width: 40%; padding: 0.55rem 0.75rem; border-bottom: 1px solid #e2e8f0;">Institution</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td style="padding: 0.55rem 0.75rem; border-bottom: 1px solid #e2e8f0; border-right: 1px solid #e2e8f0; vertical-align: top;">2024</td>
      <td style="padding: 0.55rem 0.75rem; border-bottom: 1px solid #e2e8f0; border-right: 1px solid #e2e8f0; vertical-align: top;">Doctor of Philosophy (Ph.D) in Computer Science and Engineering</td>
      <td style="padding: 0.55rem 0.75rem; border-bottom: 1px solid #e2e8f0; vertical-align: top;">JNTUH, Hyderabad</td>
    </tr>
    <tr>
      <td style="padding: 0.55rem 0.75rem; border-bottom: 1px solid #e2e8f0; border-right: 1px solid #e2e8f0; vertical-align: top;">2009</td>
      <td style="padding: 0.55rem 0.75rem; border-bottom: 1px solid #e2e8f0; border-right: 1px solid #e2e8f0; vertical-align: top;">Master of Technology in Computer Science</td>
      <td style="padding: 0.55rem 0.75rem; border-bottom: 1px solid #e2e8f0; vertical-align: top;">University of Hyderabad</td>
    </tr>
    <tr>
      <td style="padding: 0.55rem 0.75rem; border-right: 1px solid #e2e8f0; vertical-align: top;">2005</td>
      <td style="padding: 0.55rem 0.75rem; border-right: 1px solid #e2e8f0; vertical-align: top;">Bachelor of Technology in Computer Science and Information Technology</td>
      <td style="padding: 0.55rem 0.75rem; vertical-align: top;">JNTUH, Hyderabad</td>
    </tr>
  </tbody>
</table>

<h4 style="color: var(--primary-dark); margin-top: 2rem; margin-bottom: 0.75rem; font-size: 1.15rem; font-weight: 700;">Teaching Experience</h4>
<ul style="list-style-type: disc; margin-left: 1.5rem; margin-bottom: 1.5rem;">
  <li style="margin-bottom: 0.5rem;">Currently working as Assistant Professor in the Department of Computer Science and Engineering, RGUKT RK Valley since Jul 2016</li>
  <li style="margin-bottom: 0.5rem;">Assistant Professor (Regular) in Department of Computer Science and Engineering, UCEK, JNTUK, Kakinada from Jan 2013 to Jul 2016</li>
  <li style="margin-bottom: 0.5rem;">Lecturer in the Department of Computer Science and Engineering, RGUKT RK Valley from Nov 2010 to Jan 2013</li>
</ul>

<h4 style="color: var(--primary-dark); margin-top: 2rem; margin-bottom: 0.75rem; font-size: 1.15rem; font-weight: 700;">Details of Journal Publications</h4>
<ul style="list-style-type: disc; margin-left: 1.5rem; margin-bottom: 1.5rem;">
  <li style="margin-bottom: 0.5rem;">HydroTransNet: A Transformer-Based Model for Enhanced Water Quality Prediction, <em>Mathematical Modelling of Engineering Problems</em>, 12(4), 2025 [Scopus]</li>
  <li style="margin-bottom: 0.5rem;">Model for Fake News Detection Using AI Technique, <em>International Journal of Safety and Security Engineering</em>, 2023, 13(1), pp. 121-128 [Scopus]</li>
  <li style="margin-bottom: 0.5rem;">Resource Based Attacks Security Using RPL Protocol in Internet of Things, <em>Ingenierie des Systemes d'Information</em>, 2022, 27(1), pp. 165-170 [Scopus]</li>
  <li style="margin-bottom: 0.5rem;">An Effective Optimization of Time and Cost Estimation for Prefabrication Construction Management Using Artificial Neural Networks, <em>Revue d'Intelligence Artificielle</em>, 2022, 36(1), pp. 115-123 [Scopus]</li>
  <li style="margin-bottom: 0.5rem;">Towards the Construction of Reed-Muller Code Based Symmetric Key FHE, <em>Ingenierie des Systemes d'Information</em>, 2021, 26(6), pp. 585-590 [Scopus]</li>
  <li style="margin-bottom: 0.5rem;">Hybrid approach for detection of objects from images using fisher vector and PSO based CNN, <em>Ingenierie des Systemes d'Information</em>, 2021, 26(5), pp. 483-489</li>
  <li style="margin-bottom: 0.5rem;">A modified symmetric key fully homomorphic encryption scheme based on Read-Muller Code, <em>Baghdad Science</em>, 2021, 18, pp. 899-906 [Scopus]</li>
  <li style="margin-bottom: 0.5rem;">A novel fast searching algorithm based on least square regression, <em>Revue d'Intelligence Artificielle</em>, 2021, 35(1), pp. 93-98 [Scopus]</li>
  <li style="margin-bottom: 0.5rem;">Additively LWE Based Homomorphic Encryption for Compact Devices with Enhanced Security, <em>Int. J. Netw. Secur.</em>, 21(3): 378-383 (2019) [DBLP]</li>
  <li style="margin-bottom: 0.5rem;">Word Reordering using Rule Based Parser in Machine Translation, <em>International Journal of Advanced Research in Computer Science</em>, Volume 6, No. 3, May 2015 (Special Issue), ISSN No. 0976-5697 [UGC Referred]</li>
  <li style="margin-bottom: 0.5rem;">Confidential Data Aggregation in Wireless Sensor Networks Using Coding Theory, <em>International Journal on Recent and Innovation Trends in Computing and Communication</em>, ISSN: 2321-8169, Volume: 4 Issue: 9, pp. 84-85</li>
  <li style="margin-bottom: 0.5rem;">Adoption of cloud computing in education and learning, <em>International Journal of Advanced Research in Computer and Communication Engineering</em>, 2.10 (2013): 4160-4163</li>
</ul>

<h4 style="color: var(--primary-dark); margin-top: 2rem; margin-bottom: 0.75rem; font-size: 1.15rem; font-weight: 700;">Details of Conference Publications</h4>
<ul style="list-style-type: disc; margin-left: 1.5rem; margin-bottom: 1.5rem;">
  <li style="margin-bottom: 0.5rem;">Deep Learning-based Segmentation and Computer Vision-based Ultrasound Imagery Techniques, <em>Fifth International Conference on Electrical, Computer and Communication Technologies (ICECCT)</em>, 1-4, 2023 [Scopus]</li>
  <li style="margin-bottom: 0.5rem;">A Smart Recommendation System for Medicine using Intelligent NLP Techniques, <em>International Conference on Automation, Computing and Renewable Systems (ICACRS 2022)</em> - Proceedings, 2022, pp. 1081-1084, IEEE [Scopus]</li>
  <li style="margin-bottom: 0.5rem;">Homomorphic Encryption: Review and Applications, <em>Lecture Notes on Data Engineering and Communications Technologies</em>, Springer, 2020, 37, pp. 273-281 [Scopus]</li>
  <li style="margin-bottom: 0.5rem;">Reed-Muller Code Based Symmetric Key Fully Homomorphic Encryption Scheme, <em>International Conference in Information Systems Security (ICISS)</em>, Springer, 2016: 499-508</li>
  <li style="margin-bottom: 0.5rem;">A novel compression technique for DNA sequence compaction, <em>IEEE Xplore</em>, 2017, pp. 1351-1354, 7955660</li>
  <li style="margin-bottom: 0.5rem;">Secure Image processing using LWE based Homomorphic encryption, <em>2015 IEEE International Conference on Electrical, Computer and Communication Technologies (ICECCT)</em></li>
  <li style="margin-bottom: 0.5rem;">Proficient LWE-based encryption using CAN compression algorithm, <em>2015 Conference on Power, Control, Communication and Computational Technologies for Sustainable Growth (PCCCTSG)</em>, IEEE, 2015, pp. 304-307, doi: 10.1109/PCCCTSG.2015.7503951</li>
  <li style="margin-bottom: 0.5rem;">An efficient LWE-based additively homomorphic encryption with shorter public keys, <em>Progress in Intelligent Computing Techniques: Theory, Practice, and Applications: Proceedings of ICACNI 2016</em>, Volume 2, Springer Singapore, 2018</li>
</ul>

<h4 style="color: var(--primary-dark); margin-top: 2rem; margin-bottom: 0.75rem; font-size: 1.15rem; font-weight: 700;">Research Guidance</h4>
<ul style="list-style-type: disc; margin-left: 1.5rem; margin-bottom: 1.5rem;">
  <li>Guiding 2 PhD Scholars (1 Full Time and 1 Part Time)</li>
</ul>

<h4 style="color: var(--primary-dark); margin-top: 2rem; margin-bottom: 0.75rem; font-size: 1.15rem; font-weight: 700;">Funded Projects Handled</h4>
<ul style="list-style-type: disc; margin-left: 1.5rem; margin-bottom: 1.5rem;">
  <li style="margin-bottom: 0.5rem;">Establishment of IDEA Lab, RGUKT RK Valley funded by AICTE &ndash; 90 Lakhs</li>
  <li style="margin-bottom: 0.5rem;">RGUKT Innovative Project - Development of Campus maintenance system funded by RGUKT in 2022, 0.6 Lakhs</li>
</ul>

<h4 style="color: var(--primary-dark); margin-top: 2rem; margin-bottom: 0.75rem; font-size: 1.15rem; font-weight: 700;">Administrative Responsibilities</h4>
<ul style="list-style-type: disc; margin-left: 1.5rem; margin-bottom: 1.5rem;">
  <li style="margin-bottom: 0.4rem;">BoS Chair Person for curriculum revision of B.Tech Computer Science and Engineering, RGUKT, 2025</li>
  <li style="margin-bottom: 0.4rem;">Head of the Department of Computer Science and Engineering, RGUKT, RK Valley &ndash; May 2025 to till date</li>
  <li style="margin-bottom: 0.4rem;">Research &amp; Development Coordinator, RGUKT RK Valley &ndash; Dec 2024 to till date</li>
  <li style="margin-bottom: 0.4rem;">Co-Coordinator, AICTE &ndash; IDEA Lab, RGUKT, RK Valley, Feb 2024 to till date</li>
  <li style="margin-bottom: 0.4rem;">Dean of Academics, RGUKT RK Valley - May 2022 to Oct 2024</li>
  <li style="margin-bottom: 0.4rem;">Admission Convenor - 2024, RGUKT RKV and Ongole campus 6 Years Integrated B.Tech Course</li>
  <li style="margin-bottom: 0.4rem;">BoS Member for curriculum revision of B.Tech Computer Science and Engineering and Information Technology (PUC) RGUKT, 2020</li>
  <li style="margin-bottom: 0.4rem;">BoS Member for curriculum revision of B.Tech Computer Science and Engineering and Information Technology (PUC) RGUKT, 2023</li>
  <li style="margin-bottom: 0.4rem;">BoS Member for curriculum development of M.Tech in Artificial Intelligence and Machine Learning, RGUKT, 2021</li>
  <li style="margin-bottom: 0.4rem;">Dean of Student Welfare, RGUKT RK Valley - Sep 2016 to Aug 2018</li>
  <li style="margin-bottom: 0.4rem;">Administrative Officer, RGUKT RK Valley - Aug 2018 to Nov 2019</li>
  <li style="margin-bottom: 0.4rem;">Head of the Department of Computer Science and Engineering, RGUKT, RK Valley, Aug 2021 to May 2022</li>
  <li style="margin-bottom: 0.4rem;">NSS Program Officer, RGUKT RK Valley</li>
  <li style="margin-bottom: 0.4rem;">Head of the Department of Computer Science and Engineering, RGUKT, RK Valley - Nov 2010 to Jan 2013</li>
  <li style="margin-bottom: 0.4rem;">IT Infra Coordinator, RGUKT, RK Valley - Dec 2010 to Jan 2013</li>
  <li style="margin-bottom: 0.4rem;">Admission Convenor - 2022, RGUKT RKV and Ongole campus 6 Years Integrated B.Tech Course</li>
  <li style="margin-bottom: 0.4rem;">Admission Convenor - 2023, RGUKT RKV and Ongole campus 6 Years Integrated B.Tech Course</li>
</ul>

<h4 style="color: var(--primary-dark); margin-top: 2rem; margin-bottom: 0.75rem; font-size: 1.15rem; font-weight: 700;">Achievements / Awards</h4>
<ul style="list-style-type: disc; margin-left: 1.5rem; margin-bottom: 1.5rem;">
  <li style="margin-bottom: 0.4rem;">Received Savitri Bhai Phule National best teacher award - 2025, SPLTO, Andhra Pradesh</li>
  <li style="margin-bottom: 0.4rem;">Received the Mahila Dhatri Puraskar 2025 on the occasion of Women's Day 2025, awarded by the Vivekananda Foundation, Kadapa District</li>
  <li style="margin-bottom: 0.4rem;"><a href="https://nptel.ac.in/localchapter/lcstars/2258/sem224" target="_blank" rel="noopener noreferrer" style="color: var(--primary-maroon); text-decoration: underline; font-weight: 600;">NPTEL Discipline Star in Jul-Dec 2024</a></li>
  <li style="margin-bottom: 0.4rem;">UGC NET Qualified in Computer Science</li>
  <li style="margin-bottom: 0.4rem;">Qualified GATE 2012 in Computer Science and Engineering</li>
  <li style="margin-bottom: 0.4rem;">Qualified GATE 2007 in Information Technology</li>
  <li style="margin-bottom: 0.4rem;">AP SET - 2012 Qualified in Computer Science</li>
  <li style="margin-bottom: 0.4rem;">Best M.Tech Project award by University of Hyderabad</li>
</ul>

<h4 style="color: var(--primary-dark); margin-top: 2rem; margin-bottom: 0.75rem; font-size: 1.15rem; font-weight: 700;">Courses Taught</h4>
<ul style="list-style-type: disc; margin-left: 1.5rem; margin-bottom: 1.5rem;">
  <li>Artificial Intelligence and Neural Networks (PG M.Tech - AIML)</li>
  <li>Cryptography and Network Security</li>
  <li>Computer Organization and Architecture</li>
  <li>Advanced Data Structures (to PG M.Tech - AIML)</li>
  <li>Natural Language Processing (to PG M.Tech - AIML)</li>
  <li>Computer Vision (to PG M.Tech - AIML)</li>
  <li>Database Management Systems</li>
  <li>Data Structures</li>
  <li>Formal Languages and Automata Theory</li>
  <li>Operating Systems</li>
  <li>Advanced Data Structures and Algorithms (to PG M.Tech - Computer Science in JNTUK)</li>
  <li>Advanced Data Structures and Algorithms (to PG M.Tech - Information Technology in JNTUK)</li>
  <li>Mobile Computing (to PG M.Tech - Information Technology in JNTUK)</li>
  <li>Mobile Computing (to PG MCA in JNTUK)</li>
  <li>Digital Image Processing</li>
</ul>

<h4 style="color: var(--primary-dark); margin-top: 2rem; margin-bottom: 0.75rem; font-size: 1.15rem; font-weight: 700;">Professional Developmental Activities</h4>
<ul style="list-style-type: disc; margin-left: 1.5rem; margin-bottom: 1.5rem;">
  <li style="margin-bottom: 0.4rem;">ATAL AICTE IDEA LAB, Basic Faculty Development Program (FDP), 29th April - 3rd May 2025 at Visvesvaraya Technological University, Center for Post Graduation Studies, Muddenahalli, Chikballapur District, Karnataka</li>
  <li style="margin-bottom: 0.4rem;">FDP: 12-Week NPTEL Online Course Deep Learning for Natural Language Processing Analysis, IIT Madras, in 2025</li>
  <li style="margin-bottom: 0.4rem;">FDP: 12-Week NPTEL Online Course on Introduction to Algorithms and Analysis, IIT Madras, in 2024</li>
  <li style="margin-bottom: 0.4rem;">FDP: 12-Week NPTEL Online Course on Machine Learning, IIT Kharagpur, in 2023</li>
  <li style="margin-bottom: 0.4rem;">FDP: 12-Week NPTEL Online Course on Computer Organization and Architecture, IIT Kharagpur, in 2020</li>
  <li style="margin-bottom: 0.4rem;">ATAL - Online FDP on Data Science, conducted by UCEK, JNTUK, in 2020</li>
  <li style="margin-bottom: 0.4rem;">2-Week Refresher Course on Internet of Things, JNTUH, in 2020</li>
  <li style="margin-bottom: 0.4rem;">2-Week Faculty Development Program, Dy Patil College of Engg. &amp; Tech, Kolhapur, in 2020</li>
  <li style="margin-bottom: 0.4rem;">1-Week International FDP on ICT tools, in 2020</li>
  <li style="margin-bottom: 0.4rem;">1-Week FDP on LATEX training program, Sanjay Ghodawat University and IIT Bombay, in 2020</li>
  <li style="margin-bottom: 0.4rem;">2-Week Faculty Development Program, Teaching Learning Centre, University of Delhi, 2020</li>
  <li style="margin-bottom: 0.4rem;">FDP: 12-Week NPTEL Online Course on Cryptography and Network Security, IIT Kharagpur, in 2019</li>
  <li style="margin-bottom: 0.4rem;">FDP: 12-Week NPTEL Online Course on Problem Solving through C, IIT Kharagpur, in 2019</li>
  <li style="margin-bottom: 0.4rem;">Attended Springer International Conference on Information Systems Security - 2014 (ICISS-2014) at IDBRT, Hyderabad in 2014</li>
  <li style="margin-bottom: 0.4rem;">Presented a paper in Springer International Conference on Information Systems Security - 2016 (ICISS-2016), Springer, at MIT, Jaipur</li>
  <li style="margin-bottom: 0.4rem;">Presented a paper in Springer International Conference on Advances in Data Science and Management: Proceedings of ICDSM 2019, Springer, Gandhi Institute for Education and Technology, Bhubaneswar</li>
  <li style="margin-bottom: 0.4rem;">Presented a paper in IEEE International Conference on Signal Processing, Communication, Power, and Embedded System (SCOPES) 2016, Odisha</li>
  <li style="margin-bottom: 0.4rem;">Presented a paper in Springer International Conference on Progress in Intelligent Computing Techniques: Theory, Practice, and Applications: Proceedings of ICACNI, 2016, NIT, Rourkela, Odisha</li>
  <li style="margin-bottom: 0.4rem;">Presented a paper in IEEE International Conference on Electrical, Computer and Communication Technologies (ICECCT), 2016, Coimbatore</li>
</ul>

<h4 style="color: var(--primary-dark); margin-top: 2rem; margin-bottom: 0.75rem; font-size: 1.15rem; font-weight: 700;">Research Interests</h4>
<ul style="list-style-type: disc; margin-left: 1.5rem; margin-bottom: 1.5rem;">
  <li>Quantum Computing</li>
  <li>Information Security and Privacy</li>
  <li>Machine Learning and Computer Vision</li>
</ul>

<h4 style="color: var(--primary-dark); margin-top: 2rem; margin-bottom: 0.75rem; font-size: 1.15rem; font-weight: 700;">Books Published</h4>
<ul style="list-style-type: disc; margin-left: 1.5rem; margin-bottom: 1.5rem;">
  <li style="margin-bottom: 0.5rem;">A Comprehensive Concepts of Computer Networks and Network Security &mdash; <a href="https://amzn.eu/d/3I3VKeH" target="_blank" rel="noopener noreferrer" style="color: var(--primary-maroon); text-decoration: underline; font-weight: 600;">https://amzn.eu/d/3I3VKeH</a></li>
  <li style="margin-bottom: 0.5rem;">Introduction to Image Processing - A Complete Guide for Beginners &mdash; <a href="https://amzn.eu/d/g4kpaXy" target="_blank" rel="noopener noreferrer" style="color: var(--primary-maroon); text-decoration: underline; font-weight: 600;">https://amzn.eu/d/g4kpaXy</a></li>
</ul>`,
      extendedProfile: {
        link: "",
        contact: {
          phone: "08588-283687",
          email: "ratnamala3784@gmail.com"
        },
        peshi: [
          {
            name: "Mr. Subbanarasaiah",
            role: "Assistant Coordinator, Mentor in IT (Phone: 08588-283687)",
            email: "patoao@rguktrkv.ac.in"
          }
        ],
        address: "The Administrative Officer,\nIIIT-RK Valley, RGUKT-AP,\nAcademic Block - 2, Ground Floor,\nIdupulapaya (Vill), Vempally (Mdl),\nYSR Kadapa District,\nAndhra Pradesh - 516 330."
      }
    },
    {
      id: "coe",
      title: "Controller of Examinations",
      name: "Dr. Y Arun Kumar Reddy",
      qualifications: "Assistant Professor in dept.of Electronics and Communication Engg",
      designation: "Controller of Examinations",
      image: "/images/arun_kumar.jpg",
      message: "",
      profile: "",
      extendedProfile: {
        link: "",
        contact: {
          phone: "08588-283682",
          fax: "",
          email: "coe@rguktrkv.ac.in"
        },
        peshi: [
          {
            name: "Mr. H Seshagiri Rao",
            role: "Associate Controller of Examinations, Assistant Professor in the dept.of Chemistry",
            email: "ace@rguktrkv.ac.in",
            image: "/images/seshagiri_rao.jpg"
          },
          {
            name: "Mr. J. Bhanumurthy",
            role: "Associate Controller of Examinations, Mentor in Matematics",
            email: "acoe@rguktrkv.ac.in",
            image: "/images/bhanumurthy.jpg"
          }
        ]
      }
    },
    {
      id: "fo",
      title: "Finance Officer (i/c)",
      name: "Dr. G. Ramesh",
      qualifications: "Assistant Professor in Metallurgical and Materials Engg",
      designation: "Finance Officer (i/c)",
      image: "/images/Dr_G_Ramesh.jpg",
      message: "",
      profile: "Update Soon.....",
      extendedProfile: {
        contact: {
          phone: "08588-283681",
          email: "fo@rguktrkv.ac.in"
        },
        address: "The Finance Officer,\nIIIT-RK Valley, RGUKT-AP\nAcademic Block - 1, Ground Floor,\nIdupulapaya (Vill), Vempally (Mdl),\nYSR Kadapa District,\nAndhra Pradesh -516 330."
      }
    },
    {
      id: "establishment",
      title: "Establishment Section",
      name: "Establishment Section",
      qualifications: "Central Administration",
      designation: "Establishment Section",
      image: "/images/campus-image.png",
      message: "The Establishment Section of RK Valley Institute, Rajiv Gandhi University of Knowledge Technologies, plays a pivotal role in managing and administering all service-related matters of employees.",
      profile: `<p>The Establishment Section of RK Valley Institute, Rajiv Gandhi University of Knowledge Technologies, plays a pivotal role in managing and administering all service-related matters of employees. The section ensures smooth functioning of personnel administration in accordance with Government rules and University policies.</p>
<h4 style="color: var(--primary-dark); margin-top: 2rem; margin-bottom: 0.75rem; font-size: 1.15rem; font-weight: 700;">Functions &amp; Responsibilities</h4>
<p style="margin-bottom: 0.5rem;">The Establishment Section is responsible for:</p>
<ul style="list-style-type: disc; margin-left: 1.5rem; margin-bottom: 1.5rem;">
  <li>Maintenance of service records of all Regular and Contract Employees</li>
  <li>Processing of appointments, joining reports, and probation declarations</li>
  <li>Handling promotions, transfers, and deputations</li>
  <li>Processing leave records and maintaining attendance systems</li>
  <li>Preparation and verification of pay fixation, increments, and service benefits</li>
  <li>Implementation of Government Orders (GOs) and University regulations</li>
  <li>Processing of retirement benefits, resignations, and relieving formalities</li>
  <li>Coordination with Finance, Academic, and Administrative Sections</li>
</ul>
<h4 style="color: var(--primary-dark); margin-top: 2rem; margin-bottom: 0.75rem; font-size: 1.15rem; font-weight: 700;">Key Services</h4>
<ul style="list-style-type: disc; margin-left: 1.5rem; margin-bottom: 1.5rem;">
  <li><strong>e-Samarth (Employee Leave Management System)</strong>: Leave Application &amp; Approval, Employee Data &amp; Profile Management, Biometric Attendance Integration, and Online Approval Workflow (HOD / Administration)</li>
  <li>Employee Data Management</li>
  <li>Leave Management &amp; Attendance Monitoring</li>
  <li>Service Register Maintenance</li>
  <li>Issue of No-Due Certificates &amp; Service Certificates</li>
  <li>Redressal of Employee Grievances related to service matters</li>
</ul>`,
      extendedProfile: {
        contact: {},
        peshi: [
          {
            name: "Dr. A. Job Roger Binny",
            role: "Coordinator, Mentor Department of Biology (Phone: 08588-283687)",
            email: "ebs@rguktrkv.ac.in",
            image: "/images/Dr_A_Job_Roger_Binny.jpg",
            profileLink: "/departments/bio/faculty/fac-dr-roger-binny"
          },
          {
            name: "Mr. A. V. Durga Kishore Reddy",
            role: "Additional Coordinator, Mentor Department of Chemistry (Phone: 08588-283687)",
            email: "ebs@rguktrkv.ac.in",
            image: "/images/Mr_A_V_Durga_Kishore_Reddy.jpg",
            profileLink: "/departments/ce/faculty/fac-durga-kishore"
          },
          {
            name: "Mr. K Ravidranatha Reddy",
            role: "Assistant Coordinator, Mentor Department of IT (Phone: 08588-283687)",
            email: "ebsoffice@rguktrkv.ac.in",
            image: "/images/Mr_K_Ravidranatha_Reddy.jpg"
          }
        ]
      }
    },
    {
      id: "doa",
      title: "Dean of Academics",
      name: "Dr. S. Mahaboob Jilani",
      qualifications: "",
      designation: "Dean of Academics",
      image: "/images/leadership/dean-academics.jpg",
      message: "",
      profile: `<h4 style="color: var(--primary-dark); margin-top: 1.5rem; margin-bottom: 0.75rem; font-size: 1.15rem; font-weight: 700;">Education</h4>
<ul style="list-style-type: disc; margin-left: 1.5rem; margin-bottom: 1.5rem;">
  <li style="margin-bottom: 0.5rem;">Masters of Technology in Hydraulic and Water Resources Engineering from IIT Kharagpur (2008-10).</li>
  <li style="margin-bottom: 0.5rem;">Bachelor of Technology in Agricultural Engineering from K.K.Wagh College of Agricultural Engg, Nasik (2004-08).</li>
</ul>
<h4 style="color: var(--primary-dark); margin-top: 1.5rem; margin-bottom: 0.75rem; font-size: 1.15rem; font-weight: 700;">Teaching Experience</h4>
<ul style="list-style-type: disc; margin-left: 1.5rem; margin-bottom: 1.5rem;">
  <li style="margin-bottom: 0.5rem;">Working as Assistant Professor in Department of Civil Engineering at IIIT R K Valley, RGUKT from 15th Feb 2016 to till date.</li>
  <li style="margin-bottom: 0.5rem;">Worked as Assistant Professor in Department of Civil Engineering at Rajiv Gandhi University of Knowledge Technology, IIIT RK valley (16/06/2010 to 14-07-2016).</li>
  <li style="margin-bottom: 0.5rem;">Successfully taught subjects like Engineering Mechanics, Engineering Drawing, Water Resource Engineering, Hydraulic Engineering, Fluid Mechanics, Surveying &amp; Leveling and Mechanics of Solids.</li>
</ul>
<p style="margin-top: 1.5rem;"><a href="/departments/ce/faculty/fac-daundkar-ramesh-kailas" style="color: var(--primary-maroon); font-weight: bold; text-decoration: underline;">Click here for profile ...</a></p>`,
      extendedProfile: {
        contact: {
          phone: "08588-283683",
          email: "da@rguktrkv.ac.in"
        },
        peshi: [
          {
            name: "Mr. K.S. Khaja Hussain",
            role: "Associate Dean, Assistant Professor in the dept. of EEE",
            email: "ada@rguktrkv.ac.in",
            image: "/images/leadership/khaja-hussain.jpeg"
          },
          {
            name: "Dr. Bukke Eswara Naik",
            role: "Associate Dean (PUC), Mentor in the dept. of Chemistry",
            email: "adapuc@rguktrkv.ac.in",
            image: "/images/Dr_Bukke_Eswara_Naik.jpg",
            profileLink: "/departments/chem/faculty/fac-bukke-eswara-naik"
          },
          {
            name: "Dr. B Tilak",
            role: "Associate Dean (PUC), Assistant Professor in the dept. of EEE",
            email: "adapuc1@rguktrkv.ac.in"
          }
        ]
      }
    },
    {
      id: "dosw",
      title: "Dean of Students Welfare",
      name: "Mr. G. Venkatesh",
      qualifications: "Assistant Professor in Civil Engineering",
      designation: "Dean of Students Welfare",
      image: "/images/Mr._G._Venkatesh.jpg",
      message: "",
      profile: `<p>The Dean of Students Welfare acts as a guide, mentor, and problem solver for the students. The office primarily handles student accommodation, discipline, cultural activities, and general well-being on campus.</p>
<h4 style="color: var(--primary-dark); margin-top: 1.5rem; margin-bottom: 0.75rem; font-size: 1.15rem; font-weight: 700;">Hostel Administration</h4>
<p style="margin-bottom: 1.5rem;">The Students' Welfare Office manages both Boys and Girls hostels, ensuring a safe, hygienic, and conducive environment for academic pursuits. Wardens and caretakers are appointed for each block to address student needs round the clock.</p>`,
      extendedProfile: {
        contact: {
          phone: "08588-283654",
          email: "dsw@rguktrkv.ac.in"
        },
        address: "The Dean, Students' Welfare, G007, Ground Floor, Academic Block - 1, IIIT-RK Valley, RGUKT-AP, Idupulapaya (Vill), Vempally (Mdl), YSR Kadapa District, Andhra Pradesh -516 330.",
        peshi: [
          {
            name: "Mr. M. Imran",
            role: "Assistant Coordinator, Mentor in the dept. of IT, Boys Hostels, Warden for Penna Hostel",
            image: "/images/Mr._M._Imran.jpg"
          },
          {
            name: "Dr. K. Ramu",
            role: "Warden (North Block), Mentor in Telugu",
            email: "k.ramu@rguktrkv.ac.in",
            image: "/images/ramu.jpg"
          },
          {
            name: "Mr. B. Ramesh",
            role: "Warden (South Block), Mentor in IT, Warden for Papagni Hostel",
            email: "bramesh@rguktrkv.ac.in",
            image: "/images/Mr._B._Ramesh.jpg"
          },
          {
            name: "Dr. Balagovind Tiwari",
            role: "Warden (North Block), Assistant Professor in Physics",
            email: "balagovindtiwari@rguktrkv.ac.in",
            image: "/images/2102710.jpg"
          },
          {
            name: "Dr. D. Konappa",
            role: "Warden (South Block), Assistant Librarian, Warden for Rho & Theta Hostel (OLD Campus)",
            email: "drkonappa@rguktrkv.ac.in",
            image: "/images/2137302.jpg"
          },
          {
            name: "Mr. K. Pavan Kumar Reddy",
            role: "Warden, Mentor in Mathematics, Girls Hostels, Warden for Kundu Hostel, Warden for Chitravati Hostel",
            email: "kpavankumarreddy@rguktrkv.ac.in",
            image: "/images/2082405.jpg"
          },
          {
            name: "Mrs. Vimala Persis",
            role: "Warden",
            email: "warden@rguktrkv.ac.in"
          },
          {
            name: "Mrs. Sreelakshmi",
            role: "Music (Vocal) Trainer, Warden for Alpha and Beta Hostel (OLD Campus), Warden for Gama Hostel (OLD Campus)"
          },
          {
            name: "Ms. S. Sreedevi",
            role: "Warden, Mentor in IT",
            email: "s.sridevi@rguktrkv.ac.in",
            image: "/images/2098031.jpg"
          },
          {
            name: "Dr. T. Suvarna",
            role: "Warden, Mentor in Biology, Warden for Delta Hostel (OLD Campus)",
            email: "t.suvarna@rguktrkv.ac.in",
            image: "/images/2091106.jpg"
          },
          {
            name: "Dr. Suda Ankamma",
            role: "Warden, Assistant Professor"
          }
        ]
      }
    }
  ] as LeadershipMember[],

  administration: [
    { role: "Director", name: "Prof. G. Vijaya Prakash", email: "director@rguktrkv.ac.in", phone: "08588-283603" },
    { role: "Administrative Officer (AO)", name: "Sri B. Venkata Rami Reddy", email: "ao@rguktrkv.ac.in", phone: "08560-287839" },
    { role: "Dean of Academics", name: "Dr. S. Mahaboob Jilani", email: "da@rguktrkv.ac.in", phone: "08588-283683" },
    { role: "Dean of Student Welfare (DSW)", name: "Dr. V. Rajesh", email: "dsw@rguktrkv.ac.in", phone: "08560-287842" },
    { role: "Dean of Research & Development", name: "Dr. K. Ramanjaneyulu", email: "dean.rnd@rguktrkv.ac.in", phone: "08560-287843" },
    { role: "Finance Officer (i/c)", name: "Dr. G. Ramesh", email: "fo@rguktrkv.ac.in", phone: "08588-283681" },
    { role: "Controller of Examinations (COE)", name: "Dr. P. Chandra Sekhar", email: "coe@rguktrkv.ac.in", phone: "08560-287845" },
    { role: "Career Development & Placement Officer", name: "Dr. T. Suresh Kumar", email: "cdpc@rguktrkv.ac.in", phone: "08560-287846" },
    { role: "Coordinator, IQAC", name: "Dr. N. Siva Prasad", email: "iqac@rguktrkv.ac.in", phone: "08560-287847" },
    { role: "Chief Warden (Boys)", name: "Dr. M. Venkatesh", email: "warden.boys@rguktrkv.ac.in", phone: "08560-287848" },
    { role: "Chief Warden (Girls)", name: "Dr. G. Lakshmi Prasanna", email: "warden.girls@rguktrkv.ac.in", phone: "08560-287849" },
    { role: "Chief Security Officer", name: "Sri R. K. V. Sharma", email: "security@rguktrkv.ac.in", phone: "08560-287850" }
  ] as AdministrativeOfficer[],

  departments: [
    {
      id: "aiml",
      code: "AI&ML",
      name: "Artificial Intelligence and Machine Learning",
      category: "Engineering",
      icon: "cpu",
      hod: "Dr. K. Eswara Rao, Ph.D.",
      hodEmail: "hod.aiml@rguktrkv.ac.in",
      facultyCount: 18,
      studentCount: 360,
      labsCount: 5,
      overview: "Specializing in Deep Learning, Generative AI, Computer Vision, and autonomous computing systems.",
      labs: [
        "Advanced Deep Learning & Neural Computing Lab",
        "Generative AI & Large Language Models (LLM) Studio",
        "Computer Vision & Pattern Recognition Lab",
        "Autonomous Systems & Robotics Studio",
        "Data Science & Predictive Modeling Center"
      ],
      highlights: [
        "NVIDIA GPU Supercomputing Cluster for AI Research",
        "Funded projects in AI for Smart Agriculture & Healthcare",
        "Active student collaborations with leading tech research labs"
      ]
    },
    {
      id: "che",
      code: "CHE",
      name: "Chemical Engineering",
      category: "Engineering",
      icon: "flask",
      hod: "Dr. N. Chandra Sekhar, Ph.D.",
      hodEmail: "hod.che@rguktrkv.ac.in",
      facultyCount: 16,
      studentCount: 380,
      labsCount: 5,
      overview: "Specializing in Process Engineering, Nanotechnology, Reaction Kinetics, and Industrial Separation.",
      labs: [
        "Chemical Reaction Engineering (CRE) Lab",
        "Mass Transfer Operations (MTO) Lab",
        "Heat Transfer Operations & Furnace Lab",
        "Process Dynamics & Instrumentation Control Lab",
        "Effluent Treatment & Membrane Technology Lab"
      ],
      highlights: ["Campus pilot plant for bio-diesel extraction", "Placements in Pharma, Petrochem, and Process industries", "IIChE Student Chapter active activities"]
    },
    {
      id: "ce",
      code: "CE",
      name: "Civil Engineering",
      category: "Engineering",
      icon: "home",
      hod: "Dr. S. K. Mahaboob Basha, Ph.D.",
      hodEmail: "hod.ce@rguktrkv.ac.in",
      facultyCount: 22,
      studentCount: 600,
      labsCount: 6,
      overview: "Focusing on Structural Design, Geotechnical Engineering, GIS Surveying, and Smart Infrastructure.",
      labs: [
        "Structural Engineering & Concrete Technology Lab",
        "Geotechnical & Soil Mechanics Testing Center",
        "Geographic Information Systems (GIS) & Total Station Lab",
        "Environmental Engineering & Water Quality Lab",
        "Transportation Engineering & Highway Materials Lab",
        "Hydraulics & Water Resources Engineering Lab"
      ],
      highlights: ["State Government Infrastructure Consultancy Partner", "Hands-on Total Station & Drone Surveying Modules", "Green Building Design Specialization"]
    },
    {
      id: "cse",
      code: "CSE",
      name: "Computer Science and Engineering",
      category: "Engineering",
      icon: "code",
      hod: "Dr. B. Ramanjaneyulu, Ph.D.",
      hodEmail: "hod.cse@rguktrkv.ac.in",
      facultyCount: 38,
      studentCount: 960,
      labsCount: 8,
      coverImage: "/images/cse_final.png",
      overview: "Imparting cutting-edge education in AI/ML, Cloud Computing, Cyber Security, and Software Systems.",
      labs: [
        "Advanced AI & Deep Learning Laboratory",
        "Data Analytics & Cloud Infrastructure Lab",
        "Cyber Security & Cryptography Center",
        "Full-Stack Web & Mobile App Development Lab",
        "Database Systems & Data Warehousing Lab",
        "Operating Systems & Distributed Computing Lab",
        "Software Engineering & Testing Lab",
        "IoT & Embedded Systems Prototyping Lab"
      ],
      highlights: ["96% Placement in Top Tier Product & IT firms", "Active ACM and CSI Student Chapters", "NVIDIA Deep Learning Institute Academic Partner"]
    },
    {
      id: "eee",
      code: "EEE",
      name: "Electrical and Electronics Engineering",
      category: "Engineering",
      icon: "zap",
      hod: "Dr. M. Veera Reddy, Ph.D.",
      hodEmail: "hod.eee@rguktrkv.ac.in",
      facultyCount: 24,
      studentCount: 640,
      labsCount: 6,
      overview: "Dedicated to Smart Grids, Renewable Energy, Electric Vehicles, and Power Electronics.",
      labs: [
        "Electric Vehicles & Battery Management Lab",
        "Smart Grid & Renewable Energy Center",
        "Power Electronics & Drives Laboratory",
        "Electrical Machines & Transformers Lab",
        "Control Systems & Simulation Lab (MATLAB/Simulink)",
        "Power Systems Protection & High Voltage Lab"
      ],
      highlights: ["Campus 1MW Rooftop Solar Integration Research", "Active IEEE Power & Energy Society Chapter", "Sponsored Projects from DST and SERB"]
    },
    {
      id: "ece",
      code: "ECE",
      name: "Electronics and Communications Engineering",
      category: "Engineering",
      icon: "cpu",
      hod: "Dr. K. Srinivasulu, Ph.D.",
      hodEmail: "hod.ece@rguktrkv.ac.in",
      facultyCount: 34,
      studentCount: 920,
      labsCount: 7,
      overview: "Specializing in VLSI Design, Embedded Systems, 5G/6G Networks, and Digital Signal Processing.",
      labs: [
        "Cadence & Synopsys VLSI Design Center",
        "Embedded Systems & Robotics Studio",
        "Digital Signal & Image Processing Lab",
        "Microwave & RF Communication Laboratory",
        "Analog & Digital Integrated Circuits Lab",
        "Optical Communications & Fiber Optics Lab",
        "Industrial Automation & Sensor Network Lab"
      ],
      highlights: ["TI Innovation Lab & ARM University Program Center", "Multiple Student Patents in Smart Agriculture Sensors", "Extensive Core Semiconductor Placements"]
    },
    {
      id: "me",
      code: "ME",
      name: "Mechanical Engineering",
      category: "Engineering",
      icon: "settings",
      hod: "Dr. P. Mallikarjuna, Ph.D.",
      hodEmail: "hod.me@rguktrkv.ac.in",
      facultyCount: 26,
      studentCount: 720,
      labsCount: 8,
      overview: "Covering Thermal Systems, CAD/CAM Design, Robotics, and Advanced CNC Manufacturing.",
      labs: [
        "Advanced CAD/CAM & 3D Additive Printing Studio",
        "CNC Machining & Precision Metrology Lab",
        "Thermal Engineering & IC Engines Research Lab",
        "Fluid Mechanics & Hydraulic Machinery Lab",
        "Strength of Materials & Metallurgy Testing Lab",
        "Robotics, Mechatronics & Kinematics Lab",
        "Heat Transfer & Refrigeration Lab",
        "Central Mechanical Fabrication & Foundry Workshop"
      ],
      highlights: ["Annual participation in SAE BAJA & E-Baja Racing", "Collaborative MOUs with L&T and Bosch", "Fully automated CNC machining center"]
    },
    {
      id: "mme",
      code: "MME",
      name: "Metallurgical & Materials Engineering",
      category: "Engineering",
      icon: "layers",
      hod: "Dr. G. Ravi Kumar, Ph.D.",
      hodEmail: "hod.mme@rguktrkv.ac.in",
      facultyCount: 14,
      studentCount: 320,
      labsCount: 5,
      overview: "Advancing Advanced Alloys, Ceramic Composites, Extractive Metallurgy, and Corrosion Science.",
      labs: [
        "Scanning Electron Microscopy (SEM) & Characterization Lab",
        "Heat Treatment & Metallography Laboratory",
        "Mechanical Metallurgy & Hardness Testing Lab",
        "Corrosion Testing & Surface Coating Lab",
        "Extractive Metallurgy & Minerals Processing Lab"
      ],
      highlights: ["NDT Level-II Certification for Students", "Tie-ups with JSW Steel and Vizag Steel Plant", "High publication count in SCI journals"]
    },
    {
      id: "maths",
      code: "MATH",
      name: "Mathematics",
      category: "Sciences",
      icon: "percent",
      hod: "Dr. K. Pushpalatha, Ph.D.",
      hodEmail: "hod.maths@rguktrkv.ac.in",
      facultyCount: 20,
      studentCount: 1200,
      labsCount: 2,
      overview: "Foundational instruction in Linear Algebra, Calculus, Numerical Methods, and Cryptography.",
      labs: ["Computational Mathematics & Python/R Lab", "Statistical Modeling & Mathematica Studio"],
      highlights: ["Core faculty supporting AI & Data Science foundations", "National Mathematics Day symposium host"]
    },
    {
      id: "physics",
      code: "PHY",
      name: "Physics",
      category: "Sciences",
      icon: "compass",
      hod: "Dr. Y. Venkata Ramana, Ph.D.",
      hodEmail: "hod.physics@rguktrkv.ac.in",
      facultyCount: 18,
      studentCount: 1200,
      labsCount: 3,
      overview: "Covering Applied Optics, Semiconductor Physics, Quantum Mechanics, and Nanomaterials.",
      labs: ["Engineering Optics & Laser Lab", "Solid State & Condensed Matter Physics Lab", "Modern Physics & Nanomaterials Synthesis Lab"],
      highlights: ["DST-FIST funded research instrumentation", "High-impact nanomaterial publications"]
    },
    {
      id: "chem",
      code: "CHEM",
      name: "Chemistry",
      category: "Sciences",
      icon: "droplet",
      hod: "Dr. P. Sujatha, Ph.D.",
      hodEmail: "hod.chemistry@rguktrkv.ac.in",
      facultyCount: 16,
      studentCount: 1200,
      labsCount: 3,
      overview: "Instruction in Organic Synthesis, Analytical Chemistry, Electrochemistry, and Polymers.",
      labs: ["Instrumental Analytical Chemistry Lab (HPLC/UV-Vis)", "Physical & Electrochemistry Lab", "Organic Synthesis & Polymer Characterization Lab"],
      highlights: ["Patented water purification formulations", "Active industry-sponsored projects"]
    },
    {
      id: "bio",
      code: "BIO",
      name: "Bio-Sciences",
      category: "Sciences",
      icon: "activity",
      hod: "Dr. M. Sreenivasulu, Ph.D.",
      hodEmail: "hod.biosciences@rguktrkv.ac.in",
      facultyCount: 10,
      studentCount: 400,
      labsCount: 2,
      overview: "Fundamental concepts of Molecular Biology, Bioinformatics, and Computational Genomics.",
      labs: ["Molecular Biology & Cell Culture Lab", "Bioinformatics & Computational Biology Terminal"],
      highlights: ["Collaborative research with agricultural research stations", "Student projects on endemic herbal flora of Kadapa"]
    },
    {
      id: "humanities",
      code: "H&S",
      name: "Humanities & Social Sciences",
      category: "Humanities",
      icon: "book-open",
      hod: "Dr. D. V. Subba Rao, Ph.D.",
      hodEmail: "hod.humanities@rguktrkv.ac.in",
      facultyCount: 15,
      studentCount: 1200,
      labsCount: 2,
      overview: "Fostering professional communication skills, managerial economics, ethics, and soft skills.",
      labs: ["Interactive English Language & Multimedia Phonetics Lab", "Corporate Soft Skills & Mock Interview Suite"],
      highlights: ["Extensive BEC (Business English Certificate) training", "Model United Nations & Debate Society Mentors"]
    }
  ] as Department[],

  notices: [
    {
      id: "not-2026-001",
      title: "Notification for 6-Year Integrated B.Tech Admissions 2026-27 (RGUKT AP)",
      category: "Admissions",
      date: "08 Sep 2026",
      urgent: true,
      tag: "Admissions",
      summary: "Official notification inviting online applications from AP & TS SSC passed candidates for admission into 6-Year Integrated B.Tech program across RGUKT campuses.",
      pdfName: "RGUKT_Admissions_Detailed_Notification_2026.pdf",
      size: "1.4 MB"
    },
    {
      id: "not-2026-002",
      title: "End Semester Examinations (AY 2025-26 Sem-II) Final Timetable & Hall Ticket Release",
      category: "Examinations",
      date: "06 Sep 2026",
      urgent: true,
      tag: "Exams",
      summary: "End Semester Examination timetables for PUC-I, PUC-II, E1, E2, E3, and E4 regular & remedial examinations starting from September 22, 2026.",
      pdfName: "End_Sem_Exam_Schedule_Sep_2026.pdf",
      size: "820 KB"
    },
    {
      id: "not-2026-003",
      title: "Invitation of E-Tender for Supply & Commissioning of High-End GPU AI Workstations",
      category: "Tenders",
      date: "04 Sep 2026",
      urgent: false,
      tag: "Tenders",
      summary: "E-tenders are invited from OEM/authorized dealers for supply and installation of 40 GPU AI workstations for Department of CSE. Tender Ref: RGUKT/RKV/E-Tender/CSE/GPU/2026/08.",
      pdfName: "Tender_Notice_GPU_AI_Lab_2026.pdf",
      size: "2.1 MB"
    },
    {
      id: "not-2026-004",
      title: "Recruitment Notification for Guest Faculty Positions in Engineering & Sciences (AY 2026-27)",
      category: "Recruitment",
      date: "01 Sep 2026",
      urgent: false,
      tag: "Careers",
      summary: "Applications are invited from eligible candidates for walk-in/online interviews for Guest Faculty in CSE, ECE, Mechanical, Civil, Mathematics, and Physics.",
      pdfName: "Guest_Faculty_Recruitment_Notification_2026.pdf",
      size: "950 KB"
    },
    {
      id: "not-2026-005",
      title: "Academic Calendar for 6-Year Integrated B.Tech for the Academic Year 2026-27",
      category: "Academic",
      date: "28 Aug 2026",
      urgent: false,
      tag: "Academic",
      summary: "Approved academic calendar for PUC & B.Tech programs detailing semester commencement, mid-term examinations, festivals, and project submission deadlines.",
      pdfName: "Academic_Calendar_RGUKT_2026_27.pdf",
      size: "640 KB"
    },
    {
      id: "not-2026-006",
      title: "Campus Placement Drive 2026-27: Registration Schedule for Tier-1 Product Companies",
      category: "Events",
      date: "25 Aug 2026",
      urgent: false,
      tag: "Placements",
      summary: "CDPC announces upcoming placement drives by Amazon, Cisco, Qualcomm, TCS Digital, and Analog Devices for final year E4 students.",
      pdfName: "Placement_Drive_Schedule_Phase1_2026.pdf",
      size: "480 KB"
    },
    {
      id: "not-2026-007",
      title: "Circular regarding Anti-Ragging Guidelines and Constitution of Campus Flying Squads",
      category: "Academic",
      date: "20 Aug 2026",
      urgent: false,
      tag: "Student Welfare",
      summary: "Strict zero-tolerance policy against ragging in hostels and classrooms. 24x7 emergency helpline contacts and flying squad member details.",
      pdfName: "Anti_Ragging_Policy_Squad_2026.pdf",
      size: "380 KB"
    },
    {
      id: "not-2026-008",
      title: "Call for Research Proposals under RGUKT Internal Seed Grant Scheme (ISGS-2026)",
      category: "Academic",
      date: "15 Aug 2026",
      urgent: false,
      tag: "R&D",
      summary: "Dean R&D invites innovative research proposals from regular and contractual faculty for financial seed grants up to ₹5.00 Lakhs per project.",
      pdfName: "RGUKT_Seed_Grant_ISGS_Guidelines_2026.pdf",
      size: "1.1 MB"
    }
  ] as Notice[],

  tenders: [
    {
      id: "TND-2026-01",
      refNo: "RGUKT/RKV/ENQ/2026/08/01",
      title: "Supply, Installation & Maintenance of 40 High-End Deep Learning GPU Workstations for CSE Dept",
      category: "Equipment & Hardware",
      publishDate: "04 Sep 2026",
      closingDate: "25 Sep 2026 (03:00 PM)",
      emd: "₹ 1,50,000/-",
      status: "Active",
      docUrl: "Tender_GPU_Workstations_2026.pdf"
    },
    {
      id: "TND-2026-02",
      refNo: "RGUKT/RKV/CATERING/2026/07/04",
      title: "Tender for Providing Hygienic Catering & Student Mess Services for Dining Halls (Boys & Girls)",
      category: "Catering & Services",
      publishDate: "28 Aug 2026",
      closingDate: "18 Sep 2026 (05:00 PM)",
      emd: "₹ 5,00,000/-",
      status: "Active",
      docUrl: "Tender_Student_Mess_Services_2026.pdf"
    },
    {
      id: "TND-2026-03",
      refNo: "RGUKT/RKV/CIVIL/2026/08/09",
      title: "Comprehensive Annual Maintenance Contract (CAMC) for 1000 KLD Sewage Treatment Plant (STP)",
      category: "Works & Maintenance",
      publishDate: "20 Aug 2026",
      closingDate: "12 Sep 2026 (04:00 PM)",
      emd: "₹ 75,000/-",
      status: "Active",
      docUrl: "Tender_STP_Maintenance_2026.pdf"
    },
    {
      id: "TND-2026-04",
      refNo: "RGUKT/RKV/LIB/2026/07/02",
      title: "Subscription to International E-Journals (IEEE Xplore, ScienceDirect, SpringerLink) for Central Library",
      category: "Library & E-Resources",
      publishDate: "10 Aug 2026",
      closingDate: "31 Aug 2026",
      emd: "₹ 2,00,000/-",
      status: "Under Evaluation",
      docUrl: "Tender_EJournals_Library_2026.pdf"
    },
    {
      id: "TND-2026-05",
      refNo: "RGUKT/RKV/SOLAR/2026/06/11",
      title: "Turnkey Installation of 500 kWp Grid-Connected Rooftop Solar PV System on Academic Block-1",
      category: "Renewable Energy",
      publishDate: "15 Jul 2026",
      closingDate: "10 Aug 2026",
      emd: "₹ 3,50,000/-",
      status: "Awarded",
      docUrl: "Tender_Solar_PV_System_2026.pdf"
    }
  ] as Tender[],

  careers: [
    {
      id: "CAR-2026-01",
      advtNo: "RGUKT/RKV/Estt/Recruitment/Faculty/01/2026",
      post: "Guest Faculty / Assistant Professor (Ad-hoc)",
      department: "CSE, ECE, Mechanical, Civil, Chemical, MME, Maths, Physics, Chemistry, English",
      qualification: "First Class M.Tech / M.E / M.Sc with NET/SET or Ph.D. in relevant discipline.",
      lastDate: "20 Sep 2026",
      status: "Open",
      type: "Academic",
      formUrl: "Faculty_Application_Form_2026.pdf"
    },
    {
      id: "CAR-2026-02",
      advtNo: "RGUKT/RKV/Estt/Staff/02/2026",
      post: "Technical Laboratory Assistants & Network Engineers",
      department: "Computer Center, ECE Labs, Mechanical Fabrication & Central Instrumentation",
      qualification: "Diploma / B.Tech / B.Sc in relevant field with minimum 2 years laboratory experience.",
      lastDate: "22 Sep 2026",
      status: "Open",
      type: "Technical",
      formUrl: "Staff_Application_Form_2026.pdf"
    },
    {
      id: "CAR-2026-03",
      advtNo: "RGUKT/RKV/Estt/Medical/03/2026",
      post: "Resident Medical Officer (RMO) & Staff Nurses",
      department: "Campus Health Center (24x7 Hospital)",
      qualification: "MBBS recognized by MCI for Medical Officer; GNM / B.Sc Nursing for Staff Nurse.",
      lastDate: "28 Sep 2026",
      status: "Open",
      type: "Medical",
      formUrl: "Medical_Officer_Application_Form_2026.pdf"
    }
  ] as Career[],

  placements: {
    overview: "The Career Development and Placement Cell (CDPC) at RGUKT RK Valley acts as an interface between premier industries and students. Through year-round competitive coding bootcamps, soft-skills training, and industry mentorship, our students achieve consistent excellence.",
    stats: {
      highestPackage: "₹ 28.5 LPA",
      averagePackage: "₹ 6.8 LPA",
      medianPackage: "₹ 5.6 LPA",
      offersCount: "1,240+",
      companiesVisited: "85+",
      dreamOffers: "210+"
    },
    topRecruiters: [
      { name: "Amazon", logo: "amazon", tier: "Super Dream", roles: "Software Dev Engineer" },
      { name: "Cisco Systems", logo: "cisco", tier: "Super Dream", roles: "Network Software Engineer" },
      { name: "Analog Devices", logo: "adi", tier: "Super Dream", roles: "VLSI Design & Embedded" },
      { name: "Qualcomm", logo: "qualcomm", tier: "Super Dream", roles: "Hardware / Modem Engg" },
      { name: "TCS Digital / Prime", logo: "tcs", tier: "Dream", roles: "System Engineer / R&D" },
      { name: "Infosys (Power Programmer)", logo: "infosys", tier: "Dream", roles: "Specialist Programmer" },
      { name: "Wipro Turbo", logo: "wipro", tier: "Core", roles: "Project Engineer" },
      { name: "Cognizant GenC Next", logo: "cognizant", tier: "Core", roles: "Full Stack Engineer" },
      { name: "L&T Construction", logo: "lnt", tier: "Core", roles: "Graduate Engineer Trainee" },
      { name: "Medha Servo Drives", logo: "medha", tier: "Core", roles: "Power & Embedded Engineer" },
      { name: "Zoho Corporation", logo: "zoho", tier: "Dream", roles: "Member Technical Staff" },
      { name: "Darwinbox", logo: "darwinbox", tier: "Dream", roles: "Backend Software Engineer" }
    ],
    trainingModules: [
      { title: "Competitive Programming & DSA", duration: "120 Hours", trainer: "Industry SDEs & LeetCode Masters" },
      { title: "Full Stack & Cloud Native Architecture", duration: "90 Hours", trainer: "AWS / Azure Certified Architects" },
      { title: "Core VLSI / FPGA & Verilog Design", duration: "80 Hours", trainer: "Cadence & Synopsys Certified Mentors" },
      { title: "Corporate Communication & Mock GD/PI", duration: "60 Hours", trainer: "British Council & Corporate HR Leaders" }
    ]
  },

  campusFacilities: [
    {
      id: "library",
      title: "Central Digital Library",
      category: "Academic",
      image: "/images/library.jpeg",
      description: "A three-story digital library housing over 75,000 physical volumes, 10,000+ national and international e-journals via IEEE Xplore, ScienceDirect, ACM Digital Library, and a 200-seat 24x7 digital reading wing."
    },
    {
      id: "computing",
      title: "Computer Center",
      category: "Labs",
      image: "/images/cc_cover.png",
      description: "State-of-the-art data center with 10 Gbps National Knowledge Network (NKN) optical fiber backbone, dual-redundant server clusters, and GPU workstations powering computer vision and AI research.",
      galleryImages: [
        "/images/cc/file_000000008a7081f4852c6c7d8238d01a.png",
        "/images/cc/IMG_20261005_173556.jpg",
        "/images/cc/IMG_20261005_173712.jpg",
        "/images/cc/IMG_20261005_173726.jpg",
        "/images/cc/IMG_20261007_155707.jpg",
        "/images/cc/IMG_20261005_174010.jpg",
        "/images/cc/IMG_20261005_174137.jpg",
        "/images/cc/IMG_20261005_174117.jpg",
        "/images/cc/IMG_20261005_174150.jpg",
        "/images/cc/IMG_20261005_174312.jpg",
        "/images/cc/IMG_20261005_174711.jpg",
        "/images/cc/IMG_20261005_174723.jpg",
        "/images/cc/IMG_20261005_174741.jpg",
        "/images/cc/IMG_20261005_174927.jpg",
        "/images/cc/IMG_20261005_174936.jpg",
        "/images/cc/IMG_20261005_174939.jpg"
      ]
    },
    {
      id: "sports",
      title: "STUDENT ACTIVITY CENTRE (SAC)",
      category: "SAC",
      image: "/images/sac.png",
      description: "Floodlit athletic track, international standard synthetic tennis & basketball courts, volleyball courts, modern multi-gymnasium, cricket ground, and indoor badminton stadium.",
      galleryImages: [
        "/images/sac/IMG_20261005_163046.jpg",
        "/images/sac/IMG_20261005_163016.jpg",
        "/images/sac/IMG_20261005_163007.jpg",
        "/images/sac/IMG_20261007_152601.jpg",
        "/images/sac/IMG_20261005_164305.jpg",
        "/images/sac/IMG_20261005_164301.jpg",
        "/images/sac/IMG_20261005_163212.jpg",
        "/images/sac/IMG_20261005_163158.jpg",
        "/images/sac/IMG_20261007_152317.jpg",
        "/images/sac/IMG_20261005_164443.jpg",
        "/images/sac/IMG_20261005_163935.jpg",
        "/images/sac/IMG_20261005_163931.jpg",
        "/images/sac/IMG_20261005_163858.jpg",
        "/images/sac/IMG_20261005_163852.jpg",
        "/images/sac/IMG_20261005_163839.jpg",
        "/images/sac/IMG_20261005_163812.jpg",
        "/images/sac/IMG_20261005_163751.jpg"
      ]
    },
    {
      id: "aerial",
      title: "330+ Acres Green Sanctuary",
      category: "Campus",
      image: "/images/full_1.png",
      description: "Eco-friendly scenic residential campus nestled amidst the rolling hills of Idupulapaya, featuring 1MW solar rooftops, 1000 KLD wastewater recycling, and serene walking avenues.",
      galleryImages: [
        "/images/full_1.png", 
        "/images/img_full_2.png", 
        "/images/full_3.png",
        "/images/snapgram.io_0vw593ons17r.jpg",
        "/images/snapgram.io_2pimmkz03q8p.jpg",
        "/images/snapgram.io_5dec9y7bdpk2.jpg",
        "/images/snapgram.io_97ci2tob2khy.jpg",
        "/images/snapgram.io_fnjooo132kak.jpg",
        "/images/snapgram.io_k8u1jlvmkpc5.jpg",
        "/images/snapgram.io_lswb7wngzf0i.jpg",
        "/images/snapgram.io_sys1c4q8qqvu.jpg",
        "/images/snapgram.io_vkz4by3m8tl2.jpg",
        "/images/snapgram.io_y06za44okt4j.jpg"
      ]
    },
    {
      id: "academic-hub",
      title: "Academic Administrative Complex",
      category: "Campus",
      image: "/images/campus_hero.jpg",
      description: "The architectural landmark housing state-of-the-art smart lecture theatres, Senate Hall, Administrative Directorate, Deaneries, and Departmental Research Centers."
    },
    {
      id: "branches",
      title: "Engineering Branches",
      category: "Academics",
      image: "/images/campus_aerial.jpg",
      description: "Offering 6-Year Integrated B.Tech programs across multiple engineering disciplines including CSE, ECE, Mechanical, Civil, Chemical, and Metallurgical & Materials Engineering."
    }
  ] as Facility[],

  gradingSystem: [
    { grade: "Ex", description: "Excellent", points: 10, marksRange: "90 - 100" },
    { grade: "A", description: "Very Good", points: 9, marksRange: "80 - 89" },
    { grade: "B", description: "Good", points: 8, marksRange: "70 - 79" },
    { grade: "C", description: "Fair", points: 7, marksRange: "60 - 69" },
    { grade: "D", description: "Satisfactory", points: 6, marksRange: "50 - 59" },
    { grade: "E", description: "Pass", points: 5, marksRange: "40 - 49" },
    { grade: "R", description: "Remedial (Failed)", points: 0, marksRange: "Below 40" }
  ] as GradeItem[],

  admissionFAQ: [
    {
      q: "What is the 6-Year Integrated B.Tech program at RGUKT RK Valley?",
      a: "The flagship 6-Year Integrated B.Tech program admits students immediately after 10th standard (SSC). It combines 2 years of rigorous Pre-University Course (PUC - equivalent to Intermediate/10+2 with deep ICT grounding) followed by 4 years of Bachelor of Technology in Engineering without needing intermediate entrance exams."
    },
    {
      q: "What is the eligibility criteria for RGUKT Admissions?",
      a: "Candidates must have passed SSC (10th class) in first attempt from recognized boards in AP or Telangana. Candidates must not have completed 18 years of age (21 years for SC/ST)."
    },
    {
      q: "What are Deprivation Points for Government School Students?",
      a: "In accordance with the RGUKT Act, a deprivation score of 0.4 marks is added to the 10th GPA of candidates who studied in Non-Residential Government Schools (Zilla Parishad / Municipal / Govt schools) to empower gifted rural students."
    },
    {
      q: "Is RGUKT RK Valley 100% residential?",
      a: "Yes. All students are provided with on-campus accommodation in secure, modern hostel blocks with mechanized catering, 24x7 medical care, Wi-Fi, and sports facilities."
    },
    {
      q: "What engineering branches are offered after PUC?",
      a: "Students can choose from Computer Science & Engineering (CSE), Electronics & Communications (ECE), Electrical & Electronics (EEE), Mechanical Engineering (ME), Civil Engineering (CE), Chemical Engineering (CHE), and Metallurgical & Materials Engineering (MME) based on merit and choice counseling."
    }
  ] as FAQItem[]
};
