import { NextResponse } from "next/server";
import { collection, getDocs } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { FacultyProfile } from "@/data/facultyData";
import { RGUKT_DATA } from "@/data/rguktData";

async function getFreshRecords(): Promise<FacultyProfile[]> {
  const snap = await getDocs(collection(db, "faculty"));
  const list = snap.docs.map((doc) => ({ id: doc.id, ...doc.data() } as FacultyProfile & { employeeId?: string }));
  return list.sort((a, b) => {
    const getSortKey = (item: any) => {
      const raw = String(item.employeeId || (item.id && item.id.includes("-") ? item.id.split("-").pop() : "") || "").trim();
      const digits = raw.replace(/\D/g, "");
      if (digits.length >= 3) {
        return { year: parseInt(digits.slice(1, 3), 10), full: parseInt(digits, 10) };
      }
      return { year: 999, full: Number.MAX_SAFE_INTEGER };
    };
    const ka = getSortKey(a);
    const kb = getSortKey(b);
    if (ka.year !== kb.year) return ka.year - kb.year;
    if (ka.full !== kb.full) return ka.full - kb.full;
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
            (targetId === "aiml" && fDeptId === "cse") ||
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
