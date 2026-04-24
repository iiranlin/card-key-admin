import { jwtVerify, SignJWT } from "jose";

import { env } from "@/lib/env";

const secret = new TextEncoder().encode(env.JWT_SECRET);

export type AuthSession = {
  userId: string;
  username: string;
  displayName: string;
};

export async function createAuthToken(payload: AuthSession) {
  return new SignJWT(payload)
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime("30d")
    .sign(secret);
}

export async function verifyAuthToken(token: string) {
  try {
    const { payload } = await jwtVerify(token, secret);

    return {
      userId: String(payload.userId),
      username: String(payload.username),
      displayName: String(payload.displayName),
    } satisfies AuthSession;
  } catch {
    return null;
  }
}

export function generateLicenseKeys(quantity: number) {
  return Array.from({ length: quantity }, () => {
    const random = crypto.randomUUID().replace(/-/g, "").slice(0, 12).toUpperCase();
    return `KM-${random.slice(0, 4)}-${random.slice(4, 8)}-${random.slice(8, 12)}`;
  });
}
