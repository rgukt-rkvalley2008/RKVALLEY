import { NextResponse } from "next/server";
import { collection, getDocs } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { RGUKT_DATA } from "@/data/rguktData";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const status = searchParams.get("status");
  const query = searchParams.get("q");

  const snap = await getDocs(collection(db, "tenders"));
  let tenders = snap.docs.map((doc) => ({ id: doc.id, ...doc.data() } as (typeof RGUKT_DATA.tenders)[number]));

  if (status && status !== "All") {
    tenders = tenders.filter(
      (t) => t.status.toLowerCase() === status.toLowerCase()
    );
  }

  if (query) {
    const q = query.toLowerCase();
    tenders = tenders.filter(
      (t) =>
        t.title.toLowerCase().includes(q) ||
        t.refNo.toLowerCase().includes(q) ||
        t.category.toLowerCase().includes(q)
    );
  }

  return NextResponse.json({
    status: "success",
    total: tenders.length,
    data: tenders
  });
}
