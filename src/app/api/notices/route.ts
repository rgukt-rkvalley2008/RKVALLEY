import { NextResponse } from "next/server";
import { collection, getDocs } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { RGUKT_DATA } from "@/data/rguktData";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const category = searchParams.get("category");
  const query = searchParams.get("q");

  const snap = await getDocs(collection(db, "notices"));
  let notices = snap.docs.map((doc) => ({ id: doc.id, ...doc.data() } as (typeof RGUKT_DATA.notices)[number]));

  if (category && category !== "All") {
    notices = notices.filter(
      (n) => n.category.toLowerCase() === category.toLowerCase() || n.tag.toLowerCase().includes(category.toLowerCase())
    );
  }

  if (query) {
    const q = query.toLowerCase();
    notices = notices.filter(
      (n) => n.title.toLowerCase().includes(q) || n.summary.toLowerCase().includes(q)
    );
  }

  return NextResponse.json({
    status: "success",
    total: notices.length,
    data: notices
  });
}
