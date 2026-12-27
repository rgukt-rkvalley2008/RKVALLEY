import { Department } from "@/data/rguktData";
import staticFacultyRecords from "./faculty_records.json";

export interface CustomFacultySection {
  id: string;
  title: string;
  type: "text" | "table";
  content?: string;
  columns?: string[];
  rows?: string[][];
}

export interface FacultyProfile {
  id: string;
  name: string;
  designation: string;
  qualification: string;
  almaMater: string;
  specialization: string;
  email: string;
  phone: string;
  cabin: string;
  experience: string;
  publicationsCount: number;
  patentsCount: number;
  researchAreas: string[];
  coursesTaught: string[];
  officeHours: string;
  bio: string;
  gender: "m" | "f";
  isHod?: boolean;
  image?: string;
  extendedBioHtml?: string;
  educationDetails?: string;
  teachingExperience?: string;
  researchExperience?: string;
  booksPublished?: string;
  journalPapers?: string;
  conferencePapers?: string;
  workshopsAttended?: string;
  refresherCourses?: string;
  scholarshipsAwards?: string;
  administrativePositions?: string;
  committeeMemberships?: string;
  originalId?: string;
  departmentId?: string;
  department?: string;
  customSections?: CustomFacultySection[];
}

function getLiveDiskRecords(): FacultyProfile[] | null {
  if (typeof window === "undefined") {
    try {
      const fs = (globalThis as any).process?.getBuiltinModule ? (globalThis as any).process.getBuiltinModule("fs") : null;
      const path = (globalThis as any).process?.getBuiltinModule ? (globalThis as any).process.getBuiltinModule("path") : null;
      if (fs && path) {
        const filePath = path.resolve(process.cwd(), "src/data/faculty_records.json");
        if (fs.existsSync(filePath)) {
          const content = fs.readFileSync(filePath, "utf-8");
          const parsed = JSON.parse(content);
          if (Array.isArray(parsed) && parsed.length > 0) {
            return parsed as FacultyProfile[];
          }
        }
      }
    } catch {}
  }
  return null;
}

export function getAllFacultyRecords(): FacultyProfile[] {
  const live = getLiveDiskRecords();
  if (live && live.length > 0) {
    return live;
  }
  if (Array.isArray(staticFacultyRecords) && staticFacultyRecords.length > 0) {
    return staticFacultyRecords as FacultyProfile[];
  }
  return [];
}

export const getDepartmentFaculty = (dept: Department): FacultyProfile[] => {
  const dynamicRecords = getAllFacultyRecords();
  if (dynamicRecords.length > 0) {
    const targetId = dept.id.toLowerCase();
    const targetName = dept.name.toLowerCase();
    const deptMatches = dynamicRecords.filter((f: any) => {
      const fDeptId = (f.departmentId || "").toLowerCase();
      const fDeptName = (f.department || "").toLowerCase();
      return (
        fDeptId === targetId ||
        (targetId === "ce" && (fDeptId === "civil" || fDeptId === "ce")) ||
        (targetId === "civil" && (fDeptId === "civil" || fDeptId === "ce")) ||
        (targetId === "phys" && (fDeptId === "physics" || fDeptId === "phys")) ||
        (targetId === "physics" && (fDeptId === "physics" || fDeptId === "phys")) ||
        (targetId === "bio" && (fDeptId === "bio" || fDeptId === "bio-sciences")) ||
        fDeptName === targetName ||
        (fDeptName.includes("humanities") && targetName.includes("humanities")) ||
        (fDeptName.includes("artificial intelligence") && targetName.includes("artificial intelligence")) ||
        (fDeptName.includes("chemical") && targetName.includes("chemical")) ||
        (fDeptName.includes("civil") && targetName.includes("civil")) ||
        (fDeptName.includes("computer") && targetName.includes("computer")) ||
        (fDeptName.includes("electrical") && targetName.includes("electrical")) ||
        (fDeptName.includes("electronics") && targetName.includes("electronics")) ||
        (fDeptName.includes("mechanical") && targetName.includes("mechanical")) ||
        (fDeptName.includes("metallurg") && targetName.includes("metallurg")) ||
        (fDeptName.includes("math") && targetName.includes("math")) ||
        (fDeptName.includes("physic") && targetName.includes("physic")) ||
        (fDeptName.includes("chem") && targetName.includes("chem")) ||
        (fDeptName.includes("bio") && targetName.includes("bio"))
      );
    });

    if (deptMatches.length > 0) {
      return deptMatches;
    }
  }

  if (dept.id === "bio") {
    return [
      {
        id: "fac-dr-roger-binny",
        name: "Dr. A. Job Roger Binny",
        designation: "Head of the Department, Mentor",
        qualification: "M.Sc., B.Ed., Ph.D",
        almaMater: "Sri Venkateswara University",
        specialization: "Botany-Biodiversity",
        email: "rogerbinny@rguktrkv.ac.in",
        phone: "+91 8588-283687",
        cabin: "Biology Department Office",
        experience: "17+ Years",
        publicationsCount: 6,
        patentsCount: 0,
        researchAreas: [
          "Plant Systematics",
          "Angiosperm Taxonomy",
          "Biodiversity",
          "Phytomedicine"
        ],
        coursesTaught: [
          "Biology for Engineers",
          "Environmental Science",
          "Biodiversity Conservation"
        ],
        officeHours: "Mon-Fri: 10:00 AM - 5:00 PM",
        bio: "Faculty in Biology at RGUKT, R.K. Valley since 2009. Date of Join: 01-April-2009. Experience @ RK Valley: 17 years, 5 months, and 12 days.",
        gender: "m",
        isHod: true,
        image: "/images/Dr_A_Job_Roger_Binny.jpg",
        extendedBioHtml: `
<h4 style="color: var(--primary-dark); font-size: 1.25rem; margin-top: 1.5rem; margin-bottom: 0.75rem;">Research Publications Overview</h4>
<div style="overflow-x: auto;">
  <table style="width: 100%; border-collapse: collapse; text-align: center; border: 1px solid #cbd5e1; margin-bottom: 1.5rem;">
    <thead>
      <tr style="background-color: #3b82f6; color: white;">
        <th style="padding: 0.75rem; border: 1px solid #cbd5e1;">Books Published</th>
        <th colspan="2" style="padding: 0.75rem; border: 1px solid #cbd5e1;">Papers Published</th>
        <th colspan="2" style="padding: 0.75rem; border: 1px solid #cbd5e1;">Papers Published in Seminars/Conferences/Workshops</th>
        <th colspan="2" style="padding: 0.75rem; border: 1px solid #cbd5e1;">Seminars/Conferences/Workshops Attended</th>
      </tr>
      <tr style="background-color: #eff6ff; color: #1e3a8a; font-weight: 600;">
        <th style="padding: 0.5rem; border: 1px solid #cbd5e1;">Total</th>
        <th style="padding: 0.5rem; border: 1px solid #cbd5e1;">International</th>
        <th style="padding: 0.5rem; border: 1px solid #cbd5e1;">National</th>
        <th style="padding: 0.5rem; border: 1px solid #cbd5e1;">International</th>
        <th style="padding: 0.5rem; border: 1px solid #cbd5e1;">National</th>
        <th style="padding: 0.5rem; border: 1px solid #cbd5e1;">International</th>
        <th style="padding: 0.5rem; border: 1px solid #cbd5e1;">National</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td style="padding: 0.5rem; border: 1px solid #cbd5e1; font-weight: bold;">1</td>
        <td style="padding: 0.5rem; border: 1px solid #cbd5e1; font-weight: bold;">6</td>
        <td style="padding: 0.5rem; border: 1px solid #cbd5e1; font-weight: bold;">--</td>
        <td style="padding: 0.5rem; border: 1px solid #cbd5e1; font-weight: bold;">3</td>
        <td style="padding: 0.5rem; border: 1px solid #cbd5e1; font-weight: bold;">4</td>
        <td style="padding: 0.5rem; border: 1px solid #cbd5e1; font-weight: bold;">3</td>
        <td style="padding: 0.5rem; border: 1px solid #cbd5e1; font-weight: bold;">5</td>
      </tr>
    </tbody>
  </table>
</div>
`,
        educationDetails: "Doctoral Degree from (Botany-Biodiversity) Sri Venkateswara University, Dec, 2014.\nMaster of Sciences (Botany) from Sri Venkateswara University, June, 2008.\nBachelor of Education from Sri Venkateswara University, June, 2007.\nBachelor of Science from Sri Venkateswara University, June, 2005.",
        teachingExperience: "Faculty in Biology at RGUKT, R.K. Valley since 2009.",
        researchExperience: "Research Experience: 6 Years.",
        booksPublished: "Yasodamma N. & Job Roger Binny A. (2011). \"An Illustrative Taxonomic key for identification of Angiosperm Families\". Nandaluri Publication, Tirupati.",
        journalPapers: "Job Roger Binny and N. Yasodamma \"Floristic Enumeration of Sri Venkateswara Zoological Park for the Future Conservation of Biodiversity.\" Indian Streams Research Journal, International Multidisciplinary Research Journal, Vol 4 Issue 4 May 2014, ISSN: 2230-7850 (IF=2.1506)\nN.Yasodamma*, K.S. Shanthi Sree, C. Alekhya, D. Chaithra, A. Job Roger Binny “Pharmacognostic Studies of Sebastiania chamaelea Muell. Arg.” International Journal of Pharmacy and Pharmaceutical Sciences, Vol 5, Issue 3, 12 June 2013, 833-839 ISSN 0975-1491\nAlekhya, N. Yasodamma, D. Chaithra, A. Job Roger Binny, \"Anthelmintic Activity of Aeschynomene aspera and Aeschynomene indica\" International Journal of Pharmacy and Pharmaceutical Sciences. Vol 5 (2), ISSN: 0975-1491. (IF=1.59)\nN. Yasodamma, K. S. Shanthi Sree, C. Alekhya, A. Job Roger Binny, \"In- Vitro Antioxidant Activity and Quantitative Analysis\" of Total Phenolic and Flavonoid Compounds of Sebastiania chamaelea Muell. Arg. Leaf Extracts.\" International Journal of Pharma and Bio Sciences 2013, ISSN: 0975-6299 (IF=0.87).\nK. Naga Malleswari, N. Yasodamma, A. Job Roger Binny, \"Phytochemical Screening, Antibacterial and Antifungal Studies of Pittosporum floribundum Wight & Arn. Leaf, Bark, Fruit and Seed Extracts.\" International Journal of Pharma and Bio Sciences 2013, ISSN: 0975-6299. (IF=0.87)\nMeera Saheb Chittoor, Avula Job Roger Binny, Siva Kumari Yadlapalli, Alekhya Cheruku, Chaithra Dandu, Yasodamma Nimmanapalli. \"Anthelmintic and antimicrobial studies of Drimia indica (Roxb.) Jessop. bulb aqueous extracts\" Journal of Pharmacy Research 2012, 5(5), 3677-3686, ISSN: 0974-6943. (IF=2.36)",
        conferencePapers: "INTERNATIONAL\nActively participated and presented a Poster Presentation entitled \"Study on Ecological Diversity in Relation to the Plant Wealth of S.V.U. Zoological Park\" in the 2nd International Seminar on \"Medicinal Plants and Herbal Products (ISMPHP-2010)\" organized by the Department of Botany, S.V.University, during 27-29, December, 2010.\nActively participated and presented a oral paper entitled \"Seethamma Vadlu- A Traditional Rice of Eastern Ghats- Germplasm resource\". During the International Conference on Eco-Technology and Sustainability Science \"Biodiversity and Sustainable Development\" from Feb, 29th to March, 2nd 2012 at S.V. Vedic University, Tirupati.\nActively participated and presented a oral paper entitled \"Biodiversity threats to the Indigenous Species of Sacred Tirumala Hills- Reforestation With Exotic Species\" during the \"International Seminar on \"Emerging Threats And Challenges To Biodiversity: Policy Framework For Sustainable Management (ETCOB 2012)\" organized by the Department of Botany from 2nd -4th, March, 2012 at Sri Venkateswara University, Tirupati.\nParticipated in the National Seminar on \"Perspectives of Phytomedicine and Medicinal Plants Conservation\" (NSPPMC-2013) during 22nd and 23rd March, 2013, organized by Department of Botany, Sri Venkateswara University, A.P., India. And Presented a Paper Entitled \"Conservation of IUCN Red Listed Medicinal Plants in Sri Venkateswara Zoological Park, Tirupati, A.P., India.\nParticipated and presented a Oral Paper entitled \"New Reports Of Grasses and Sedges From S.V. Zoological Park, Tirupati.\" In two days National Conference entitled \"Conservation of Eastern Ghats\" held Sri Venkateswara University, Tirupati on 04th and 5th December, 2014.\nNATIONAL\nActively participated and presented a paper National Seminar on \"Recent Research Trends in Synthetic Organic and Natural Products in Chemistry-2012 (RRTSONPC-12)\" held during 19th & 20th March, 2012 at Sri Venkateswara University, Tirupati.\nActively participated and presented a Oral paper on \"Drimia indica (Roxb) Jessop- A Drug for Anthelmintic Activity\" in the National Conference on \"Modern Innovations and Approaches in Biotechnology\" held during 29th- 1st March 2012 at Sri Padmavathi Mahila Visvavidyalayam, Tirupati.\nParticipated in the National Seminar on \"Perspectives of Phytomedicine and Medicinal Plants Conservation\" (NSPPMC-2013) during 22nd and 23rd March, 2013, organized by Department of Botany, Sri Venkateswara University, A.P., India. And Presented a Paper Entitled “Conservation of IUCN Red Listed Medicinal Plants in Sri Venkateswara Zoological Park, Tirupati, A.P., India.\nParticipated and presented a Oral Paper entitled \"New Reports Of Grasses and Sedges From S.V. Zoological Park, Tirupati.\" In two days National Conference entitled “Conservation of Eastern Ghats” held Sri Venkateswara University, Tirupati on 04th and 5th December, 2014.",
        workshopsAttended: "INTERNATIONAL\nActive participation in the International Seminar on \"Medicinal Plants and Herbal Products (ISMPHP-2008)\" organized by the Department of Botany, S.V.University, during 7th - 9th, March 2008.\nActive participation in the \"International Symposium On Environmental Impacts, Health Implications & Therapeutic Approaches & A Special Symposium on Water Quality And Aquatic Biotechnology\" organized by the Department of Zoology from 15th - 4th July, 2012 at Sri Vikrama Simhapuri University, SPSR Nellore, A.P, India.\nActively participated in the \"International Conference on Environmental Impact on Human Health and Therapeutic Challenges\" organized by the Department of Virology from 20th - 22nd December, 2012 at Sri Venkateswara University, Tirupati, A.P, India.\nParticipated in the International Conference on \"Statistics and Information Technology For a Growth Nation\" on 30tt November-02nd December, 2014, XXXIV Annual Convention of Indian Society for \"Probability & Statistics\" (ISPS). Organized By Department of Statistics, Sri Venkateswara University, Tirupati, A.P.\nNATIONAL\nActively Participated in the 2-Days National Workshop on \"Medicinal Plants\" held on 10th -11th, March 2006 in Department of Botany, S.V. University.\nActively Participated in organizing the \"Open House and Exhibition\" event held on August 23rd - 27th, 2007 in the Department of Botany, S.V. University.\nActive participation in the National Workshop on \"Influence of Microbes on The Earth's Environment And Inhabitants\" organized by the Department of Applied Microbiology, Sri Padmavathi Mahila Visvavidyalayam, during 23rd - 24th, March 2008.\nActive participation in the National Workshop on \"Biodiversity Assessment of Chittoor district\" was organized by Government of Andhra Pradesh, A.P. Biodiversity Board on 27th & 28th Nov. 2008-in collaboration with S.V. University & A.P. Forest Department.\nActively participated in the National Seminar on \"Recent Research Trends in Synthetic Organic and Natural Products in Chemistry-2010 (RRTSONPC-10)\" held during 29th& 30th March, 2010 at Sri Venkateswara University, Tirupati.\nActive participation in Science Academies National Lecture Workshop on \"Viral Vaccines and Diagnostics\" held during 25-26th February, 2013 at the Department of Virology, Sri Venkateswara University, Tirupati.\nParticipated in the UGC Sponsored National Conference on \"YVU Plant Biology-2014 (YVUPB-2014)\" 24th-25th February, 2014, held at Yogi Vemana University, Kadapa.\nActively participated in the National Workshop on \"Mushroom Cultivation\" (NWMC-2014) held 12-13th November, 2014, at Department of Botany, Sri Venkateswara University, Tirupati.\nAttended the Science Academies Lecture Workshop on \"Trends in Plant Taxonomy\" held during 21-22nd January, 2016, at Department of Botany, Yogi Vemana University, Kadapa.",
        refresherCourses: "Successfully Completed A Two Weeks \"Science Academies Refresher Course in \"Plant Taxonomy-Orthodox and Modern Aspects\" Organized by Department of Botany, Yogi Vemana University, Vemanapuram, Kadapa, A.P. India from 18th_31st October, 2016.\nParticipated in the Training Programme on \"Instructional Design and Delivery System\" Conducted by National Institute of Technical Teachers Training & Research (NITTTR) at Rajiv Gandhi University of Knowledge Technologies, IIIT-R.K.Valley, AP from 2nd to 7th January 2019.\nParticipated in the workshop on \"Modern Techniques in Molecular Biolog\" (MTMB-2019) held during 31st May to 6th June, 2019 in Sri Venkateswara University, Tirupati-517502, A.P. India.",
        scholarshipsAwards: "GATE- 2013 and 2015",
        administrativePositions: "Head of the Department Biology 3 Terms (AY 2011-12, 2012-13, 2015-16)\nTutor Student Welfare Officer (TWSO) (AY 2012-13)\nWarden (PUC Boys Hostels) 2 Terms (23.09.2015 to 19.07.2017)\nAcademic Coordinator (PUC) (11.07.2016 to 12.07.2017)\nAssociate Dean of Academics (PUC) (14.07.2017 to Till Date)",
        committeeMemberships: "Member in Disciplinary Committee of R.K.Valley Campus, RGUKT-AP, dt 06.12.2010\nMember in EAA (NCC, NSS, YOGA) of R.K.Valley Campus, RGUKT-AP, dt 06.12.2010\nMember in Examination Committee of R.K.Valley Campus, RGUKT-AP, dt 06.12.2010\nMember in Quarters Allotment Committee R.K.Valley Campus, RGUKT-AP, dt. 20.04.2015\nCoordinator 1st Convocation Ceremony of R.K.Valley Campus, RGUKT-AP ,dt 07.12.2015\nMember in UG-Admissions Committee of R.K.Valley Campus, RGUKT-AP, dt 16.07.2016\nCoordinator 2nd Convocation Ceremony of R.K.Valley Campus, RGUKT-AP, dt 31.10.2016\nMember in 1st Disciplinary Committee of Ongole Campus, RGUKT-AP dt 28.01.2017\nMember in Annual Accounts Sub-Committee of R.K.Valley Campus, RGUKT-AP, dt. 09.02.2017\nMember in UG-Admissions Committee of R.K.Valley Campus, RGUKT-AP, dt 20.05.2017\nMember in UG-Admissions Committee for Ongole Campus, RGUKT-AP, dt 15.06.2017\nCoordinator 3rd Convocation Ceremony of R.K.Valley Campus, RGUKT-AP, dt 12.10.2017\nMember in Physical Stock Verification of R.K.Valley Campus, RGUKT-AP, dt: 20.03.2018\nMember in Disciplinary Committee of R.K.Valley Campus, RGUKT-AP, dt: 04.04.2018\nMember in Laptop Receiving Committee of R.K.Valley Campus, RGUKT-AP, dt: 28.04.2018\nMember in UG-Admissions Committee for R.K.Valley Campus, RGUKT-AP, dt 14.06.2018\nMember in UG-Admissions Committee for Ongole Campus, RGUKT-AP, dt 14.06.2018\nMember in Disciplinary Committee of R.K.Valley Campus, RGUKT-AP, dt: 27.10.2018\nMember in UG-Admissions Committee for R.K.Valley Campus, RGUKT-AP, dt 11.07.2019\nMember in UG-Admissions Committee for Ongole Campus, RGUKT-AP, dt 02.08.2019",
      }
    ];
  }

  if (dept.id === "civil" || dept.id === "ce") {
    return [
      {
        id: "fac-hod",
        name: dept.hod,
        designation: "Head of the Department & Associate Professor",
        qualification: "Ph.D. in " + dept.name,
        almaMater: "Indian Institute of Technology (IIT) Madras",
        specialization: dept.highlights[0] || "Structural Design & Infrastructure",
        email: dept.hodEmail,
        phone: "+91 8560 287834 (Ext. HOD)",
        cabin: "Cabin HOD-01, Civil Engineering Block",
        experience: "16+ Years Academic & Research Experience",
        publicationsCount: 28,
        patentsCount: 2,
        researchAreas: [
          "Structural Engineering",
          "Geotechnical Engineering",
          "Smart Infrastructure"
        ],
        coursesTaught: [
          "Structural Analysis",
          "Design of Concrete Structures"
        ],
        officeHours: "Mon-Fri: 10:00 AM - 5:00 PM",
        bio: `${dept.hod} serves as Head of the Department of Civil Engineering at RGUKT R.K. Valley.`,
        gender: "m",
        isHod: true,
        image: "/images/vin.jpeg"
      },
      {
        id: "fac-durga-kishore",
        name: "MR. A V Durga Kishore Reddy",
        designation: "Assistant Professor",
        qualification: "M.Tech",
        almaMater: "JNTUA Anantapuram",
        specialization: "Structural Engineering",
        email: "durgakishorereddy@rguktrkv.ac.in",
        phone: "+91 9700-112233",
        cabin: "Civil Engineering Department",
        experience: "15+ Years",
        publicationsCount: 1,
        patentsCount: 0,
        researchAreas: [
          "Structural Engineering",
          "Special Concretes"
        ],
        coursesTaught: [
          "Structural Engineering"
        ],
        officeHours: "Mon-Fri: 10:00 AM - 5:00 PM",
        bio: "Assistant Professor at RGUKT R.K. Valley since Nov, 2012.",
        gender: "m",
        isHod: false,
        image: "/images/Mr_A_V_Durga_Kishore_Reddy.jpg",
        educationDetails: "M.Tech from JNTUA Anantapuram, 2011\nB.Tech from JNTUA Anantapuram, 2007",
        teachingExperience: "Assistant Professor at RGUKT R.K. Valley since Nov, 2012.\nAssistant Professor at KSRMCE Kadapa (June 2008 to Oct 2012)",
        researchExperience: "Structural Engineering\nSpecial Concretes",
        conferencePapers: "P. R. Mohan, A. V. D. Kishore Reddy (2012), \"Experimental Study on Permeability of Concrete By Replacing Artificial Sand And Adding Admixtures\", (NCETC2012)",
        workshopsAttended: "NPTEL workshop conducted by IIT Madras (2013)\nTEQIP-II sponsored intensive training programme on \"Structural Analysis\" at SVU, Tirupati (2014)\nRefresher Course in engineering (RCC & Steel) at SVU, Tirupati (2015)\nFaculty Development Programme on \"Formulation, Preparation and writing of project proposal for funding agencies\" (2020)\nAttended webinar on \"Advances in Chemical Admixture Systems for Precast concrete\" by Master Builder Solutions (2020)\nRecent developments in non-destructive testing and evaluating of civil engineering structures at MSRIT (2020)",
        administrativePositions: "Warden (03.02.2023 to till date)",
        committeeMemberships: "Civil Works Advisory Committee Member (20.01.2021 to 20.01.2022)\nCivil Dept NBA Coordinator (09.11.2021 to till date)",
      },
      {
        id: "fac-daundkar-ramesh-kailas",
        name: "Mr. Daundkar Ramesh Kailas",
        designation: "Assistant Professor, Head of the Department",
        qualification: "M.Tech",
        almaMater: "IIT Kharagpur",
        specialization: "Hydraulic and Water Resources Engineering",
        email: "ramesh2016@rguktrkv.ac.in",
        phone: "08588-283683",
        cabin: "Civil Engineering Department",
        experience: "14+ Years",
        publicationsCount: 0,
        patentsCount: 0,
        researchAreas: [
          "Applied Hydrology",
          "Water Resource Engineering",
          "Hydraulics of Sediment Transport",
          "Irrigation and Drainage Engineering"
        ],
        coursesTaught: [
          "Engineering Mechanics",
          "Engineering Drawing",
          "Water Resource Engineering",
          "Hydraulic Engineering",
          "Fluid Mechanics",
          "Surveying & Leveling",
          "Mechanics of Solids"
        ],
        officeHours: "Mon-Fri: 10:00 AM - 5:00 PM",
        bio: "Assistant Professor and Head of the Department in Civil Engineering at RGUKT R.K. Valley.",
        gender: "m",
        isHod: true,
        image: "/images/Mr_Daundkar_Ramesh_Kailas.jpg",
        educationDetails: "Masters of Technology in Hydraulic and Water Resources Engineering from IIT Kharagpur (2008-10)\nBachelor of Technology in Agricultural Engineering from K.K.Wagh College of Agricultural Engg, Nasik (2004-08)",
        teachingExperience: "Working as Assistant Professor in Department of Civil Engineering at IIIT R K Valley, RGUKT from 15th Feb 2016 to till date\nWorked as Assistant Professor in Department of Civil Engineering at Rajiv Gandhi University of Knowledge Technology, IIIT RK valley (16/06/2010 to 14-07-2016).",
        administrativePositions: "Currently Working as Institute Engineer from September 2016 at IIIT R K Valley for Academic Year 2016-17.\nCurrently working as Branch Coordinator at IIIT RK Valley, RGUKT for Academic Year 2016-17.\nWorked as Academic Coordinator at IIIT RK Valley, RGUKT for Academic Year 2013-14.\nWorked as Branch Coordinator at IIIT RK Valley, RGUKT from July 2012 to June 2013.\nActed as Member of Discipline Committee at RGUKT Rk Valley (2012-13).\nEstablishment and conduction of Surveying lab, Fluid Mechanics lab, Soil Mechanics & Transportation lab.",
        scholarshipsAwards: "Graduate Aptitude Test for Engineering (GATE 2008): All India Rank: 39 (96.03 percentage)\n2nd Rank in M.tech (Hydraulic and Water Resource Engineering in 2008-2010 batch) at IIT Kharagpur.\nM.H.R.D Scholarship awarded by Government of India for Post Graduation Studies at IIT Kharagpur.",
        extendedBioHtml: `
<h4 style="color: var(--primary-dark); margin-top: 1.5rem; margin-bottom: 0.75rem; font-size: 1.15rem; font-weight: 700;">M.Tech Project</h4>
<p style="margin-bottom: 1.5rem;">Study &amp; Numerical Modeling of local Scour Characteristics Under Low Tail Water Condition Below Stilling Basins. The objective of the study was to carry out the experiments on one bay of a typical diversion structure model to study the effect of different gate opening and tail water conditions on downstream scour. The computational fluid dynamics (CFD) software FLUENT was used to find the water surface profile numerically.</p>

<h4 style="color: var(--primary-dark); margin-top: 1.5rem; margin-bottom: 0.75rem; font-size: 1.15rem; font-weight: 700;">Professional Trainings</h4>
<ul style="list-style-type: disc; margin-left: 1.5rem; margin-bottom: 1.5rem;">
  <li>Trained in Agricultural Processing work for one month (May 2006) at Central Institute of Agricultural Engineering Government of India, Bhopal, MP, India.</li>
  <li>Trained in Farm Machinery and Equipment based works for one month (June 2007) at Southern Farm-Machinery Testing Training Institute, Government of India, Anantpur, AP, India.</li>
</ul>

<h4 style="color: var(--primary-dark); margin-top: 1.5rem; margin-bottom: 0.75rem; font-size: 1.15rem; font-weight: 700;">Special Subjects &amp; Electives taken during M.Tech</h4>
<p style="margin-bottom: 1.5rem;">Applied Hydrology, Free Surface Flow /Open Channel Flow, Hydraulic Structures, Hydropower Engineering, Hydraulics of Sediment Transport, River Engineering, Integrated Watershed Management, Advanced Computational Hydraulics, System Approach To Management.</p>

<h4 style="color: var(--primary-dark); margin-top: 1.5rem; margin-bottom: 0.75rem; font-size: 1.15rem; font-weight: 700;">Subjects studied during B.Tech</h4>
<p style="margin-bottom: 1.5rem;">Hydrology, Fluid Mechanics, Surveying &amp; Leveling, Mechanics of Solid, Soil Mechanics, Environmental Engineering &amp; Renewable Energy, Irrigation &amp; Drainage Engineering, Engineering Drawing &amp; Graphics, Engineering Mechanics</p>
`
      }
    ];
  }

  if (dept.id === "chem") {
    return [
      {
        id: "fac-hod",
        name: dept.hod,
        designation: "Head of the Department & Associate Professor",
        qualification: "Ph.D. in " + dept.name,
        almaMater: "Indian Institute of Technology (IIT) Madras",
        specialization: dept.highlights[0] || "Advanced Research & Engineering Systems",
        email: dept.hodEmail,
        phone: "+91 8560 287834 (Ext. HOD)",
        cabin: "Cabin HOD-01, Academic Block-I",
        experience: "16+ Years Academic & Research Experience",
        publicationsCount: 34,
        patentsCount: 3,
        researchAreas: [
          dept.highlights[0] || "Advanced Systems",
          "Applied Computational Modeling",
          "Interdisciplinary Technology Solutions",
          "Laboratory Instrumentation"
        ],
        coursesTaught: [
          `Advanced ${dept.code} Principles`,
          "Research Methodologies & Design Thinking",
          "Capstone Project Guidance"
        ],
        officeHours: "Mon, Wed & Fri: 3:00 PM - 5:00 PM",
        bio: `${dept.hod} has been spearheading the Department of ${dept.name} with an emphasis on research-driven education, industry collaborations, and modern student laboratory learning.`,
        gender: "f",
        isHod: true,
        image: "/images/vin.jpeg"
      },
      {
        id: "fac-bukke-eswara-naik",
        name: "Dr. Bukke Eswara Naik",
        designation: "Mentor",
        qualification: "M.Sc, B.Ed, Ph.D",
        almaMater: "Rayalaseema University",
        specialization: "Analytical Chemistry",
        email: "beswar2009@rguktrkv.ac.in",
        phone: "08588-283683",
        cabin: "Chemistry Department",
        experience: "16+ Years",
        publicationsCount: 0,
        patentsCount: 0,
        researchAreas: [
          "Spectrophotometric Determination of Drugs",
          "Analytical Reagents for Drugs",
          "Pharmaceutical Formulations"
        ],
        coursesTaught: [
          "PUC-1 Chemistry Theory courses",
          "PUC-2 Chemistry Theory courses",
          "PUC-1 Chemistry - lab courses",
          "PUC-2 Chemistry - lab courses"
        ],
        officeHours: "Mon-Fri: 10:00 AM - 5:00 PM",
        bio: "Faculty in Chemistry at RGUKT, R.K. Valley since 2009.",
        gender: "m",
        isHod: false,
        image: "/images/Dr_Bukke_Eswara_Naik.jpg",
        educationDetails: "Ph.D from Rayalaseema University (Analytical Chemistry), 2020\nM.Phil from V.M.University, Salem\nMaster of Sciences (Chemistry) from Sri Venkateswara University, June, 2004.\nBachelor of Education from Sri Venkateswara University, June, 2007.\nBachelor of Science from Sri Venkateswara University, Oct, 2001.",
        teachingExperience: "Faculty in Chemistry at RGUKT, R.K. Valley since 2009",
        researchExperience: "Spectrophotometric Determination of Drugs by using Analytical Reagents for some selected and widely used drugs in pure and pharmaceutical formulations and in human body fluids. From the obtain results of linearity, correlation coefficient, recovery results, LOD, LOQ, molar absorbity, Sandell's sensitivity values and recovery studies.",
        administrativePositions: "Head of the department Rajiv Gandhi University of Knowledge Technologies-RK Valley, YSR Kadapa, AP from August 2021 to 2022\nAssociate Subject Coordinator Rajiv Gandhi University of Knowledge Technologies-RK Valley, YSR Kadapa, AP during 2016-17\nAssociate Subject Coordinator Rajiv Gandhi University of Knowledge Technologies-RK Valley, YSR Kadapa, AP during 2012-13",
        extendedBioHtml: `
<h4 style="color: var(--primary-dark); margin-top: 1.5rem; margin-bottom: 0.75rem; font-size: 1.15rem; font-weight: 700;">Full Profile</h4>
<p style="margin-bottom: 1.5rem;"><a href="https://www.rguktrkv.ac.in/pdfdoc/EswarNaik_Profile.pdf" target="_blank" rel="noopener noreferrer" style="color: var(--primary-maroon); font-weight: bold; text-decoration: underline;">Click here for Full Profile (PDF)</a></p>
`
      }
    ];
  }

  if (dept.id === "me") {
    return [
      {
        id: "fac-hod",
        name: dept.hod,
        designation: "Head of the Department & Associate Professor",
        qualification: "Ph.D. in " + dept.name,
        almaMater: "Indian Institute of Technology (IIT) Madras",
        specialization: dept.highlights[0] || "Advanced Research & Engineering Systems",
        email: dept.hodEmail,
        phone: "+91 8560 287834 (Ext. HOD)",
        cabin: "Cabin HOD-01, Academic Block-I",
        experience: "16+ Years Academic & Research Experience",
        publicationsCount: 34,
        patentsCount: 3,
        researchAreas: [
          dept.highlights[0] || "Advanced Systems",
          "Applied Computational Modeling",
          "Interdisciplinary Technology Solutions",
          "Laboratory Instrumentation"
        ],
        coursesTaught: [
          `Advanced ${dept.code} Principles`,
          "Research Methodologies & Design Thinking",
          "Capstone Project Guidance"
        ],
        officeHours: "Mon, Wed & Fri: 3:00 PM - 5:00 PM",
        bio: `${dept.hod} has been spearheading the Department of ${dept.name} with an emphasis on research-driven education, industry collaborations, and modern student laboratory learning.`,
        gender: "m",
        isHod: true,
        image: "/images/vin.jpeg"
      },
    ];
  }

  const list: FacultyProfile[] = [
    dept.id === "cse"
      ? cseHodProfile
      : {
      id: "fac-hod",
      name: dept.hod,
      designation: "Head of the Department & Associate Professor",
      qualification: "Ph.D. in " + dept.name,
      almaMater: "Indian Institute of Technology (IIT) Madras",
      specialization: dept.highlights[0] || "Advanced Research & Engineering Systems",
      email: dept.hodEmail,
      phone: "+91 8560 287834 (Ext. HOD)",
      cabin: "Cabin HOD-01, Academic Block-I (First Floor)",
      experience: "16+ Years Academic & Research Experience",
      publicationsCount: 34,
      patentsCount: 3,
      researchAreas: [
        dept.highlights[0] || "Advanced Systems",
        "Applied Computational Modeling",
        "Interdisciplinary Technology Solutions",
        "Laboratory Instrumentation"
      ],
      coursesTaught: [
        `Advanced ${dept.code} Principles`,
        "Research Methodologies & Design Thinking",
        "Capstone Project Guidance"
      ],
      officeHours: "Mon, Wed & Fri: 3:00 PM – 5:00 PM",
      bio: `${dept.hod} has been spearheading the Department of ${dept.name} with an emphasis on research-driven education, industry collaborations, and modern student laboratory learning.`,
      gender: "m",
      isHod: true,
      image: "/images/vin.jpeg"
    }
  ];
  return list;
};

export const cseHodProfile: FacultyProfile = {
  id: "fac-hod",
  name: "Dr. Penugonda Ravi Kumar",
  designation: "Head of the Department & Assistant Professor",
  qualification: "Ph.D (University of AIZU, Japan); M.E (IISc Bangalore)",
  almaMater: "The University of AIZU, Japan / IISc Bangalore",
  specialization: "Big Data Analysis, Data Mining, Machine Learning & Time Series Classification",
  email: "raviua138@rguktrkv.ac.in",
  phone: "+91 8560 287834 (Ext. HOD)",
  cabin: "Department Building of CSE, RGUKT RK Valley",
  experience: "12+ Years Academic & Research Experience",
  publicationsCount: 24,
  patentsCount: 2,
  researchAreas: [
    "Big Data Analysis",
    "Data Mining",
    "Machine Learning",
    "Classification of Time Series Data",
    "Association Rule Mining",
  ],
  coursesTaught: [
    "Data Mining",
    "Formal Languages and Automata Theory",
    "Compiler Design",
    "Pattern Recognition",
    "Database Systems",
  ],
  officeHours: "Mon-Fri: 10:00 AM - 5:00 PM",
  bio: "I currently hold the position of Assistant Professor in the Computer Science and Engineering department at Rajiv Gandhi University of Knowledge Technologies (also known as IIIT – RK Valley), in Andhra Pradesh, India, on a regular basis. I earned my Ph.D. in Computer Science and Engineering from The University of AIZU, Japan, M.E. in Computer Science and Automation from IISc Bangalore, and B.Tech. in CSE from S.V. University College of Engineering, Tirupati. My research focuses on data mining, air pollution and traffic congestion data analytics, recommender systems, and time series classification.",
  gender: "m",
  isHod: true,
  image: "/images/leadership/penugonda-ravi-kumar.jpg",
  educationDetails: "PhD (Computer Science and Engineering) — The University of AIZU, Aizu-wakamatsu, Japan (2020-2023)\nM.E (Computer Science and Automation) — Indian Institute of Science, Bangalore (2011-2013)\nB. Tech (Computer Science and Engineering) — S.V. University College of Engineering, Tirupati (2006-2010)",
  teachingExperience: "Assistant Professor (regular basis) in RGUKT- RK Valley campus since 28th January 2017 to till date. Courses covered: Data Mining, Formal Languages and Automata Theory, and Compiler Design.\nLecturer (contractual basis) in RGUKT- RK Valley campus from 3rd July, 2013 to 27th January, 2017.",
  administrativePositions: "Head of the Department, CSE\nIT Infrastructure Coordinator (14-09-2023 to till date; 01-07-2018 to 16-09-2020)\nAssociate IT Infrastructure Coordinator (2016–2018)\nM. Tech Central Coordinator (2014–2016)\nBranch Examination Coordinator (2013–2014)",
  journalPapers: "1. P. Likhitha, P. Ravikumar, D. Saxena, R. U. Kiran and Y. Watanobe, \"k-PFPMiner: Top-k Periodic Frequent Patterns in Big Temporal Databases,\" IEEE Access, vol. 11, pp. 119033-119044, 2023.\n2. Pamalla, V., Rage, U.K., Penugonda, R. et al. \"A fundamental approach to discover closed periodic-frequent patterns in very large temporal databases.\" Appl Intell 53, 27344–27373 (2023).\n3. Uday Kiran, R., Veena, P., Ravikumar, P. et al. \"HDSHUI-miner: a novel algorithm for discovering spatial high-utility itemsets in high-dimensional spatiotemporal databases.\" Appl Intell 53, 8536–8561 (2023).\n4. H. N. Dao, P. Ravikumar et al., \"Finding Stable Periodic-Frequent Itemsets in Big Columnar Databases,\" IEEE Access, vol. 11, pp. 12504-12524, 2023.\n5. Kiran RU, Veena P, Ravikumar P et al. \"Efficient Discovery of Partial Periodic Patterns in Large Temporal Databases.\" Electronics, 2022; 11(10):1523.\n6. Watanobe, Y., Rahman, M.M., Matsumoto, T., Rage, U.K., Ravikumar, P. \"Online judge system: Requirements, architecture, and experiences.\" IJSEKE 32(06), 917–946 (2022).\n7. Ravikumar P et al. \"Efficient Discovery of Periodic-Frequent Patterns in Columnar Temporal Databases.\" Electronics, 2021; 10(12):1478.\n8. Veena Pamalla, Uday Kiran Rage, Ravikumar Penugonda et al. \"3P-ECLAT: Mining partial periodic patterns in columnar temporal databases.\" Applied Intelligence.",
  conferencePapers: "1. Palla Likhitha, Penugonda Ravikumar et al. \"Discovering Top-k Periodic-Frequent Patterns in Very Large Temporal Databases.\" BDA 2022, Springer, pp. 200–210.\n2. Ravikumar, P. et al. \"Towards Efficient Discovery of Partial Periodic Patterns in Columnar Temporal Databases.\" ACIIDS 2022, LNCS vol 13758.\n3. P. Ravikumar et al. \"Discovering Geo-referenced Periodic-Frequent Patterns in Geo-referenced Time Series Databases.\" IEEE DSAA 2022, pp. 1-10.\n4. Hong N. Dao, Penugonda Ravikumar et al. \"Towards Efficient Discovery of Stable Periodic Patterns in Big Columnar Temporal Databases.\" IEA/AIE 2022, LNCS vol 13343.\n5. Veena, Pamalla, Ravikumar, Penugonda et al. \"Discovering Fuzzy Geo-referenced Periodic-Frequent Patterns.\" FUZZ-IEEE 2022.\n6. P. Ravikumar et al. \"A Novel Parameter-Free Energy Efficient Fuzzy Nearest Neighbor Classifier for Time Series Data.\" FUZZ-IEEE 2021.\n7. Likhitha, P., Ravikumar, P. et al. \"Discovering Closed Periodic-Frequent Patterns in Very Large Temporal Databases.\" IEEE BigData 2020.\n8. P. Ravikumar and V. S. Devi, \"Weighted feature-based classification of time series data.\" IEEE CIDM 2014.",
  extendedBioHtml: `<p style="margin-bottom:1rem;"><a href="https://www.rguktrkv.ac.in/pdfdoc/RAVIP_Profile.pdf" target="_blank" rel="noopener noreferrer" style="color:var(--primary-maroon);font-weight:700;">Click here for full PDF profile ↗</a></p>
<h4 style="color: var(--primary-dark); margin-top: 1rem; margin-bottom: 0.5rem; font-weight: 700;">Books &amp; Book Chapters</h4>
<ul style="list-style-type: disc; margin-left: 1.5rem; margin-bottom: 1rem;">
  <li>Machine Learning and Artificial Intelligence Application — Dr. G. Preethi, Mr. Monelli Ayyavaraiah, Dr. Penugonda Ravi Kumar</li>
  <li>Discovering Fuzzy Periodic Patterns in Quantitative Temporal Databases — Springer, Singapore (2021)</li>
</ul>
<h4 style="color: var(--primary-dark); margin-top: 1rem; margin-bottom: 0.5rem; font-weight: 700;">Patents Applied</h4>
<ul style="list-style-type: disc; margin-left: 1.5rem;">
  <li>Application No. 202241076114 A: "ENSEMBLE CLASSIFICATION BASED COVID-19 DIAGNOSIS FROM CHEST X-RAYS AND CT IMAGES" (Published 13/01/2023, India)</li>
  <li>"TIME SERIES CLASSIFYING DEVICE, TIME SERIES CLASSIFYING PROGRAM, AND TIME SERIES CLASSIFYING METHOD" (University of AIZU)</li>
</ul>`,
};
