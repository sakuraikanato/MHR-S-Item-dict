type SearchParams = Record<string, string | string[] | undefined>;

export default async function DeveloperMakePage({ searchParams }: { searchParams: Promise<SearchParams> }) {
  const params = await searchParams;
  const type = typeof params.type === "string" ? params.type : "category";
  const parentId = typeof params.parentId === "string" ? params.parentId : "";
  const categoryId = typeof params.categoryId === "string" ? params.categoryId : "";

  return (
    <main className="mx-auto min-h-screen max-w-4xl px-4 py-6 lg:px-6">
      <section className="rounded-3xl border border-border bg-surface p-6">
        <p className="text-xs uppercase tracking-[0.32em] text-muted">Developer Make</p>
        <h1 className="mt-3 text-3xl font-semibold tracking-tight">カテゴリー・ページ作成</h1>
        <p className="mt-3 max-w-2xl text-sm leading-6 text-muted">
          {type === "category"
            ? "親カテゴリーを持つ場合はカードをネストし、ルートカテゴリーは左サイドに表示します。"
            : "ページ作成は categoryId を指定して実行します。"}
        </p>
      </section>

      <section className="mt-6 rounded-2xl border border-border bg-surface p-5">
        <div className="grid gap-4 md:grid-cols-2">
          <div>
            <p className="text-sm font-medium">現在の作成種別</p>
            <p className="mt-2 rounded-xl border border-border bg-background px-4 py-2 text-sm text-muted">{type}</p>
          </div>
          <div>
            <p className="text-sm font-medium">関連 ID</p>
            <p className="mt-2 rounded-xl border border-border bg-background px-4 py-2 text-sm text-muted">
              {type === "category" ? parentId || "root" : categoryId || "未指定"}
            </p>
          </div>
        </div>
        <div className="mt-5 rounded-2xl border border-dashed border-border p-4 text-sm text-muted">
          実際の登録処理は Hono API の管理エンドポイントで JWT と追加トークンを検証して行います。
        </div>
      </section>
    </main>
  );
}