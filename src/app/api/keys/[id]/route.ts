import { NextResponse } from "next/server";

import { prisma } from "@/lib/prisma";
import { requireAuthSession } from "@/lib/session";

type RouteProps = {
  params: Promise<{
    id: string;
  }>;
};

export async function DELETE(_: Request, { params }: RouteProps) {
  const session = await requireAuthSession();

  if (!session) {
    return NextResponse.json({ message: "未登录或登录已失效" }, { status: 401 });
  }

  const { id } = await params;

  await prisma.licenseKey.update({
    where: { id },
    data: {
      deletedAt: new Date(),
    },
  });

  return NextResponse.json({
    message: "卡密已删除",
  });
}
