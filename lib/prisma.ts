import "server-only";

import postgres from "@prisma/orm-postgres/runtime";
import { contractFromJson } from "@prisma/orm-postgres/static";
import type { Contract } from "../src/prisma/contract.d.js";
import contractJson from "../src/prisma/contract.json" with { type: "json" };

function createPrisma() {
  const url = process.env.DATABASE_URL;

  if (!url || !/^postgres(?:ql)?:\/\//i.test(url)) {
    throw new Error("Set DATABASE_URL to a direct or pooled PostgreSQL TCP URL for Prisma ORM 8.");
  }

  return postgres({ contract: contractFromJson<Contract>(contractJson), url });
}

const globalForPrisma = globalThis as typeof globalThis & {
  prisma?: ReturnType<typeof createPrisma>;
};

export const prisma = globalForPrisma.prisma ?? createPrisma();

if (process.env.NODE_ENV === "development") {
  globalForPrisma.prisma = prisma;
}
