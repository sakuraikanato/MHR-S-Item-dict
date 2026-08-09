import Link from "next/link";

const routes = [
  { href: "/all_item", title: "アイテム検索", description: "名称、読み、レア度で探す" },
  { href: "/all_monsters", title: "モンスター検索", description: "名称、読み、作品で探す" },
  { href: "/developer/login", title: "開発者ログイン", description: "JWT 保護の管理入口" },
  { href: "/developer/make", title: "管理画面作成", description: "カテゴリーやページの追加" },
  { href: "/developer/edit", title: "管理画面編集", description: "既存データの編集" },
];

export default function Home() {
  return (
    <main className="mx-auto flex min-h-screen w-full max-w-6xl flex-col gap-6 px-4 py-6 lg:px-6">
      <section className="rounded-3xl border border-border bg-surface p-6">
        <p className="text-xs uppercase tracking-[0.32em] text-muted">MHR-S Item Dict</p>
        <div className="mt-4 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl space-y-3">
            <h1 className="text-3xl font-semibold tracking-tight">モンハンサンブレイクアイテム早見表</h1>
          </div>
        </div>
      </section>

      <section className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
        {routes.map((route) => (
          <Link
            key={route.href}
            href={route.href}
            className="rounded-2xl border border-border bg-surface p-5 transition hover:border-accent hover:bg-accent-soft/40"
          >
            <div className="space-y-2">
              <h2 className="text-lg font-medium">{route.title}</h2>
              <p className="text-sm leading-6 text-muted">{route.description}</p>
            </div>
          </Link>
        ))}
      </section>
    </main>
  );
}
