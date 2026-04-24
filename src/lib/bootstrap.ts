import { hash } from "bcryptjs";

import { env } from "@/lib/env";
import { prisma } from "@/lib/prisma";

export async function ensureDefaultAdmin() {
  const existing = await prisma.adminUser.findUnique({
    where: {
      username: env.ADMIN_USERNAME,
    },
  });

  if (existing) {
    return existing;
  }

  const passwordHash = await hash(env.ADMIN_PASSWORD, 10);

  return prisma.adminUser.create({
    data: {
      username: env.ADMIN_USERNAME,
      passwordHash,
      displayName: env.ADMIN_DISPLAY_NAME,
    },
  });
}
