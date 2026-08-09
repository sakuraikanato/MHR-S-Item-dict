import { ItemExplorer } from "@/components/item-explorer";
import { getDefaultItemCategorySlug } from "@/lib/catalog";
import { itemCategories } from "@mhr/types";

type SearchParams = Record<string, string | string[] | undefined>;

export default async function AllItemPage({ searchParams }: { searchParams: Promise<SearchParams> }) {
  const params = await searchParams;
  const category = typeof params.category === "string" ? params.category : getDefaultItemCategorySlug();
  const item = typeof params.item === "string" ? params.item : null;

  return (
    <ItemExplorer
      title="アイテム検索"
      description="アイテム名、読み仮名、レア度、作品で絞り込めます。"
      categories={itemCategories}
      initialCategorySlug={category}
      initialItemSlug={item}
    />
  );
}