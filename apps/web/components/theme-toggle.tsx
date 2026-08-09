"use client";

import { useTheme } from "next-themes";

const themeLabels = {
  light: "ライト",
  dark: "ダーク",
  system: "システム",
} as const;

export function ThemeToggle() {
  const { resolvedTheme, setTheme, theme } = useTheme();
  const currentTheme = theme ?? resolvedTheme ?? "system";

  return (
    <div className="inline-flex items-center gap-1 rounded-full border border-[color:var(--border)] bg-[color:var(--surface)] p-1 text-xs text-[color:var(--muted)]">
      {(Object.keys(themeLabels) as Array<keyof typeof themeLabels>).map((nextTheme) => {
        const active = currentTheme === nextTheme;

        return (
          <button
            key={nextTheme}
            type="button"
            onClick={() => setTheme(nextTheme)}
            className={`rounded-full px-3 py-1.5 transition ${active ? "bg-[color:var(--accent)] text-[color:var(--accent-foreground)]" : "hover:bg-[color:var(--surface-strong)]"}`}
          >
            {themeLabels[nextTheme]}
          </button>
        );
      })}
    </div>
  );
}