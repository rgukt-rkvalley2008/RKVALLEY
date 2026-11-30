import { NextRequest, NextResponse } from "next/server";
import { mkdir, writeFile } from "fs/promises";
import path from "path";
import { getSession } from "../../../lib/session";

const MAX_FILE_SIZE_BYTES = 25 * 1024 * 1024; // 25 MB

function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  const kb = bytes / 1024;
  if (kb < 1024) return `${kb.toFixed(1)} KB`;
  const mb = kb / 1024;
  return `${mb.toFixed(2).replace(/\.00$/, "")} MB`;
}

export async function POST(req: NextRequest) {
  try {
    const session = await getSession();
    if (!session || session.role !== "admin") {
      return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
    }

    const formData = await req.formData();
    const file = formData.get("file");

    if (!file || !(file instanceof File)) {
      return NextResponse.json({ error: "No PDF file provided." }, { status: 400 });
    }

    const isPdf =
      file.type === "application/pdf" || file.name.toLowerCase().endsWith(".pdf");
    if (!isPdf) {
      return NextResponse.json({ error: "Only PDF files are allowed." }, { status: 400 });
    }

    if (file.size > MAX_FILE_SIZE_BYTES) {
      return NextResponse.json(
        { error: "PDF file exceeds the 25 MB limit." },
        { status: 400 }
      );
    }

    const rawName = path.basename(file.name);
    const safeName = rawName.replace(/[^a-zA-Z0-9._-]/g, "_");
    const uploadDir = path.resolve(process.cwd(), "..", "public", "pdfdoc");

    const bytes = Buffer.from(await file.arrayBuffer());
    if (bytes.subarray(0, 5).toString("ascii") !== "%PDF-") {
      return NextResponse.json(
        { error: "Invalid PDF file signature." },
        { status: 400 }
      );
    }

    await mkdir(uploadDir, { recursive: true });
    await writeFile(path.join(uploadDir, safeName), bytes);

    return NextResponse.json({
      fileName: safeName,
      url: `/pdfdoc/${safeName}`,
      size: formatFileSize(file.size),
    });
  } catch (err) {
    console.error("PDF upload failed:", err);
    return NextResponse.json(
      { error: "Failed to upload PDF file." },
      { status: 500 }
    );
  }
}
