import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { compare } from "bcryptjs";
import { z } from "zod";

import { createAuthToken } from "@/lib/auth";
import { ensureDefaultAdmin } from "@/lib/bootstrap";
import { AUTH_COOKIE_NAME } from "@/lib/constants";
import { prisma } from "@/lib/prisma";
import { shouldUseSecureCookie } from "@/lib/request";

const loginSchema = z.object({
  username: z.string().trim().min(1, "请输入用户名"),
  password: z.string().min(1, "请输入密码"),
  remember: z.boolean().optional(),
});

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = loginSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { message: parsed.error.issues[0]?.message ?? "参数不合法" },
        { status: 400 },
      );
    }

    await ensureDefaultAdmin();

    const user = await prisma.adminUser.findUnique({
      where: { username: parsed.data.username },
    });

    if (!user) {
      return NextResponse.json(
        { message: "账号或密码错误" },
        { status: 401 },
      );
    }

    const isValidPassword = await compare(parsed.data.password, user.passwordHash);

    if (!isValidPassword) {
      return NextResponse.json(
        { message: "账号或密码错误" },
        { status: 401 },
      );
    }

    const token = await createAuthToken({
      userId: user.id,
      username: user.username,
      displayName: user.displayName,
    });

    const cookieStore = await cookies();
    cookieStore.set(AUTH_COOKIE_NAME, token, {
      httpOnly: true,
      sameSite: "lax",
      secure: shouldUseSecureCookie(request),
      path: "/",
      maxAge: parsed.data.remember ? 60 * 60 * 24 * 30 : 60 * 60 * 12,
    });

    return NextResponse.json({
      message: "登录成功",
    });
  } catch (error) {
    console.error("login error", error);

    return NextResponse.json(
      { message: "登录失败，请稍后重试" },
      { status: 500 },
    );
  }
}
