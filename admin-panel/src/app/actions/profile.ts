"use server";

import { prisma } from "../../../../src/lib/prisma";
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
  qualification: string;
  cabin: string;
  experience: string;
  specialization: string;
  bio: string;
}

const FACULTY_FILE_PATH = path.join(process.cwd(), "src", "data", "faculty_records.json");

async function ensureFacultyFile(): Promise<AdminFacultyItem[]> {
  try {
    const data = await fs.readFile(FACULTY_FILE_PATH, "utf-8");
    return JSON.parse(data);
  } catch {
    // Initial seeded faculty members
    const initial: AdminFacultyItem[] = [
      {
        id: "fac-1",
        name: "Dr. A. Job Roger Binny",
        email: "rogerbinny@rguktrkv.ac.in",
        phone: "+91 8588-283687",
        designation: "Head of the Department, Mentor",
        department: "Biological Sciences",
        qualification: "M.Sc., B.Ed., Ph.D",
        cabin: "Biology Department Office, Room 102",
        experience: "17+ Years",
        specialization: "Botany-Biodiversity, Plant Systematics",
        bio: "Specializing in Angiosperm Taxonomy, Biodiversity conservation and medicinal plant analysis."
      },
      {
        id: "fac-2",
        name: "Dr. K. Srinivas Rao",
        email: "srinivas@rguktrkv.ac.in",
        phone: "+91 8588-283688",
        designation: "Associate Professor",
        department: "Computer Science & Engineering",
        qualification: "M.Tech., Ph.D",
        cabin: "CSE Department, Room 304",
        experience: "12+ Years",
        specialization: "Artificial Intelligence, Distributed Systems",
        bio: "Active researcher in deep learning architectures, cloud computing networks and data engineering."
      },
      {
        id: "fac-3",
        name: "Dr. P. Rajesh Kumar",
        email: "rajesh@rguktrkv.ac.in",
        phone: "+91 8588-283689",
        designation: "Assistant Professor & HoD",
        department: "Electronics & Communication Engineering",
        qualification: "M.Tech, Ph.D (IIT Madras)",
        cabin: "ECE Block, Room 201",
        experience: "10+ Years",
        specialization: "VLSI Design, Signal Processing",
        bio: "Focusing on low-power digital IC design, FPGA architectures, and embedded IoT systems."
      }
    ];
    try {
      await fs.mkdir(path.dirname(FACULTY_FILE_PATH), { recursive: true });
      await fs.writeFile(FACULTY_FILE_PATH, JSON.stringify(initial, null, 2), "utf-8");
    } catch {}
    return initial;
  }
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

  if (record.id) {
    const idx = list.findIndex(f => f.id === record.id);
    if (idx >= 0) {
      savedItem = { ...list[idx], ...record, id: record.id };
      list[idx] = savedItem;
    } else {
      savedItem = { ...record, id: `fac-${Date.now()}` };
      list.unshift(savedItem);
    }
  } else {
    savedItem = { ...record, id: `fac-${Date.now()}` };
    list.unshift(savedItem);
  }

  await fs.mkdir(path.dirname(FACULTY_FILE_PATH), { recursive: true });
  await fs.writeFile(FACULTY_FILE_PATH, JSON.stringify(list, null, 2), "utf-8");
  return { success: true, item: savedItem };
}

export async function deleteFacultyRecord(id: string): Promise<{ success: boolean }> {
  const list = await ensureFacultyFile();
  const filtered = list.filter(f => f.id !== id);
  await fs.writeFile(FACULTY_FILE_PATH, JSON.stringify(filtered, null, 2), "utf-8");
  return { success: true };
}
