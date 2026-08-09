"use client";

import { ThemeToggle } from "./theme-toggle";

interface ExplorerFrameProps {
  title: string;
  description: string;
  leftPane: React.ReactNode;
  centerPane: React.ReactNode;
  rightPane: React.ReactNode;
  toolbar?: React.ReactNode;
}

export function ExplorerFrame({ title, description, leftPane, centerPane, rightPane, toolbar }: ExplorerFrameProps) {
  return (
    <div className="min-h-[calc(100vh-4rem)] bg-[color:var(--background)] text-[color:var(--foreground)]">
      <div className="mx-auto flex max-w-[1800px] flex-col gap-4 px-4 py-4 lg:h-[calc(100vh-4rem)] lg:px-6">
        <header className="flex flex-col gap-3 border-b border-[color:var(--border)] pb-4 lg:flex-row lg:items-end lg:justify-between">
          <div className="space-y-2">
            <p className="text-xs uppercase tracking-[0.32em] text-[color:var(--muted)]">Monster Hunter Rise: Sunbreak</p>
            <div className="flex flex-wrap items-center gap-3">
              <h1 className="text-2xl font-semibold tracking-tight">{title}</h1>
              <span className="rounded-full border border-[color:var(--border)] bg-[color:var(--surface)] px-3 py-1 text-xs text-[color:var(--muted)]">
                情報密度優先ビュー
              </span>
            </div>
            <p className="max-w-3xl text-sm leading-6 text-[color:var(--muted)]">{description}</p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            {toolbar}
            <ThemeToggle />
          </div>
        </header>

        <div className="grid flex-1 gap-4 lg:grid-cols-[18rem_minmax(0,1fr)_24rem]">
          <aside className="rounded-2xl border border-[color:var(--border)] bg-[color:var(--surface)] p-3 shadow-[0_1px_0_rgba(0,0,0,0.02)]">
            {leftPane}
          </aside>
          <main className="min-h-[40rem] rounded-2xl border border-[color:var(--border)] bg-[color:var(--surface)] p-3 shadow-[0_1px_0_rgba(0,0,0,0.02)] lg:overflow-hidden">
            <div className="h-full overflow-auto pr-1">{centerPane}</div>
          </main>
          <aside className="rounded-2xl border border-[color:var(--border)] bg-[color:var(--surface)] p-3 shadow-[0_1px_0_rgba(0,0,0,0.02)] lg:overflow-hidden">
            <div className="h-full overflow-auto pr-1">{rightPane}</div>
          </aside>
        </div>
      </div>
    </div>
  );
}