import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";
import { getAllFacultyRecords, getDepartmentFaculty, FacultyProfile } from "@/data/facultyData";
import { RGUKT_DATA } from "@/data/rguktData";

function getFreshRecords(): FacultyProfile[] {
  try {
    const filePath = path.resolve(process.cwd(), "src/data/faculty_records.json");
    if (fs.existsSync(filePath)) {
      const content = fs.readFileSync(filePath, "utf-8");
      const parsed = JSON.parse(content);
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed as FacultyProfile[];
      }
    }
  } catch {}
  return getAllFacultyRecords();
}

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const deptId = searchParams.get("dept");
    const freshRecords = getFreshRecords();

    if (deptId) {
      const targetId = deptId.toLowerCase();
      const dept = RGUKT_DATA.departments.find(
        (d) => d.id.toLowerCase() === targetId || 
               (targetId === "civil" && d.id === "ce") || 
               (targetId === "ce" && d.id === "civil")
      );
      if (dept) {
        const matches = freshRecords.filter((f) => {
          const fDeptId = (f.departmentId || "").toLowerCase();
          const fDeptName = (f.department || "").toLowerCase();
          return (
            fDeptId === targetId ||
            (targetId === "ce" && (fDeptId === "civil" || fDeptId === "ce")) ||
            (targetId === "civil" && (fDeptId === "civil" || fDeptId === "ce")) ||
            fDeptName === dept.name.toLowerCase()
          );
        });

        const result = matches.length > 0 ? matches : getDepartmentFaculty(dept);
        return NextResponse.json(result, {
          headers: {
            "Cache-Control": "no-store, max-age=0"
          }
        });
      }
    }

    return NextResponse.json(freshRecords, {
      headers: {
        "Cache-Control": "no-store, max-age=0"
      }
    });
  } catch (err: any) {
    return NextResponse.json({ error: err?.message || "Failed to fetch faculty" }, { status: 500 });
  }
}
