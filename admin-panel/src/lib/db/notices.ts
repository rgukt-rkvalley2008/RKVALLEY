"use server";

import { prisma } from "../../../../src/lib/prisma";
import { Notice } from "../../types";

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

export async function createNotice(notice: Omit<Notice, "id">): Promise<string> {
  const created = await prisma.orm.public.Notice.create(notice);
  return String(created.id);
}

export async function deleteNotice(id: string): Promise<void> {
  await prisma.orm.public.Notice.where({ id }).delete();
}

export async function updateNotice(id: string, data: Partial<Notice>): Promise<void> {
  await prisma.orm.public.Notice.where({ id }).update(data as any);
}
