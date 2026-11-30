"use server";

import { prisma } from "../../../../src/lib/prisma";
import { Tender } from "../../types";
import { requireSession } from "../session";

export async function fetchTenders(): Promise<Tender[]> {
  const tenders = await prisma.orm.public.Tender.orderBy((t) => t.publishDate.desc()).all();
  return tenders.map((t: any) => ({
    id: String(t.id ?? ""),
    refNo: String(t.refNo ?? ""),
    title: String(t.title ?? ""),
    category: String(t.category ?? "Equipment"),
    publishDate: t.publishDate ? String(t.publishDate).split("T")[0] : "",
    closingDate: t.closingDate ? String(t.closingDate).split("T")[0] : "",
    emd: String(t.emd ?? ""),
    status: String(t.status ?? "Active"),
    docUrl: String(t.docUrl ?? "")
  }));
}

function validateTenderInput(data: Partial<Tender>, requireAll: boolean) {
  if (requireAll && (!data.refNo?.trim() || !data.title?.trim())) {
    throw new Error("Reference number and title are required.");
  }
  if (data.title !== undefined && data.title.trim().length > 500) {
    throw new Error("Tender title is too long.");
  }
}

export async function createTender(tender: Omit<Tender, "id">): Promise<string> {
  await requireSession(["admin"]);
  validateTenderInput(tender, true);
  const created = await prisma.orm.public.Tender.create({
    ...tender,
    status: tender.status || "Active"
  });
  return String(created.id);
}

export async function deleteTender(id: string): Promise<void> {
  await requireSession(["admin"]);
  if (!id?.trim()) throw new Error("Tender ID is required.");
  await prisma.orm.public.Tender.where({ id }).delete();
}

export async function updateTender(id: string, data: Partial<Tender>): Promise<void> {
  await requireSession(["admin"]);
  if (!id?.trim()) throw new Error("Tender ID is required.");
  validateTenderInput(data, false);
  await prisma.orm.public.Tender.where({ id }).update(data as any);
}
