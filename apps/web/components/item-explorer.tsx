"use client";

import Image from "next/image";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useMemo, useState } from "react";
import {
  buildItemTree,
  filterItems,
  getDefaultItemCategorySlug,
  getItemCategoryChain,
  getItemCategoryNode,
  type Item,
  type ItemCategory,
} from "../lib/catalog";
import { ExplorerFrame } from "./explorer-frame";
import { ImageModal } from "./image-modal";

interface ItemExplorerProps {
  title: string;
  description: string;
  categories: ItemCategory[];
  initialCategorySlug?: string | null;
  initialItemSlug?: string | null;
}

interface ContextMenuState {
  item: Item;
  x: number;
  y: number;
}

export function ItemExplorer({ title, description, categories, initialCategorySlug, initialItemSlug }: ItemExplorerProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const tree = useMemo(() => buildItemTree(), []);
  const defaultCategorySlug = initialCategorySlug ?? getDefaultItemCategorySlug();
  const activeCategorySlug = searchParams.get("category") ?? defaultCategorySlug;
  const activeItemSlug = searchParams.get("item") ?? initialItemSlug ?? null;
  const search = searchParams.get("search") ?? "";
  const rarity = searchParams.get("rarity") ?? "";
  const version = searchParams.get("version") ?? "";

  const visibleItems = useMemo(
    () => filterItems({ search, categorySlug: activeCategorySlug, rarity: rarity || null, version: version || null }),
    [activeCategorySlug, rarity, search, version],
  );

  const [imagePreview, setImagePreview] = useState<{ src: string; alt: string; caption?: string } | null>(null);
  const [contextMenu, setContextMenu] = useState<ContextMenuState | null>(null);
  const [expandedRoots, setExpandedRoots] = useState<number[]>(tree.map((root) => root.id));

  const selectedItem = visibleItems.find((item) => item.slug === activeItemSlug) ?? visibleItems[0] ?? null;
  const selectedCategory = getItemCategoryNode(activeCategorySlug) ?? categories.find((category) => category.parentId === null) ?? null;

  const selectedCategoryItems = useMemo(() => {
    if (!selectedCategory) {
      return visibleItems;
    }

    const children = categories.filter((category) => category.parentId === selectedCategory.id);
    if (children.length === 0) {
      return visibleItems.filter((item) => item.categoryId === selectedCategory.id);
    }

    return visibleItems.filter((item) => children.some((child) => child.id === item.categoryId));
  }, [categories, selectedCategory, visibleItems]);

  const grouped = useMemo(() => {
    if (!selectedCategory) {
      return [];
    }

    const children = categories.filter((category) => category.parentId === selectedCategory.id);
    if (children.length === 0) {
      return [
        {
          category: selectedCategory,
          items: visibleItems.filter((item) => item.categoryId === selectedCategory.id),
        },
      ];
    }

    return children.map((child) => ({
      category: child,
      items: visibleItems.filter((item) => item.categoryId === child.id),
    }));
  }, [categories, selectedCategory, visibleItems]);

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
      </div>
      <div className="space-y-1">
        {tree.map((root) => {
          const isExpanded = expandedRoots.includes(root.id);
          const isSelected = activeCategorySlug === root.slug;
          const hasChildren = root.children.length > 0;

          return (
            <div key={root.id} className="space-y-1">
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => updateQuery({ category: root.slug, item: null })}
                  className={`flex-1 rounded-xl border px-3 py-2 text-left text-sm transition ${isSelected ? "border-accent bg-accent-soft text-foreground" : "border-border bg-background hover:border-accent/60"}`}
                >
                  {root.name}
                </button>
                {hasChildren ? (
                  <button
                    type="button"
                    onClick={() =>
                      setExpandedRoots((current) =>
                        current.includes(root.id) ? current.filter((id) => id !== root.id) : [...current, root.id],
                      )
                    }
                    className="rounded-xl border border-border bg-background px-3 py-2 text-xs text-muted"
                  >
                    {isExpanded ? "−" : "+"}
                  </button>
                ) : null}
              </div>
              {hasChildren && isExpanded ? (
                <div className="ml-3 space-y-1 border-l border-border pl-3">
                  {root.children.map((child) => (
                    <button
                      key={child.id}
                      type="button"
                      onClick={() => updateQuery({ category: child.slug, item: null })}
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
          <p className="text-xs uppercase tracking-[0.3em] text-muted">アイテム検索</p>
          <h2 className="mt-1 text-xl font-semibold">{selectedCategory?.name ?? title}</h2>
          <p className="mt-1 text-sm text-muted">名称、読み、説明、備考をまとめて検索できます。</p>
        </div>
        <div className="grid gap-2 sm:grid-cols-3">
          <input
            value={search}
            onChange={(event) => updateQuery({ search: event.target.value, item: null })}
            placeholder="アイテム名・読み仮名で検索"
            className="w-full rounded-xl border border-border bg-background px-4 py-2 text-sm outline-none transition focus:border-accent"
          />
          <select
            value={rarity}
            onChange={(event) => updateQuery({ rarity: event.target.value, item: null })}
            className="rounded-xl border border-border bg-background px-4 py-2 text-sm"
          >
            <option value="">レア度すべて</option>
            {Array.from({ length: 8 }, (_, index) => index + 1).map((value) => (
              <option key={value} value={String(value)}>
                レア度 {value}
              </option>
            ))}
          </select>
          <select
            value={version}
            onChange={(event) => updateQuery({ version: event.target.value, item: null })}
            className="rounded-xl border border-border bg-background px-4 py-2 text-sm"
          >
            <option value="">全作品</option>
            <option value="rise">Rise</option>
            <option value="sunbreak">Sunbreak</option>
          </select>
        </div>
      </div>

      <div className="space-y-6">
        {grouped.map(({ category, items: categoryItems }) => (
          <section key={category.id} className="space-y-3">
            <div className="flex items-center justify-between gap-3">
              <div>
                <h3 className="text-sm font-semibold tracking-wide">{category.name}</h3>
                <p className="text-xs text-muted">{categoryItems.length} 件</p>
              </div>
              <button
                type="button"
                onClick={() => updateQuery({ category: category.slug, item: null })}
                className="rounded-full border border-border px-3 py-1.5 text-xs text-muted"
              >
                この分類を表示
              </button>
            </div>
            <div className="grid gap-3 xl:grid-cols-2 2xl:grid-cols-3">
              {categoryItems.map((item) => {
                const active = item.slug === activeItemSlug;
                const categoryPath = getItemCategoryChain(item.categoryId).map((entry) => entry.name).join(" / ");

                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => updateQuery({ item: item.slug })}
                    onContextMenu={(event) => {
                      event.preventDefault();
                      setContextMenu({ item, x: event.clientX, y: event.clientY });
                    }}
                    onTouchStart={() => {
                      const timer = window.setTimeout(() => setContextMenu({ item, x: 24, y: 24 }), 600);
                      window.addEventListener("touchend", () => window.clearTimeout(timer), { once: true });
                    }}
                    className={`group rounded-2xl border p-3 text-left transition ${active ? "border-accent bg-accent-soft" : "border-border bg-background hover:border-accent/50"}`}
                  >
                    <div className="flex items-start gap-3">
                      <div className="relative h-16 w-16 overflow-hidden rounded-xl border border-border bg-black/5">
                        <Image src={item.iconUrl} alt={item.name} fill className="object-contain p-2" unoptimized />
                      </div>
                      <div className="min-w-0 flex-1 space-y-1">
                        <div className="flex items-start justify-between gap-2">
                          <h4 className="truncate text-sm font-medium">{item.name}</h4>
                          <span className="rounded-full border border-border px-2 py-0.5 text-[10px] text-muted">
                            R{item.rarity}
                          </span>
                        </div>
                        <p className="truncate text-xs text-muted">{item.reading}</p>
                        <p className="line-clamp-2 text-xs leading-5 text-muted">{item.description}</p>
                        <p className="text-[10px] text-muted">{categoryPath}</p>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </section>
        ))}

        {selectedCategoryItems.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-border p-8 text-center text-sm text-muted">
            条件に一致するアイテムがありません。
          </div>
        ) : null}
      </div>
    </div>
  );

  const rightPane = selectedItem ? (
    <div className="space-y-4">
      <div className="space-y-1">
        <p className="text-xs uppercase tracking-[0.28em] text-muted">選択中の詳細</p>
        <h2 className="text-xl font-semibold">{selectedItem.name}</h2>
        <p className="text-sm text-muted">{selectedItem.reading}</p>
      </div>

      <div className="rounded-2xl border border-border bg-background p-3">
        <div className="relative aspect-square overflow-hidden rounded-xl border border-border bg-black/5">
          <button type="button" onClick={() => setImagePreview({ src: selectedItem.iconUrl, alt: selectedItem.name })} className="absolute inset-0">
            <Image src={selectedItem.iconUrl} alt={selectedItem.name} fill className="object-contain p-6" unoptimized />
          </button>
        </div>
        <dl className="mt-4 grid grid-cols-2 gap-3 text-sm">
          <div>
            <dt className="text-[10px] uppercase tracking-[0.28em] text-muted">カテゴリ</dt>
            <dd className="mt-1 font-medium">{getItemCategoryChain(selectedItem.categoryId).map((entry) => entry.name).join(" / ")}</dd>
          </div>
          <div>
            <dt className="text-[10px] uppercase tracking-[0.28em] text-muted">レア度</dt>
            <dd className="mt-1 font-medium">{selectedItem.rarity}</dd>
          </div>
          <div className="col-span-2">
            <dt className="text-[10px] uppercase tracking-[0.28em] text-muted">説明</dt>
            <dd className="mt-1 leading-6 text-foreground">{selectedItem.description}</dd>
          </div>
          <div className="col-span-2">
            <dt className="text-[10px] uppercase tracking-[0.28em] text-muted">備考</dt>
            <dd className="mt-1 leading-6 text-foreground">{selectedItem.notes}</dd>
          </div>
        </dl>
      </div>

      <div className="rounded-2xl border border-border bg-background p-3">
        <p className="text-xs uppercase tracking-[0.28em] text-muted">入手方法</p>
        <div className="mt-3 space-y-3 text-sm">
          {selectedItem.slug === "fire-scale" ? (
            <>
              <div className="rounded-xl border border-border p-3">
                <p className="font-medium">リオレウス</p>
                <p className="text-muted">剥ぎ取り / 本体 / 1-2 / 22%</p>
              </div>
              <div className="rounded-xl border border-border p-3">
                <p className="font-medium">火山地帯の討伐依頼</p>
                <p className="text-muted">MR報酬 / 基本報酬 / 1 / 12%</p>
              </div>
            </>
          ) : (
            <div className="rounded-xl border border-dashed border-border p-3 text-muted">
              この素材の入手方法はサンプルデータです。
            </div>
          )}
        </div>
      </div>
    </div>
  ) : (
    <div className="flex h-full min-h-120 items-center justify-center rounded-2xl border border-dashed border-border p-8 text-center text-sm text-muted">
      アイテムを選択すると詳細が表示されます。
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
                updateQuery({ item: contextMenu.item.slug });
                setContextMenu(null);
              }}
              className="block w-full rounded-xl px-3 py-2 text-left text-sm hover:bg-surface-strong"
            >
              詳細を開く
            </button>
            <button
              type="button"
              onClick={() => {
                navigator.clipboard.writeText(contextMenu.item.slug).catch(() => undefined);
                setContextMenu(null);
              }}
              className="block w-full rounded-xl px-3 py-2 text-left text-sm hover:bg-surface-strong"
            >
              slug をコピー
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