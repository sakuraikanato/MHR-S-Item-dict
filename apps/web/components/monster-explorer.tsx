"use client";

import Image from "next/image";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useMemo, useState } from "react";
import {
  buildMonsterTree,
  filterMonsters,
  getDefaultMonsterCategorySlug,
  getMonsterCategoryChain,
  getMonsterCategoryNode,
  type Monster,
  type MonsterCategory,
} from "../lib/catalog";
import { ExplorerFrame } from "./explorer-frame";
import { ImageModal } from "./image-modal";

interface MonsterExplorerProps {
  title: string;
  description: string;
  categories: MonsterCategory[];
  mediaByMonsterId: Map<number, Array<{ id: number; imageUrl: string; altText: string; caption: string; mediaType: string; displayOrder: number }>>;
  initialCategorySlug?: string | null;
  initialMonsterSlug?: string | null;
}

interface ContextMenuState {
  monster: Monster;
  x: number;
  y: number;
}

export function MonsterExplorer({
  title,
  description,
  categories,
  mediaByMonsterId,
  initialCategorySlug,
  initialMonsterSlug,
}: MonsterExplorerProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const tree = useMemo(() => buildMonsterTree(), []);
  const defaultCategorySlug = initialCategorySlug ?? getDefaultMonsterCategorySlug();
  const activeCategorySlug = searchParams.get("category") ?? defaultCategorySlug;
  const activeMonsterSlug = searchParams.get("monster") ?? initialMonsterSlug ?? null;
  const search = searchParams.get("search") ?? "";
  const version = searchParams.get("version") ?? "";

  const visibleMonsters = useMemo(
    () => filterMonsters({ search, categorySlug: activeCategorySlug, version: version || null }),
    [activeCategorySlug, search, version],
  );

  const [imagePreview, setImagePreview] = useState<{ src: string; alt: string; caption?: string } | null>(null);
  const [contextMenu, setContextMenu] = useState<ContextMenuState | null>(null);

  const selectedMonster = visibleMonsters.find((monster) => monster.slug === activeMonsterSlug) ?? visibleMonsters[0] ?? null;
  const selectedCategory = getMonsterCategoryNode(activeCategorySlug) ?? categories.find((category) => category.parentId === null) ?? null;

  const grouped = useMemo(() => {
    if (!selectedCategory) {
      return [];
    }

    const children = categories.filter((category) => category.parentId === selectedCategory.id);
    if (children.length === 0) {
      return [
        {
          category: selectedCategory,
          monsters: visibleMonsters.filter((monster) => monster.categoryId === selectedCategory.id),
        },
      ];
    }

    return children.map((child) => ({
      category: child,
      monsters: visibleMonsters.filter((monster) => monster.categoryId === child.id),
    }));
  }, [categories, selectedCategory, visibleMonsters]);

  const updateQuery = (next: Record<string, string | null>) => {
    const params = new URLSearchParams(searchParams.toString());

    for (const [key, value] of Object.entries(next)) {
      if (value === null || value === "") {
        params.delete(key);
      } else {
        params.set(key, value);
      }
    }

    const query = params.toString();
    router.replace(query ? `${pathname}?${query}` : pathname, { scroll: false });
  };

  const leftPane = (
    <div className="space-y-3">
      <div className="space-y-1">
        <p className="text-xs font-medium uppercase tracking-[0.28em] text-muted">カテゴリー</p>
        <p className="text-sm text-muted">大型・小型・古龍などを切り替え</p>
      </div>
      <div className="space-y-1">
        {tree.map((root) => {
          const isSelected = activeCategorySlug === root.slug;

          return (
            <div key={root.id} className="space-y-1">
              <button
                type="button"
                onClick={() => updateQuery({ category: root.slug, monster: null })}
                className={`flex w-full items-center justify-between rounded-xl border px-3 py-2 text-left text-sm transition ${isSelected ? "border-accent bg-accent-soft" : "border-border bg-background hover:border-accent/60"}`}
              >
                <span>{root.name}</span>
                <span className="text-xs text-muted">{root.children.length}</span>
              </button>
              {root.children.length > 0 ? (
                <div className="ml-3 space-y-1 border-l border-border pl-3">
                  {root.children.map((child) => (
                    <button
                      key={child.id}
                      type="button"
                      onClick={() => updateQuery({ category: child.slug, monster: null })}
                      className={`block w-full rounded-lg border px-3 py-2 text-left text-sm transition ${activeCategorySlug === child.slug ? "border-accent bg-accent-soft" : "border-transparent bg-background hover:border-border"}`}
                    >
                      {child.name}
                    </button>
                  ))}
                </div>
              ) : null}
            </div>
          );
        })}
      </div>
    </div>
  );

  const centerPane = (
    <div className="space-y-4">
      <div className="flex flex-col gap-3 border-b border-border pb-4 xl:flex-row xl:items-end xl:justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-muted">モンスター検索</p>
          <h2 className="mt-1 text-xl font-semibold">{selectedCategory?.name ?? title}</h2>
          <p className="mt-1 text-sm text-muted">名称、読み仮名、説明で絞り込みできます。</p>
        </div>
        <div className="grid gap-2 sm:grid-cols-[1fr_auto]">
          <input
            value={search}
            onChange={(event) => updateQuery({ search: event.target.value, monster: null })}
            placeholder="モンスター名・読み仮名で検索"
            className="w-full rounded-xl border border-border bg-background px-4 py-2 text-sm outline-none transition focus:border-accent"
          />
          <select
            value={version}
            onChange={(event) => updateQuery({ version: event.target.value, monster: null })}
            className="rounded-xl border border-border bg-background px-4 py-2 text-sm"
          >
            <option value="">全作品</option>
            <option value="rise">Rise</option>
            <option value="sunbreak">Sunbreak</option>
          </select>
        </div>
      </div>

      <div className="space-y-6">
        {grouped.map(({ category, monsters: categoryMonsters }) => (
          <section key={category.id} className="space-y-3">
            <div className="flex items-center justify-between gap-3">
              <div>
                <h3 className="text-sm font-semibold tracking-wide">{category.name}</h3>
                <p className="text-xs text-muted">{categoryMonsters.length} 件</p>
              </div>
              <button
                type="button"
                onClick={() => updateQuery({ category: category.slug, monster: null })}
                className="rounded-full border border-border px-3 py-1.5 text-xs text-muted"
              >
                この分類を表示
              </button>
            </div>
            <div className="grid gap-3 md:grid-cols-2 2xl:grid-cols-3">
              {categoryMonsters.map((monster) => {
                const active = monster.slug === activeMonsterSlug;
                const categoryPath = getMonsterCategoryChain(monster.categoryId).map((entry) => entry.name).join(" / ");

                return (
                  <button
                    key={monster.id}
                    type="button"
                    onClick={() => updateQuery({ monster: monster.slug })}
                    onContextMenu={(event) => {
                      event.preventDefault();
                      setContextMenu({ monster, x: event.clientX, y: event.clientY });
                    }}
                    className={`rounded-2xl border p-3 text-left transition ${active ? "border-accent bg-accent-soft" : "border-border bg-background hover:border-accent/50"}`}
                  >
                    <div className="space-y-1">
                      <div className="flex items-start justify-between gap-2">
                        <h4 className="text-sm font-medium">{monster.name}</h4>
                        <span className="rounded-full border border-border px-2 py-0.5 text-[10px] text-muted">
                          {monster.gameVersion}
                        </span>
                      </div>
                      <p className="text-xs text-muted">{monster.reading}</p>
                      <p className="line-clamp-2 text-xs leading-5 text-muted">{monster.description}</p>
                      <p className="text-[10px] text-muted">{categoryPath}</p>
                    </div>
                  </button>
                );
              })}
            </div>
          </section>
        ))}
      </div>
    </div>
  );

  const selectedMedia = selectedMonster ? mediaByMonsterId.get(selectedMonster.id)?.sort((left, right) => left.displayOrder - right.displayOrder) ?? [] : [];

  const rightPane = selectedMonster ? (
    <div className="space-y-4">
      <div className="space-y-1">
        <p className="text-xs uppercase tracking-[0.28em] text-muted">選択中の詳細</p>
        <h2 className="text-xl font-semibold">{selectedMonster.name}</h2>
        <p className="text-sm text-muted">{selectedMonster.reading}</p>
      </div>

      <div className="rounded-2xl border border-border bg-background p-3">
        <p className="text-xs uppercase tracking-[0.28em] text-muted">説明</p>
        <p className="mt-2 leading-6 text-sm">{selectedMonster.description}</p>
        <div className="mt-4 grid grid-cols-2 gap-3 text-sm">
          <div>
            <dt className="text-[10px] uppercase tracking-[0.28em] text-muted">カテゴリ</dt>
            <dd className="mt-1 font-medium">{getMonsterCategoryChain(selectedMonster.categoryId).map((entry) => entry.name).join(" / ")}</dd>
          </div>
          <div>
            <dt className="text-[10px] uppercase tracking-[0.28em] text-muted">作品</dt>
            <dd className="mt-1 font-medium">{selectedMonster.gameVersion}</dd>
          </div>
        </div>
      </div>

      <div className="space-y-3 rounded-2xl border border-border bg-background p-3">
        <p className="text-xs uppercase tracking-[0.28em] text-muted">画像資料</p>
        {selectedMedia.map((media) => (
          <button
            key={media.id}
            type="button"
            onClick={() => setImagePreview({ src: media.imageUrl, alt: media.altText, caption: media.caption })}
            className="block w-full overflow-hidden rounded-xl border border-border bg-surface text-left"
          >
            <div className="relative aspect-4/3 bg-black/5">
              <Image src={media.imageUrl} alt={media.altText} fill className="object-contain p-3" unoptimized />
            </div>
            <div className="border-t border-border p-3">
              <p className="text-sm font-medium">{media.altText}</p>
              <p className="mt-1 text-xs text-muted">{media.caption}</p>
            </div>
          </button>
        ))}
        {selectedMedia.length === 0 ? <p className="text-sm text-muted">未登録</p> : null}
      </div>
    </div>
  ) : (
    <div className="flex h-full min-h-120 items-center justify-center rounded-2xl border border-dashed border-border p-8 text-center text-sm text-muted">
      モンスターを選択すると詳細が表示されます。
    </div>
  );

  return (
    <>
      <ExplorerFrame title={title} description={description} leftPane={leftPane} centerPane={centerPane} rightPane={rightPane} />
      {contextMenu ? (
        <div className="fixed inset-0 z-40" onClick={() => setContextMenu(null)}>
          <div
            className="absolute z-50 w-44 rounded-2xl border border-border bg-surface p-2 shadow-2xl"
            style={{ left: contextMenu.x, top: contextMenu.y }}
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => {
                updateQuery({ monster: contextMenu.monster.slug });
                setContextMenu(null);
              }}
              className="block w-full rounded-xl px-3 py-2 text-left text-sm hover:bg-surface-strong"
            >
              詳細を開く
            </button>
          </div>
        </div>
      ) : null}
      {imagePreview ? (
        <ImageModal
          open={Boolean(imagePreview)}
          src={imagePreview.src}
          alt={imagePreview.alt}
          caption={imagePreview.caption}
          onClose={() => setImagePreview(null)}
        />
      ) : null}
    </>
  );
}