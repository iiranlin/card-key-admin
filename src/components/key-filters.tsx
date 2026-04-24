"use client";

import { Search } from "lucide-react";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";

export function KeyFilters({
  keyword,
  status,
}: {
  keyword: string;
  status: string;
}) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [searchValue, setSearchValue] = useState(keyword);

  const submit = (nextKeyword: string, nextStatus: string) => {
    const params = new URLSearchParams(searchParams.toString());

    if (nextKeyword) {
      params.set("keyword", nextKeyword);
    } else {
      params.delete("keyword");
    }

    if (nextStatus && nextStatus !== "all") {
      params.set("status", nextStatus);
    } else {
      params.delete("status");
    }

    router.push(`/dashboard/keys?${params.toString()}`);
  };

  return (
    <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
      <div className="relative flex-1">
        <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
        <input
          value={searchValue}
          onChange={(event) => setSearchValue(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === "Enter") {
              submit(searchValue.trim(), status);
            }
          }}
          placeholder="按卡密查询"
          className="h-12 w-full rounded-2xl border border-slate-200/80 bg-white pl-11 pr-4 text-sm outline-none transition focus:border-blue-400 focus:ring-4 focus:ring-blue-500/10 dark:border-white/10 dark:bg-white/5 dark:focus:border-blue-400/60 dark:focus:ring-blue-500/15"
        />
      </div>

      <select
        value={status}
        onChange={(event) => submit(searchValue.trim(), event.target.value)}
        className="h-12 rounded-2xl border border-slate-200/80 bg-white px-4 text-sm outline-none transition focus:border-blue-400 focus:ring-4 focus:ring-blue-500/10 dark:border-white/10 dark:bg-white/5 dark:focus:border-blue-400/60 dark:focus:ring-blue-500/15"
      >
        <option value="all">全部状态</option>
        <option value="inactive">未激活</option>
        <option value="active">已激活</option>
      </select>

      <button
        type="button"
        onClick={() => submit(searchValue.trim(), status)}
        className="inline-flex h-12 items-center justify-center rounded-2xl bg-blue-600 px-5 text-sm font-medium text-white shadow-[0_16px_30px_rgba(37,99,235,0.22)] transition hover:bg-blue-700"
      >
        查询
      </button>
    </div>
  );
}
