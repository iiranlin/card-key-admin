import { PrismaClient } from "@prisma/client";

import { env } from "@/lib/env";

declare global {
  var prismaGlobal: PrismaClient | undefined;
}

export const prisma =
  global.prismaGlobal ??
  new PrismaClient({
    datasourceUrl: env.DATABASE_URL,
  });

if (process.env.NODE_ENV !== "production") {
  global.prismaGlobal = prisma;
}
