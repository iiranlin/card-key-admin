"use client";

import { useState } from "react";
import { LoaderCircle, Plus } from "lucide-react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

export function CreateKeyDialog() {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [form, setForm] = useState({
    days: "",
    hours: "",
    seconds: "",
    quantity: "1",
  });

  const updateField = (field: keyof typeof form, value: string) => {
    if (value !== "" && !/^\d+$/.test(value)) {
      return;
    }

    setForm((current) => ({
      ...current,
      [field]: value,
    }));
  };

  const submit = async () => {
    setSubmitting(true);

    const response = await fetch("/api/keys", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        days: Number(form.days || 0),
        hours: Number(form.hours || 0),
        seconds: Number(form.seconds || 0),
        quantity: Number(form.quantity || 1),
      }),
    });

    const result = (await response.json()) as { message?: string };
    setSubmitting(false);

    if (!response.ok) {
      toast.error(result.message ?? "生成失败");
      return;
    }

    toast.success(result.message ?? "生成成功");
    setOpen(false);
    setForm({
      days: "",
      hours: "",
      seconds: "",
      quantity: "1",
    });
    router.refresh();
  };

  if (!open) {
    return (
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="inline-flex h-12 items-center justify-center gap-2 rounded-2xl bg-blue-600 px-5 text-sm font-medium text-white shadow-[0_18px_35px_rgba(37,99,235,0.24)] transition hover:-translate-y-0.5 hover:bg-blue-700"
      >
        <Plus className="h-4 w-4" />
        创建卡密
      </button>
    );
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/40 p-4 backdrop-blur-sm">
      <div className="w-full max-w-lg rounded-[28px] border border-white/70 bg-white p-6 shadow-[0_30px_90px_rgba(15,23,42,0.2)] dark:border-white/10 dark:bg-slate-950">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-sm font-medium text-blue-600 dark:text-blue-300">创建卡密</p>
            <h3 className="mt-1 text-2xl font-semibold tracking-tight">生成授权卡密</h3>
          </div>
          <button
            type="button"
            onClick={() => setOpen(false)}
            className="rounded-2xl border border-slate-200 px-3 py-2 text-sm text-slate-600 transition hover:border-slate-300 hover:bg-slate-50 dark:border-white/10 dark:text-slate-300 dark:hover:bg-white/8"
          >
            关闭
          </button>
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          <label className="block">
            <span className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-200">
              天
            </span>
            <input
              inputMode="numeric"
              value={form.days}
              onChange={(event) => updateField("days", event.target.value)}
              className="h-11 w-full rounded-2xl border border-slate-200/80 bg-white px-4 text-sm outline-none transition focus:border-blue-400 focus:ring-4 focus:ring-blue-500/10 dark:border-white/10 dark:bg-white/5"
              placeholder="0"
            />
          </label>

          <label className="block">
            <span className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-200">
              小时
            </span>
            <input
              inputMode="numeric"
              value={form.hours}
              onChange={(event) => updateField("hours", event.target.value)}
              className="h-11 w-full rounded-2xl border border-slate-200/80 bg-white px-4 text-sm outline-none transition focus:border-blue-400 focus:ring-4 focus:ring-blue-500/10 dark:border-white/10 dark:bg-white/5"
              placeholder="0"
            />
          </label>

          <label className="block">
            <span className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-200">
              秒
            </span>
            <input
              inputMode="numeric"
              value={form.seconds}
              onChange={(event) => updateField("seconds", event.target.value)}
              className="h-11 w-full rounded-2xl border border-slate-200/80 bg-white px-4 text-sm outline-none transition focus:border-blue-400 focus:ring-4 focus:ring-blue-500/10 dark:border-white/10 dark:bg-white/5"
              placeholder="0"
            />
          </label>
        </div>

        <div className="mt-4 rounded-2xl border border-blue-100 bg-blue-50/70 px-4 py-3 text-sm text-blue-700 dark:border-blue-500/20 dark:bg-blue-500/10 dark:text-blue-200">
          不填写表示永久有效。三个字段可任意填写，也可以只填写一个。
        </div>

        <div className="mt-4">
          <label className="block">
            <span className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-200">
              卡密数量（可选）
            </span>
            <input
              inputMode="numeric"
              value={form.quantity}
              onChange={(event) => updateField("quantity", event.target.value)}
              className="h-11 w-full rounded-2xl border border-slate-200/80 bg-white px-4 text-sm outline-none transition focus:border-blue-400 focus:ring-4 focus:ring-blue-500/10 dark:border-white/10 dark:bg-white/5"
              placeholder="1"
            />
          </label>
        </div>

        <div className="mt-6 flex justify-end gap-3">
          <button
            type="button"
            onClick={() => setOpen(false)}
            className="inline-flex h-11 items-center justify-center rounded-2xl border border-slate-200 px-4 text-sm font-medium text-slate-600 transition hover:bg-slate-50 dark:border-white/10 dark:text-slate-300 dark:hover:bg-white/8"
          >
            取消
          </button>
          <button
            type="button"
            disabled={submitting}
            onClick={submit}
            className="inline-flex h-11 items-center justify-center gap-2 rounded-2xl bg-blue-600 px-4 text-sm font-medium text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-70"
          >
            {submitting ? <LoaderCircle className="h-4 w-4 animate-spin" /> : null}
            {submitting ? "生成中..." : "生成卡密"}
          </button>
        </div>
      </div>
    </div>
  );
}
