"use client";

import { useRouter } from "next/navigation";
import { toast } from "sonner";

import { cn } from "@/lib/utils";

export function LogoutButton({
  className,
  children,
  variant = "default",
}: {
  className?: string;
  children: React.ReactNode;
  variant?: "default" | "ghost";
}) {
  const router = useRouter();

  return (
    <button
      type="button"
      onClick={async () => {
        await fetch("/api/auth/logout", {
          method: "POST",
        });
        toast.success("已退出登录");
        router.replace("/login");
        router.refresh();
      }}
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-2xl bg-rose-500 px-4 py-3 text-sm font-medium text-white transition hover:bg-rose-600",
        variant === "ghost" &&
          "bg-transparent text-slate-700 hover:bg-slate-100 dark:text-slate-100 dark:hover:bg-white/8",
        className,
      )}
    >
      {children}
    </button>
  );
}
