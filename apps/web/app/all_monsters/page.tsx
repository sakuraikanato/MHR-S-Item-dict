import { MonsterExplorer } from "@/components/monster-explorer";
import { getDefaultMonsterCategorySlug } from "@/lib/catalog";
import { monsterCategories, monsterMediaByMonsterId } from "@mhr/types";

type SearchParams = Record<string, string | string[] | undefined>;

export default async function AllMonsterPage({ searchParams }: { searchParams: Promise<SearchParams> }) {
  const params = await searchParams;
  const category = typeof params.category === "string" ? params.category : getDefaultMonsterCategorySlug();
  const monster = typeof params.monster === "string" ? params.monster : null;

  return (
    <MonsterExplorer
      title="モンスター検索"
      description="モンスター名、読み仮名、作品で絞り込みできます。"
      categories={monsterCategories}
      mediaByMonsterId={monsterMediaByMonsterId}
      initialCategorySlug={category}
      initialMonsterSlug={monster}
    />
  );
}