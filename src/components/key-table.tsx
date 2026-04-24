"use client";

import { CheckCircle2, Copy, Trash2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

type Row = {
  id: string;
  key: string;
  duration: string;
  limitedLabel: string;
  deviceId: string;
  displayStatus: {
    label: string;
    tone: "inactive" | "active" | "expired";
  };
  createdAt: string;
  activatedAt: string;
};

export function KeyTable({ rows }: { rows: Row[] }) {
  const router = useRouter();

  const deleteKey = async (id: string) => {
    const response = await fetch(`/api/keys/${id}`, {
      method: "DELETE",
    });
    const result = (await response.json()) as { message?: string };

    if (!response.ok) {
      toast.error(result.message ?? "删除失败");
      return;
    }

    toast.success(result.message ?? "已删除");
    router.refresh();
  };

  return (
    <div className="overflow-hidden rounded-[24px] border border-slate-200/80 bg-white dark:border-white/10 dark:bg-slate-950/30">
      <div className="overflow-x-auto">
        <table className="min-w-full text-left text-sm">
          <thead className="bg-slate-50/80 text-slate-500 dark:bg-white/6 dark:text-slate-300/75">
            <tr>
              <th className="px-5 py-4 font-medium">卡密</th>
              <th className="px-5 py-4 font-medium">有效时长</th>
              <th className="px-5 py-4 font-medium">是否限制时间</th>
              <th className="px-5 py-4 font-medium">绑定设备 ID</th>
              <th className="px-5 py-4 font-medium">状态</th>
              <th className="px-5 py-4 font-medium">创建时间</th>
              <th className="px-5 py-4 font-medium">激活时间</th>
              <th className="px-5 py-4 font-medium">操作</th>
            </tr>
          </thead>
          <tbody>
            {rows.length ? (
              rows.map((row) => (
                <tr
                  key={row.id}
                  className="border-t border-slate-200/70 text-slate-700 transition hover:bg-slate-50/80 dark:border-white/8 dark:text-slate-100 dark:hover:bg-white/4"
                >
                  <td className="px-5 py-4 font-medium tracking-[0.02em]">{row.key}</td>
                  <td className="px-5 py-4">{row.duration}</td>
                  <td className="px-5 py-4">{row.limitedLabel}</td>
                  <td className="px-5 py-4">{row.deviceId}</td>
                  <td className="px-5 py-4">
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium ${
                        row.displayStatus.tone === "active"
                          ? "bg-emerald-500/12 text-emerald-700 ring-1 ring-emerald-500/15 dark:bg-emerald-500/16 dark:text-emerald-200"
                          : row.displayStatus.tone === "expired"
                            ? "bg-amber-500/12 text-amber-700 ring-1 ring-amber-500/15 dark:bg-amber-500/16 dark:text-amber-200"
                            : "bg-slate-500/12 text-slate-700 ring-1 ring-slate-500/15 dark:bg-slate-500/16 dark:text-slate-200"
                      }`}
                    >
                      {row.displayStatus.tone === "active" ? (
                        <CheckCircle2 className="h-3.5 w-3.5" />
                      ) : null}
                      {row.displayStatus.label}
                    </span>
                  </td>
                  <td className="px-5 py-4">{row.createdAt}</td>
                  <td className="px-5 py-4">{row.activatedAt}</td>
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={async () => {
                          await navigator.clipboard.writeText(row.key);
                          toast.success("卡密已复制");
                        }}
                        className="inline-flex h-9 items-center gap-2 rounded-xl border border-slate-200 px-3 text-xs font-medium text-slate-600 transition hover:border-blue-300 hover:bg-blue-50 hover:text-blue-700 dark:border-white/10 dark:text-slate-200 dark:hover:bg-blue-500/10 dark:hover:text-blue-200"
                      >
                        <Copy className="h-3.5 w-3.5" />
                        复制
                      </button>
                      <button
                        type="button"
                        onClick={() => deleteKey(row.id)}
                        className="inline-flex h-9 items-center gap-2 rounded-xl border border-rose-200 px-3 text-xs font-medium text-rose-600 transition hover:bg-rose-50 dark:border-rose-500/20 dark:text-rose-200 dark:hover:bg-rose-500/10"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                        删除
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td
                  colSpan={8}
                  className="px-5 py-14 text-center text-sm text-slate-500 dark:text-slate-400"
                >
                  暂无卡密数据，请先创建卡密。
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
