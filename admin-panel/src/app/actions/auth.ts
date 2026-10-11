"use server";

import { prisma } from "../../../../src/lib/prisma";

export async function verifyUserLogin(email: string, password?: string) {
  const emailId = email.trim().toLowerCase();
  
  // Try to find the user in the PostgreSQL database
  const user = await prisma.orm.public.User.where({ email: emailId }).first();

  if (user) {
    if (password && user.password !== password) {
       return { success: false, error: "Invalid password." };
    }
    return { success: true, role: user.role };
  } else {
    return { success: false, error: "Email not found in the database." };
  }
}
