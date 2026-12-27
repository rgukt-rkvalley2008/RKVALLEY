import { Temporal } from '@js-temporal/polyfill';
(globalThis as unknown as { Temporal: typeof Temporal }).Temporal = Temporal;
import postgres from '@prisma/orm-postgres/runtime';
import type { Contract } from '../../prisma/schema.d';
import contractJson from '../../prisma/schema.json' with { type: 'json' };

const databaseUrl = process.env.DATABASE_URL;
if (!databaseUrl) {
  throw new Error('DATABASE_URL environment variable is required.');
}

const globalForPrisma = globalThis as unknown as {
  prisma: ReturnType<typeof postgres<Contract>> | undefined;
};

export const prisma = globalForPrisma.prisma ?? postgres<Contract>({
  contractJson,
  url: databaseUrl,
});

if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = prisma;
