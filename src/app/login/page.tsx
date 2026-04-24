import { ShieldCheck, Zap } from "lucide-react";

import { LoginForm } from "@/components/login-form";
import { ThemeToggle } from "@/components/theme-toggle";

export default function LoginPage() {
  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[radial-gradient(circle_at_top,_rgba(52,133,255,0.28),_transparent_36%),linear-gradient(160deg,_rgba(245,249,255,1),_rgba(233,241,255,0.92)_40%,_rgba(240,245,255,0.94)_100%)] px-4 py-10 dark:bg-[radial-gradient(circle_at_top,_rgba(31,123,255,0.35),_transparent_28%),linear-gradient(180deg,_rgba(8,18,37,1),_rgba(10,25,49,1)_48%,_rgba(5,14,28,1)_100%)]">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-[8%] top-[12%] h-48 w-48 rounded-full bg-blue-400/20 blur-3xl dark:bg-blue-500/15" />
        <div className="absolute bottom-[8%] right-[12%] h-64 w-64 rounded-full bg-cyan-300/20 blur-3xl dark:bg-cyan-400/10" />
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-blue-400/50 to-transparent" />
      </div>

      <div className="relative grid w-full max-w-6xl gap-10 lg:grid-cols-[1.15fr_0.85fr]">
        <section className="hidden rounded-[32px] border border-white/50 bg-white/55 p-10 shadow-[0_24px_70px_rgba(34,88,179,0.14)] backdrop-blur-xl lg:flex lg:flex-col lg:justify-between dark:border-white/10 dark:bg-white/6 dark:shadow-[0_28px_90px_rgba(0,0,0,0.42)]">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium tracking-[0.32em] text-blue-600 dark:text-blue-300">
                KEY AUTHORIZATION
              </p>
              <h1 className="mt-4 text-4xl font-semibold tracking-tight text-slate-900 dark:text-slate-50">
                卡密授权系统
              </h1>
              <p className="mt-4 max-w-xl text-base leading-7 text-slate-600 dark:text-slate-300/88">
                面向企业内部授权发放、设备绑定与验证的统一后台。强调数据清晰、权限感明确，以及高效率的日常管理操作。
              </p>
            </div>
          </div>

          <div className="grid gap-4 xl:grid-cols-2">
            <div className="rounded-3xl border border-blue-100 bg-white/80 p-6 shadow-[0_18px_50px_rgba(59,130,246,0.12)] dark:border-white/10 dark:bg-slate-950/40">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-blue-500/12 text-blue-600 dark:bg-blue-500/18 dark:text-blue-300">
                <ShieldCheck className="h-5 w-5" />
              </div>
              <h2 className="mt-5 text-lg font-semibold text-slate-900 dark:text-slate-100">
                权限感明确
              </h2>
              <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300/80">
                登录校验、设备绑定、状态反馈与接口说明全部统一在后台视图中，减少沟通成本。
              </p>
            </div>

            <div className="rounded-3xl border border-blue-100 bg-white/80 p-6 shadow-[0_18px_50px_rgba(59,130,246,0.12)] dark:border-white/10 dark:bg-slate-950/40">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-cyan-500/12 text-cyan-600 dark:bg-cyan-500/18 dark:text-cyan-300">
                <Zap className="h-5 w-5" />
              </div>
              <h2 className="mt-5 text-lg font-semibold text-slate-900 dark:text-slate-100">
                操作高效
              </h2>
              <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300/80">
                支持快速生成卡密、按状态筛选、复制与删除，重点信息集中显示，降低维护成本。
              </p>
            </div>
          </div>
        </section>

        <section className="relative">
          <div className="absolute right-0 top-0">
            <ThemeToggle />
          </div>
          <LoginForm />
        </section>
      </div>
    </main>
  );
}
