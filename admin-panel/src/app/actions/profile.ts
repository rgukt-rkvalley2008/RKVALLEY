"use server";

import { prisma } from "../../../../src/lib/prisma";
import { revalidatePath } from "next/cache";
import fs from "fs/promises";
import path from "path";

export interface UserProfileData {
  id: string;
  email: string;
  name: string;
  role: string;
  department?: string;
  phone?: string;
  designation?: string;
  cabin?: string;
  bio?: string;
}

export interface AdminFacultyItem {
  id: string;
  name: string;
  email: string;
  phone: string;
  designation: string;
  department: string;
  departmentId?: string;
  qualification: string;
  almaMater?: string;
  cabin: string;
  experience: string;
  specialization: string;
  bio: string;
  publicationsCount?: number;
  patentsCount?: number;
  researchAreas?: string[];
  coursesTaught?: string[];
  officeHours?: string;
  gender?: "m" | "f";
  isHod?: boolean;
  image?: string;
  educationDetails?: string;
  teachingExperience?: string;
  researchExperience?: string;
  booksPublished?: string;
  journalPapers?: string;
  conferencePapers?: string;
  workshopsAttended?: string;
  refresherCourses?: string;
  scholarshipsAwards?: string;
  administrativePositions?: string;
  committeeMemberships?: string;
  originalId?: string;
}

const DEPT_ID_MAP: Record<string, string> = {
  "Artificial Intelligence and Machine Learning": "aiml",
  "AI & ML": "aiml",
  "Chemical Engineering": "che",
  "Civil Engineering": "ce",
  "Computer Science and Engineering": "cse",
  "Computer Science & Engineering": "cse",
  "Electrical and Electronics Engineering": "eee",
  "Electrical & Electronics Engineering": "eee",
  "Electronics and Communications Engineering": "ece",
  "Electronics & Communication Engineering": "ece",
  "Mechanical Engineering": "me",
  "Metallurgical & Materials Engineering": "mme",
  "Metallurgical and Materials Engineering": "mme",
  "Mathematics": "maths",
  "Mathematics & Sciences": "maths",
  "Physics": "physics",
  "Chemistry": "chem",
  "Bio-Sciences": "bio",
  "Biological Sciences": "bio",
  "Humanities & Social Sciences": "humanities",
  "Humanities and Social Sciences": "humanities"
};

function getTargetFilePaths(): string[] {
  const cwd = process.cwd();
  const root = cwd.includes("admin-panel") ? path.resolve(cwd, "..") : cwd;
  return [
    path.resolve(root, "src/data/faculty_records.json"),
    path.resolve(root, "admin-panel/src/data/faculty_records.json")
  ];
}

async function ensureFacultyFile(): Promise<AdminFacultyItem[]> {
  const targets = getTargetFilePaths();
  for (const p of targets) {
    try {
      const data = await fs.readFile(p, "utf-8");
      const parsed = JSON.parse(data);
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed;
      }
    } catch {}
  }

  // If no file yet, return empty list
  return [];
}

export async function getUserProfile(email: string): Promise<UserProfileData | null> {
  try {
    const user = await prisma.orm.public.User.where({ email: email.trim().toLowerCase() }).first();
    if (!user) return null;
    return {
      id: String(user.id),
      email: String(user.email),
      name: String(user.name || "Administrator"),
      role: String(user.role || "ADMIN")
    };
  } catch (err) {
    console.error("Failed to get user profile:", err);
    return null;
  }
}

export async function updateUserProfile(data: {
  email: string;
  name: string;
  currentPassword?: string;
  newPassword?: string;
}): Promise<{ success: boolean; message: string }> {
  try {
    const user = await prisma.orm.public.User.where({ email: data.email.trim().toLowerCase() }).first();
    if (!user) {
      return { success: false, message: "User not found in system." };
    }

    if (data.newPassword) {
      if (!data.currentPassword) {
        return { success: false, message: "Please enter your current password to set a new one." };
      }
      if (user.password !== data.currentPassword) {
        return { success: false, message: "Current password does not match." };
      }
      if (data.newPassword.length < 6) {
        return { success: false, message: "New password must be at least 6 characters long." };
      }
    }

    const updatePayload: Record<string, any> = {
      name: data.name
    };

    if (data.newPassword) {
      updatePayload.password = data.newPassword;
    }

    await prisma.orm.public.User.where({ id: user.id }).update(updatePayload);
    return { success: true, message: "Profile updated successfully!" };
  } catch (err: any) {
    console.error("Error updating user profile:", err);
    return { success: false, message: err?.message || "Failed to update profile." };
  }
}

export async function getFacultyRecords(): Promise<AdminFacultyItem[]> {
  return await ensureFacultyFile();
}

export async function saveFacultyRecord(record: Omit<AdminFacultyItem, "id"> & { id?: string }): Promise<{ success: boolean; item: AdminFacultyItem }> {
  const list = await ensureFacultyFile();
  let savedItem: AdminFacultyItem;

  const deptId = record.departmentId || DEPT_ID_MAP[record.department] || "cse";

  if (record.id) {
    const idx = list.findIndex(f => f.id === record.id || f.originalId === record.id);
    if (idx >= 0) {
      savedItem = {
        ...list[idx],
        ...record,
        id: list[idx].id,
        departmentId: deptId
      };
      list[idx] = savedItem;
    } else {
      savedItem = {
        ...record,
        id: record.id || `${deptId}-fac-${Date.now()}`,
        departmentId: deptId
      };
      list.unshift(savedItem);
    }
  } else {
    savedItem = {
      ...record,
      id: `${deptId}-fac-${Date.now()}`,
      departmentId: deptId
    };
    list.unshift(savedItem);
  }

  // Write to both targets to sync with main website immediately
  const targets = getTargetFilePaths();
  const serialized = JSON.stringify(list, null, 2);
  for (const t of targets) {
    try {
      await fs.mkdir(path.dirname(t), { recursive: true });
      await fs.writeFile(t, serialized, "utf-8");
    } catch (err) {
      console.error(`Error saving to ${t}:`, err);
    }
  }

  try {
    revalidatePath("/faculty-profile");
  } catch {}

  return { success: true, item: savedItem };
}

export async function deleteFacultyRecord(id: string): Promise<{ success: boolean }> {
  const list = await ensureFacultyFile();
  const filtered = list.filter(f => f.id !== id && f.originalId !== id);
  const serialized = JSON.stringify(filtered, null, 2);
  const targets = getTargetFilePaths();
  for (const t of targets) {
    try {
      await fs.writeFile(t, serialized, "utf-8");
    } catch (err) {
      console.error(`Error deleting from ${t}:`, err);
    }
  }

  try {
    revalidatePath("/faculty-profile");
  } catch {}

  return { success: true };
}
