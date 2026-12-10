import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "@/generated/prisma/client";

export type Db = PrismaClient;

export function createDb(connectionString = process.env.DATABASE_URL): PrismaClient {
  if (!connectionString) throw new Error("DATABASE_URL is not set");
  // `log` is left at the default (warnings/errors only): queries, and so their
  // parameters, are never written to the logs.
  return new PrismaClient({ adapter: new PrismaPg({ connectionString }) });
}

const globalForDb = globalThis as unknown as { __planorahDb?: PrismaClient };

/** One client per server instance (reused across hot reloads in development). */
export const db: PrismaClient = globalForDb.__planorahDb ?? createDb();
if (process.env.NODE_ENV !== "production") globalForDb.__planorahDb = db;
