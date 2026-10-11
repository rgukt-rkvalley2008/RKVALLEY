"use server";

import { prisma } from "../prisma";
import { Tender } from "../../data/rguktData";

export async function fetchTenders(): Promise<Tender[]> {
  const tenders = await prisma.orm.public.Tender.orderBy((t) => t.publishDate.desc()).all();
  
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
