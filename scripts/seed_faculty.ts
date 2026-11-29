import { RGUKT_DATA } from "../src/data/rguktData";
import { getDepartmentFaculty } from "../src/data/facultyData";
import fs from "fs";
import path from "path";

const allFaculty: any[] = [];

for (const dept of RGUKT_DATA.departments) {
  const facs = getDepartmentFaculty(dept);
  facs.forEach((f) => {
    // Determine unique id
    let uniqueId = f.id;
    if (f.id === "fac-hod") {
      uniqueId = `${dept.id}-hod`;
    } else if (f.id.startsWith("fac-") && f.id.length <= 6) {
      uniqueId = `${dept.id}-${f.id}`;
    }

    allFaculty.push({
      ...f,
      id: uniqueId,
      originalId: f.id,
      departmentId: dept.id,
      department: dept.name,
      coursesTaught: Array.isArray(f.coursesTaught) ? f.coursesTaught : [],
      researchAreas: Array.isArray(f.researchAreas) ? f.researchAreas : [],
      publicationsCount: Number(f.publicationsCount || 0),
      patentsCount: Number(f.patentsCount || 0),
      almaMater: f.almaMater || "",
      phone: f.phone || "+91 8588-283687",
      cabin: f.cabin || "Department Block",
      officeHours: f.officeHours || "Mon-Fri: 10:00 AM - 5:00 PM",
      gender: f.gender || "m",
      isHod: Boolean(f.isHod),
      image: f.image || ""
    });
  });
}

const p1 = path.resolve(process.cwd(), "src/data/faculty_records.json");
const p2 = path.resolve(process.cwd(), "admin-panel/src/data/faculty_records.json");

fs.mkdirSync(path.dirname(p1), { recursive: true });
fs.writeFileSync(p1, JSON.stringify(allFaculty, null, 2), "utf-8");

fs.mkdirSync(path.dirname(p2), { recursive: true });
fs.writeFileSync(p2, JSON.stringify(allFaculty, null, 2), "utf-8");

console.log("SEEDED_FACULTY_COUNT=" + allFaculty.length);
