import { NextResponse } from "next/server";
import { z } from "zod";

import { generateLicenseKeys } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { requireAuthSession } from "@/lib/session";

const createKeysSchema = z.object({
  days: z.coerce.number().int().min(0).optional().default(0),
  hours: z.coerce.number().int().min(0).optional().default(0),
  seconds: z.coerce.number().int().min(0).optional().default(0),
  quantity: z.coerce.number().int().min(1).max(100).optional().default(1),
});

export async function POST(request: Request) {
  const session = await requireAuthSession();

  if (!session) {
    return NextResponse.json({ message: "未登录或登录已失效" }, { status: 401 });
  }

  try {
    const body = await request.json();
    const parsed = createKeysSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { message: parsed.error.issues[0]?.message ?? "参数不合法" },
        { status: 400 },
      );
    }

    const durationSeconds =
      parsed.data.days * 24 * 60 * 60 +
      parsed.data.hours * 60 * 60 +
      parsed.data.seconds;
    const isTimeLimited = durationSeconds > 0;
    const keys = generateLicenseKeys(parsed.data.quantity);

    const created = await prisma.$transaction(
      keys.map((key) =>
        prisma.licenseKey.create({
          data: {
            key,
            durationSeconds: isTimeLimited ? durationSeconds : null,
            isTimeLimited,
          },
          select: {
            id: true,
            key: true,
            durationSeconds: true,
            isTimeLimited: true,
            createdAt: true,
          },
        }),
      ),
    );

    return NextResponse.json({
      message: `成功生成 ${created.length} 个卡密`,
      data: created,
    });
  } catch (error) {
    console.error("create keys error", error);

    return NextResponse.json(
      { message: "生成卡密失败，请稍后重试" },
      { status: 500 },
    );
  }
}
