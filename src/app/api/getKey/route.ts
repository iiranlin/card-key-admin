import { NextResponse } from "next/server";

import { prisma } from "@/lib/prisma";
import { isKeyExpired } from "@/lib/license-key";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const key = searchParams.get("key")?.trim();
  const device = searchParams.get("device")?.trim();

  if (!key || !device) {
    return NextResponse.json(
      {
        success: false,
        message: "缺少 key 或 device 参数",
      },
      { status: 400 },
    );
  }

  const licenseKey = await prisma.licenseKey.findFirst({
    where: {
      key,
      deletedAt: null,
    },
  });

  if (!licenseKey) {
    return NextResponse.json(
      {
        success: false,
        message: "卡密不存在",
      },
      { status: 404 },
    );
  }

  if (isKeyExpired(licenseKey.expiresAt)) {
    return NextResponse.json(
      {
        success: false,
        message: "卡密已过期",
      },
      { status: 410 },
    );
  }

  if (!licenseKey.deviceId) {
    const activatedAt = new Date();
    const expiresAt =
      licenseKey.isTimeLimited && licenseKey.durationSeconds
        ? new Date(activatedAt.getTime() + licenseKey.durationSeconds * 1000)
        : null;

    const updated = await prisma.licenseKey.update({
      where: { id: licenseKey.id },
      data: {
        deviceId: device,
        status: "ACTIVE",
        activatedAt,
        expiresAt,
      },
    });

    return NextResponse.json({
      success: true,
      message: "卡密有效并已绑定设备",
      data: {
        key: updated.key,
        deviceId: updated.deviceId,
        activatedAt: updated.activatedAt,
        expiresAt: updated.expiresAt,
      },
    });
  }

  if (licenseKey.deviceId !== device) {
    return NextResponse.json(
      {
        success: false,
        message: "卡密已被其他设备使用",
      },
      { status: 409 },
    );
  }

  return NextResponse.json({
    success: true,
    message: "卡密有效并绑定设备",
    data: {
      key: licenseKey.key,
      deviceId: licenseKey.deviceId,
      activatedAt: licenseKey.activatedAt,
      expiresAt: licenseKey.expiresAt,
    },
  });
}
