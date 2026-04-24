"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { BookOpenText, KeyRound } from "lucide-react";

import { cn } from "@/lib/utils";

const sidebarIcons = {
  key: KeyRound,
  book: BookOpenText,
} as const;

export type SidebarItem = {
  href: string;
  label: string;
  iconName: keyof typeof sidebarIcons;
};

export function resolveSidebarIcon(iconName: SidebarItem["iconName"]) {
  return sidebarIcons[iconName];
}

export function isSerializableSidebarItems(items: SidebarItem[]) {
  return items.every((item) => {
    return (
      typeof item.href === "string" &&
      typeof item.label === "string" &&
      typeof item.iconName === "string"
    );
  });
}

export function SidebarNav({ items }: { items: SidebarItem[] }) {
  const pathname = usePathname();

  return (
    <nav className="mt-8 flex flex-1 flex-col gap-2">
      {items.map((item) => {
        const Icon = resolveSidebarIcon(item.iconName);
        const active = pathname === item.href;

        return (
          <Link
            key={item.href}
            href={item.href}
            className={cn(
              "group flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-medium transition",
              active
                ? "bg-blue-600 text-white shadow-[0_16px_32px_rgba(37,99,235,0.24)]"
                : "text-slate-600 hover:bg-blue-50 hover:text-blue-700 dark:text-slate-300/80 dark:hover:bg-white/6 dark:hover:text-slate-100",
            )}
          >
            <span
              className={cn(
                "flex h-10 w-10 items-center justify-center rounded-xl transition",
                active
                  ? "bg-white/16 text-white"
                  : "bg-slate-100 text-slate-500 group-hover:bg-blue-100 group-hover:text-blue-700 dark:bg-white/6 dark:text-slate-300/70 dark:group-hover:bg-blue-500/20 dark:group-hover:text-blue-200",
              )}
            >
              <Icon className="h-4 w-4" />
            </span>
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}
