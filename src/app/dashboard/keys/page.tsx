import { FileKey2, KeyRound, MonitorSmartphone, TimerReset } from "lucide-react";

import { CreateKeyDialog } from "@/components/create-key-dialog";
import { KeyFilters } from "@/components/key-filters";
import { KeyTable } from "@/components/key-table";
import { prisma } from "@/lib/prisma";
import {
  formatDateTime,
  formatDeviceId,
  formatDuration,
  getDisplayStatus,
  isKeyExpired,
} from "@/lib/license-key";

type PageProps = {
  searchParams: Promise<{
    keyword?: string;
    status?: string;
  }>;
};

export default async function KeysPage({ searchParams }: PageProps) {
  const params = await searchParams;
  const keyword = params.keyword?.trim() ?? "";
  const status = params.status?.trim() ?? "all";

  const keys = await prisma.licenseKey.findMany({
    where: {
      deletedAt: null,
      ...(keyword
        ? {
            key: {
              contains: keyword,
            },
          }
        : {}),
      ...(status === "all"
        ? {}
        : {
            status: status === "active" ? "ACTIVE" : "INACTIVE",
          }),
    },
    orderBy: {
      createdAt: "desc",
    },
  });

  const totalCount = keys.length;
  const activeCount = keys.filter((item) => item.status === "ACTIVE").length;
  const inactiveCount = keys.filter((item) => item.status === "INACTIVE").length;
  const limitedCount = keys.filter((item) => item.isTimeLimited).length;

  const tableData = keys.map((item) => ({
    id: item.id,
    key: item.key,
    duration: formatDuration(item.durationSeconds),
    limitedLabel: item.isTimeLimited ? "是" : "否",
    deviceId: formatDeviceId(item.deviceId),
    displayStatus: getDisplayStatus(item.status, isKeyExpired(item.expiresAt)),
    createdAt: formatDateTime(item.createdAt),
    activatedAt: formatDateTime(item.activatedAt),
  }));

  return (
    <div className="space-y-6">
      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <div className="rounded-3xl border border-white/70 bg-white/85 p-5 shadow-[0_18px_45px_rgba(18,57,130,0.08)] dark:border-white/10 dark:bg-white/6 dark:shadow-[0_18px_45px_rgba(0,0,0,0.25)]">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-500 dark:text-slate-400">卡密总数</p>
              <p className="mt-2 text-3xl font-semibold tracking-tight">{totalCount}</p>
            </div>
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-500/12 text-blue-600 dark:bg-blue-500/16 dark:text-blue-300">
              <FileKey2 className="h-5 w-5" />
            </div>
          </div>
        </div>
        <div className="rounded-3xl border border-white/70 bg-white/85 p-5 shadow-[0_18px_45px_rgba(18,57,130,0.08)] dark:border-white/10 dark:bg-white/6 dark:shadow-[0_18px_45px_rgba(0,0,0,0.25)]">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-500 dark:text-slate-400">已激活</p>
              <p className="mt-2 text-3xl font-semibold tracking-tight">{activeCount}</p>
            </div>
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-500/12 text-emerald-600 dark:bg-emerald-500/16 dark:text-emerald-300">
              <KeyRound className="h-5 w-5" />
            </div>
          </div>
        </div>
        <div className="rounded-3xl border border-white/70 bg-white/85 p-5 shadow-[0_18px_45px_rgba(18,57,130,0.08)] dark:border-white/10 dark:bg-white/6 dark:shadow-[0_18px_45px_rgba(0,0,0,0.25)]">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-500 dark:text-slate-400">未激活</p>
              <p className="mt-2 text-3xl font-semibold tracking-tight">{inactiveCount}</p>
            </div>
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-500/12 text-slate-600 dark:bg-slate-500/16 dark:text-slate-300">
              <MonitorSmartphone className="h-5 w-5" />
            </div>
          </div>
        </div>
        <div className="rounded-3xl border border-white/70 bg-white/85 p-5 shadow-[0_18px_45px_rgba(18,57,130,0.08)] dark:border-white/10 dark:bg-white/6 dark:shadow-[0_18px_45px_rgba(0,0,0,0.25)]">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-500 dark:text-slate-400">限时卡密</p>
              <p className="mt-2 text-3xl font-semibold tracking-tight">{limitedCount}</p>
            </div>
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-cyan-500/12 text-cyan-600 dark:bg-cyan-500/16 dark:text-cyan-300">
              <TimerReset className="h-5 w-5" />
            </div>
          </div>
        </div>
      </section>

      <section className="rounded-[28px] border border-white/70 bg-white/85 p-4 shadow-[0_20px_55px_rgba(18,57,130,0.08)] dark:border-white/10 dark:bg-white/6 dark:shadow-[0_20px_55px_rgba(0,0,0,0.25)]">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="text-sm font-medium text-slate-500 dark:text-slate-400">操作区</p>
            <h2 className="mt-1 text-2xl font-semibold tracking-tight">卡密管理</h2>
          </div>
          <CreateKeyDialog />
        </div>
        <div className="mt-5">
          <KeyFilters keyword={keyword} status={status} />
        </div>
        <div className="mt-5">
          <KeyTable rows={tableData} />
        </div>
      </section>
    </div>
  );
}
