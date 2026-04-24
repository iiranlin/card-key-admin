import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { LogOut, Shield } from "lucide-react";

import { DashboardActions } from "@/components/dashboard-actions";
import { LogoutButton } from "@/components/logout-button";
import { SidebarNav, type SidebarItem } from "@/components/sidebar-nav";
import { ThemeToggle } from "@/components/theme-toggle";
import { AUTH_COOKIE_NAME } from "@/lib/constants";
import { verifyAuthToken } from "@/lib/auth";

const menuItems: SidebarItem[] = [
  {
    href: "/dashboard/keys",
    label: "卡密管理",
    iconName: "key",
  },
  {
    href: "/dashboard/docs",
    label: "接口说明",
    iconName: "book",
  },
];

export default async function DashboardLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const cookieStore = await cookies();
  const token = cookieStore.get(AUTH_COOKIE_NAME)?.value;

  if (!token) {
    redirect("/login");
  }

  const session = await verifyAuthToken(token);

  if (!session) {
    redirect("/login");
  }

  return (
    <div className="flex min-h-screen bg-[linear-gradient(180deg,_rgba(245,249,255,1),_rgba(241,246,255,1)_100%)] text-slate-900 dark:bg-[linear-gradient(180deg,_rgba(8,18,37,1),_rgba(6,14,29,1)_100%)] dark:text-slate-100">
      <aside className="sticky top-0 hidden h-screen w-[270px] shrink-0 flex-col border-r border-slate-200/70 bg-white/82 px-5 py-6 shadow-[18px_0_50px_rgba(18,52,120,0.06)] backdrop-blur-xl lg:flex dark:border-white/10 dark:bg-slate-950/70 dark:shadow-[18px_0_50px_rgba(0,0,0,0.24)]">
        <div className="flex items-center gap-3 rounded-3xl border border-blue-100/80 bg-blue-50/70 px-4 py-4 dark:border-blue-500/20 dark:bg-blue-500/10">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-600 text-white shadow-[0_10px_25px_rgba(37,99,235,0.35)]">
            <Shield className="h-6 w-6" />
          </div>
          <div>
            <p className="text-sm font-medium text-slate-500 dark:text-slate-300/70">
              企业授权后台
            </p>
            <p className="text-lg font-semibold tracking-tight">卡密授权系统</p>
          </div>
        </div>

        <SidebarNav items={menuItems} />

        <div className="rounded-3xl border border-slate-200/80 bg-slate-50/80 p-3 dark:border-white/10 dark:bg-white/5">
          <LogoutButton variant="ghost" className="w-full justify-start rounded-2xl px-3 py-6 text-sm text-slate-600 dark:text-slate-200">
            <LogOut className="h-4 w-4" />
            退出登录
          </LogoutButton>
        </div>
      </aside>

      <div className="flex min-h-screen flex-1 flex-col">
        <header className="sticky top-0 z-20 border-b border-slate-200/70 bg-white/80 px-4 py-4 backdrop-blur-xl dark:border-white/10 dark:bg-slate-950/70 lg:px-8">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-sm text-slate-500 dark:text-slate-400">欢迎回来</p>
              <h1 className="text-xl font-semibold tracking-tight">{session.displayName}</h1>
            </div>
            <DashboardActions username={session.username}>
              <ThemeToggle />
            </DashboardActions>
          </div>
        </header>

        <main className="flex-1 px-4 py-6 lg:px-8 lg:py-8">{children}</main>
      </div>
    </div>
  );
}
