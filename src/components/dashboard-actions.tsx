"use client";

import { RefreshCw } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";

export function DashboardActions({
  username,
  children,
}: {
  username: string;
  children?: React.ReactNode;
}) {
  const router = useRouter();
  const [refreshing, setRefreshing] = useState(false);

  return (
    <div className="flex items-center gap-3">
      {children}
      <button
        type="button"
        onClick={() => {
          setRefreshing(true);
          router.refresh();
          setTimeout(() => setRefreshing(false), 700);
        }}
        className="inline-flex h-11 items-center justify-center gap-2 rounded-2xl border border-slate-200/80 bg-white/80 px-4 text-sm font-medium text-slate-700 shadow-[0_10px_25px_rgba(15,23,42,0.05)] transition hover:-translate-y-0.5 hover:border-blue-300 hover:text-blue-600 dark:border-white/10 dark:bg-white/8 dark:text-slate-100 dark:hover:border-blue-400/40 dark:hover:text-blue-200"
      >
        <RefreshCw className={`h-4 w-4 ${refreshing ? "animate-spin" : ""}`} />
        刷新
      </button>
      <div className="hidden rounded-2xl border border-slate-200/80 bg-white/80 px-4 py-2 text-right shadow-[0_10px_25px_rgba(15,23,42,0.05)] dark:border-white/10 dark:bg-white/8 sm:block">
        <p className="text-xs text-slate-500 dark:text-slate-400">当前用户</p>
        <p className="text-sm font-medium">{username}</p>
      </div>
    </div>
  );
}
