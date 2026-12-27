import { Temporal } from '@js-temporal/polyfill';
(globalThis as unknown as { Temporal: typeof Temporal }).Temporal = Temporal;
import crypto from "crypto";
import { prisma } from "./src/lib/prisma";

function hashPassword(plain: string): string {
  const salt = crypto.randomBytes(16).toString("hex");
  const derived = crypto.scryptSync(plain, salt, 64).toString("hex");
  return `scrypt$${salt}$${derived}`;
}

async function main() {
  const email = "admin@rgukt.ac.in"; 
  
  const existingUser = await prisma.orm.public.User.where({ email }).first();
  if (existingUser) {
    console.log("Admin user already exists!");
  } else {
    await prisma.orm.public.User.create({
      email,
      password: hashPassword("password123"), // Hashed default password
      role: "ADMIN",
      name: "System Admin"
    });
    console.log("Admin user created successfully!");
    console.log("Email:", email);
    console.log("Password:", "password123");
  }

  const facultyEmail = "faculty@rgukt.ac.in";
  const existingFaculty = await prisma.orm.public.User.where({ email: facultyEmail }).first();
  if (existingFaculty) {
    console.log("Demo faculty user already exists!");
  } else {
    await prisma.orm.public.User.create({
      email: facultyEmail,
      password: hashPassword("faculty123"),
      role: "FACULTY",
      name: "Demo Faculty",
    });
    console.log("Demo faculty user created successfully!");
    console.log("Email:", facultyEmail);
    console.log("Password:", "faculty123");
  }
}

main().catch(console.error).finally(() => {
  prisma.close().catch(console.error);
});
