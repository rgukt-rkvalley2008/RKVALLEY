"use server";

import { collection, getDocs } from "firebase/firestore";
import { db } from "../firebase";
import { Notice } from "../../data/rguktData";

export async function fetchNotices(): Promise<Notice[]> {
  const snap = await getDocs(collection(db, "notices"));
  const notices = snap.docs.map((doc) => ({ id: doc.id, ...doc.data() }));

  const sorted = [...notices].sort((a: any, b: any) => {
    const aDateStr = a.date ? String(a.date).split("T")[0] : "";
    const bDateStr = b.date ? String(b.date).split("T")[0] : "";
    if (aDateStr !== bDateStr) {
      return bDateStr.localeCompare(aDateStr);
    }
    const aCreated = a.createdAt ? new Date(String(a.createdAt)).getTime() : 0;
    const bCreated = b.createdAt ? new Date(String(b.createdAt)).getTime() : 0;
    return bCreated - aCreated;
  });

  return sorted.map((n: any) => ({
    id: String(n.id ?? ""),
    title: String(n.title ?? ""),
    category: n.category as "Admissions" | "Academic" | "Examinations" | "Recruitment" | "Tenders" | "Events" | "News",
    date: n.date ? String(n.date).split("T")[0] : "",
    urgent: Boolean(n.urgent),
    tag: String(n.tag ?? ""),
    summary: String(n.summary ?? ""),
    pdfName: String(n.pdfName ?? ""),
    size: String(n.size ?? "")
  }));
}
