type SearchParams = Record<string, string | string[] | undefined>;

export default async function DeveloperEditPage({ searchParams }: { searchParams: Promise<SearchParams> }) {
  const params = await searchParams;
  const type = typeof params.type === "string" ? params.type : "page";
  const id = typeof params.id === "string" ? params.id : "";

  return (
    <main className="mx-auto min-h-screen max-w-4xl px-4 py-6 lg:px-6">
      <section className="rounded-3xl border border-border bg-surface p-6">
        <p className="text-xs uppercase tracking-[0.32em] text-muted">Developer Edit</p>
        <h1 className="mt-3 text-3xl font-semibold tracking-tight">カテゴリーまたはページ編集</h1>
        <p className="mt-3 max-w-2xl text-sm leading-6 text-muted">
          右クリックメニューからはページ編集のみ、カテゴリー編集はこの画面か管理 UI から実行します。
        </p>
      </section>

      <section className="mt-6 rounded-2xl border border-border bg-surface p-5">
        <div className="grid gap-4 md:grid-cols-2">
          <div>
            <p className="text-sm font-medium">編集種別</p>
            <p className="mt-2 rounded-xl border border-border bg-background px-4 py-2 text-sm text-muted">{type}</p>
          </div>
          <div>
            <p className="text-sm font-medium">対象 ID</p>
            <p className="mt-2 rounded-xl border border-border bg-background px-4 py-2 text-sm text-muted">{id || "未指定"}</p>
          </div>
        </div>
        <div className="mt-5 rounded-2xl border border-dashed border-border p-4 text-sm text-muted">
          ここでは UI の骨組みを示し、実際の更新処理は API 側の JWT 認証付きエンドポイントへ集約します。
        </div>
      </section>
    </main>
  );
}