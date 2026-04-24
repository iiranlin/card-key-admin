import { LicenseKeyStatus } from "@prisma/client";

export function formatDuration(durationSeconds: number | null) {
  if (!durationSeconds) {
    return "永久有效";
  }

  const days = Math.floor(durationSeconds / (24 * 60 * 60));
  const hours = Math.floor((durationSeconds % (24 * 60 * 60)) / 3600);
  const seconds = durationSeconds % 60;
  const parts = [
    days ? `${days}天` : "",
    hours ? `${hours}小时` : "",
    seconds ? `${seconds}秒` : "",
  ].filter(Boolean);

  return parts.join("") || "永久有效";
}

export function formatDeviceId(deviceId: string | null) {
  return deviceId ?? "未绑定";
}

export function formatDateTime(value: Date | null) {
  if (!value) {
    return "--";
  }

  return new Intl.DateTimeFormat("zh-CN", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  }).format(value);
}

export function isKeyExpired(expiresAt: Date | null) {
  if (!expiresAt) {
    return false;
  }

  return expiresAt.getTime() < Date.now();
}

export function getDisplayStatus(status: LicenseKeyStatus, expired: boolean) {
  if (expired) {
    return {
      label: "已过期",
      tone: "expired" as const,
    };
  }

  if (status === "ACTIVE") {
    return {
      label: "已激活",
      tone: "active" as const,
    };
  }

  return {
    label: "未激活",
    tone: "inactive" as const,
  };
}
