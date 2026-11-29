import { Temporal } from '@js-temporal/polyfill';
(globalThis as unknown as { Temporal: typeof Temporal }).Temporal = Temporal;
import { prisma } from "./src/lib/prisma";

async function main() {
  const email = "admin@rgukt.ac.in"; 
  
  const existingUser = await prisma.orm.public.User.where({ email }).first();
  if (existingUser) {
    console.log("Admin user already exists!");
  } else {
    await prisma.orm.public.User.create({
      email,
      password: "password123", // Using a default password since they can change it
      role: "ADMIN",
      name: "System Admin"
    });
    console.log("Admin user created successfully!");
    console.log("Email:", email);
    console.log("Password:", "password123");
  }
}

main().catch(console.error).finally(() => {
  prisma.close().catch(console.error);
});
