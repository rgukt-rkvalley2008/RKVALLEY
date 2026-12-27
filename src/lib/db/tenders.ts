"use server";

import { collection, getDocs } from "firebase/firestore";
import { db } from "../firebase";
import { Tender } from "../../data/rguktData";

export async function fetchTenders(): Promise<Tender[]> {
  const snap = await getDocs(collection(db, "tenders"));
  const tenders = snap.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
  
  // Map Prisma result back to plain objects matching frontend Type
  return tenders.map((t: any) => ({
    id: String(t.id ?? ""),
    refNo: String(t.refNo ?? ""),
    title: String(t.title ?? ""),
    category: String(t.category ?? "Equipment"),
    publishDate: t.publishDate ? String(t.publishDate).split("T")[0] : "",
    closingDate: t.closingDate ? String(t.closingDate).split("T")[0] : "",
    emd: String(t.emd ?? ""),
    status: t.status as "Active" | "Under Evaluation" | "Awarded",
    docUrl: String(t.docUrl ?? "")
  }));
}
