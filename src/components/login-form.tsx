"use client";

import { useState } from "react";
import { LoaderCircle, LockKeyhole, UserRound } from "lucide-react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { toast } from "sonner";

type LoginFormValues = {
  username: string;
  password: string;
  remember: boolean;
};

export function LoginForm() {
  const router = useRouter();
  const [serverError, setServerError] = useState("");
  const {
    register,
    handleSubmit,
    formState: { isSubmitting },
  } = useForm<LoginFormValues>({
    defaultValues: {
      username: "admin",
      password: "admin123456",
      remember: true,
    },
  });

  const onSubmit = handleSubmit(async (values) => {
    setServerError("");

    const response = await fetch("/api/auth/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(values),
    });

    const result = (await response.json()) as { message?: string };

    if (!response.ok) {
      setServerError(result.message ?? "账号或密码错误");
      return;
    }

    toast.success("登录成功");
    router.replace("/dashboard/keys");
    router.refresh();
  });

  return (
    <div className="mx-auto flex min-h-[620px] w-full max-w-md items-center justify-center">
      <div className="w-full rounded-[32px] border border-white/70 bg-white/88 p-8 shadow-[0_28px_80px_rgba(30,64,175,0.16)] backdrop-blur-xl dark:border-white/10 dark:bg-slate-950/72 dark:shadow-[0_30px_90px_rgba(0,0,0,0.4)]">
        <div className="mb-8">
          <p className="text-sm font-medium tracking-[0.28em] text-blue-600 dark:text-blue-300">
            SAFE ACCESS
          </p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-900 dark:text-slate-50">
            卡密授权系统
          </h2>
          <p className="mt-3 text-sm leading-6 text-slate-600 dark:text-slate-300/78">
            请输入后台账号与密码进入管理中心。
          </p>
        </div>

        <form className="space-y-5" onSubmit={onSubmit}>
          <label className="block">
            <span className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-200">
              用户名
            </span>
            <div className="group flex h-12 items-center gap-3 rounded-2xl border border-slate-200 bg-white px-4 shadow-[0_8px_25px_rgba(15,23,42,0.04)] transition focus-within:border-blue-400 focus-within:ring-4 focus-within:ring-blue-500/10 dark:border-white/10 dark:bg-white/5 dark:focus-within:border-blue-400/60 dark:focus-within:ring-blue-500/15">
              <UserRound className="h-4 w-4 text-slate-400 transition group-focus-within:text-blue-500" />
              <input
                {...register("username", { required: true })}
                className="w-full bg-transparent text-sm outline-none placeholder:text-slate-400"
                placeholder="请输入用户名"
              />
            </div>
          </label>

          <label className="block">
            <span className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-200">
              密码
            </span>
            <div className="group flex h-12 items-center gap-3 rounded-2xl border border-slate-200 bg-white px-4 shadow-[0_8px_25px_rgba(15,23,42,0.04)] transition focus-within:border-blue-400 focus-within:ring-4 focus-within:ring-blue-500/10 dark:border-white/10 dark:bg-white/5 dark:focus-within:border-blue-400/60 dark:focus-within:ring-blue-500/15">
              <LockKeyhole className="h-4 w-4 text-slate-400 transition group-focus-within:text-blue-500" />
              <input
                {...register("password", { required: true })}
                type="password"
                className="w-full bg-transparent text-sm outline-none placeholder:text-slate-400"
                placeholder="请输入密码"
              />
            </div>
          </label>

          <label className="flex cursor-pointer items-center gap-3 text-sm text-slate-600 dark:text-slate-300">
            <input
              {...register("remember")}
              type="checkbox"
              className="h-4 w-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500"
            />
            记住登录状态
          </label>

          {serverError ? (
            <div className="rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-600 dark:border-rose-500/20 dark:bg-rose-500/10 dark:text-rose-200">
              {serverError}
            </div>
          ) : null}

          <button
            type="submit"
            disabled={isSubmitting}
            className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-2xl bg-[linear-gradient(135deg,_#2563eb,_#1d4ed8)] px-4 text-sm font-medium text-white shadow-[0_18px_35px_rgba(37,99,235,0.28)] transition hover:-translate-y-0.5 hover:shadow-[0_20px_40px_rgba(37,99,235,0.34)] disabled:cursor-not-allowed disabled:opacity-70"
          >
            {isSubmitting ? <LoaderCircle className="h-4 w-4 animate-spin" /> : null}
            {isSubmitting ? "登录中..." : "登录"}
          </button>
        </form>
      </div>
    </div>
  );
}
