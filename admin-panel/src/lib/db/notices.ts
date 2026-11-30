"use server";

import { prisma } from "../../../../src/lib/prisma";
import { Notice } from "../../types";
import { requireSession } from "../session";

export async function fetchNotices(): Promise<Notice[]> {
  const notices = await prisma.orm.public.Notice.orderBy((n) => n.date.desc()).all();
  return notices.map((n: any) => ({
    id: String(n.id ?? ""),
    title: String(n.title ?? ""),
    category: String(n.category ?? "Academic"),
    date: n.date ? String(n.date).split("T")[0] : "",
    urgent: Boolean(n.urgent),
    tag: String(n.tag ?? ""),
    summary: String(n.summary ?? ""),
    pdfName: String(n.pdfName ?? ""),
    size: String(n.size ?? "")
  }));
}

function validateNoticeInput(data: Partial<Notice>, requireAll: boolean) {
  if (requireAll && (!data.title?.trim() || !data.category?.trim() || !data.date?.trim())) {
    throw new Error("Title, category, and date are required.");
  }
  if (data.title !== undefined && data.title.trim().length > 500) {
    throw new Error("Notice title is too long.");
  }
  if (data.summary !== undefined && data.summary.length > 20000) {
    throw new Error("Notice summary is too long.");
  }
}

export async function createNotice(notice: Omit<Notice, "id">): Promise<string> {
  await requireSession(["admin"]);
  validateNoticeInput(notice, true);
  const created = await prisma.orm.public.Notice.create(notice);
  return String(created.id);
}

export async function deleteNotice(id: string): Promise<void> {
  await requireSession(["admin"]);
  if (!id?.trim()) throw new Error("Notice ID is required.");
  await prisma.orm.public.Notice.where({ id }).delete();
}

export async function updateNotice(id: string, data: Partial<Notice>): Promise<void> {
  await requireSession(["admin"]);
  if (!id?.trim()) throw new Error("Notice ID is required.");
  validateNoticeInput(data, false);
  await prisma.orm.public.Notice.where({ id }).update(data as any);
}
