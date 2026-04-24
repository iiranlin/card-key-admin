"use client";

import { ThemeProvider } from "next-themes";
import { Toaster } from "sonner";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
      {children}
      <Toaster
        position="top-right"
        toastOptions={{
          className:
            "border border-slate-200/70 bg-white text-slate-900 dark:border-white/10 dark:bg-slate-950 dark:text-slate-50",
        }}
      />
    </ThemeProvider>
  );
}
