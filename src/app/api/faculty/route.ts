import { NextResponse } from "next/server";
import { collection, getDocs } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { FacultyProfile } from "@/data/facultyData";
import { RGUKT_DATA } from "@/data/rguktData";

async function getFreshRecords(): Promise<FacultyProfile[]> {
  const snap = await getDocs(collection(db, "faculty"));
  const list = snap.docs.map((doc) => ({ id: doc.id, ...doc.data() } as FacultyProfile & { employeeId?: string }));
  return list.sort((a, b) => {
    const aNum = parseInt(String(a.employeeId || ""), 10);
    const bNum = parseInt(String(b.employeeId || ""), 10);
    if (!isNaN(aNum) && !isNaN(bNum)) return aNum - bNum;
    if (!isNaN(aNum)) return -1;
    if (!isNaN(bNum)) return 1;
    return (a.name || "").localeCompare(b.name || "");
  });
}

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const deptId = searchParams.get("dept");
    const freshRecords = await getFreshRecords();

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

        return NextResponse.json(matches, {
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
