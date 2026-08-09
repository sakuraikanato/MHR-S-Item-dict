import {
  getItemCategoryChildren,
  getItemCategoryChain,
  getItemCategoryBySlug,
  getMonsterCategoryChildren,
  getMonsterCategoryChain,
  getMonsterCategoryBySlug,
  itemCategories,
  items,
  monsterCategories,
  monsters,
  type Item,
  type ItemCategory,
  type Monster,
  type MonsterCategory,
} from "@mhr/types";

export { getItemCategoryChain, getMonsterCategoryChain } from "@mhr/types";

export type CategoryNode = ItemCategory | MonsterCategory;

export interface ItemFilters {
  search: string;
  categorySlug: string | null;
  rarity: string | null;
  version: string | null;
}

export interface MonsterFilters {
  search: string;
  categorySlug: string | null;
  version: string | null;
}

export const normalizeSearchText = (value: string) =>
  value
    .normalize("NFKC")
    .toLowerCase()
    .replaceAll(/\s+/g, "")
    .replaceAll(/[ァ-ヶ]/g, (character) =>
      String.fromCharCode(character.charCodeAt(0) - 0x60),
    );

export const matchesSearch = (source: string, query: string) => {
  if (query.trim().length === 0) {
    return true;
  }

  return normalizeSearchText(source).includes(normalizeSearchText(query));
};

export const buildItemTree = () => {
  const roots = itemCategories.filter((category) => category.parentId === null);

  return roots.map((root) => ({
    ...root,
    children: getItemCategoryChildren(root.id),
  }));
};

export const buildMonsterTree = () => {
  const roots = monsterCategories.filter((category) => category.parentId === null);

  return roots.map((root) => ({
    ...root,
    children: getMonsterCategoryChildren(root.id),
  }));
};

export const getItemCategorySlugFromId = (categoryId: number) =>
  itemCategories.find((category) => category.id === categoryId)?.slug ?? null;

export const getMonsterCategorySlugFromId = (categoryId: number) =>
  monsterCategories.find((category) => category.id === categoryId)?.slug ?? null;

export const getItemCategoryNode = (slug: string | null) => {
  if (!slug) {
    return null;
  }

  return getItemCategoryBySlug(slug) ?? null;
};

export const getMonsterCategoryNode = (slug: string | null) => {
  if (!slug) {
    return null;
  }

  return getMonsterCategoryBySlug(slug) ?? null;
};

export const getDefaultItemCategorySlug = () => itemCategories.find((category) => category.parentId === null)?.slug ?? null;

export const getDefaultMonsterCategorySlug = () => monsterCategories.find((category) => category.parentId === null)?.slug ?? null;

export const filterItems = ({ search, categorySlug, rarity, version }: ItemFilters) =>
  items.filter((item) => {
    const category = itemCategories.find((candidate) => candidate.id === item.categoryId);

    if (categorySlug) {
      const selectedCategory = getItemCategoryBySlug(categorySlug);
      if (!selectedCategory) {
        return false;
      }

      const categoryChain = getItemCategoryChain(item.categoryId);
      if (!categoryChain.some((entry) => entry.id === selectedCategory.id)) {
        return false;
      }
    }

    if (rarity && String(item.rarity) !== rarity) {
      return false;
    }

    if (version && item.gameVersion !== version) {
      return false;
    }

    return [item.name, item.reading, item.description, item.notes, category?.name ?? "", category?.slug ?? ""].some((field) =>
      matchesSearch(field, search),
    );
  });

export const filterMonsters = ({ search, categorySlug, version }: MonsterFilters) =>
  monsters.filter((monster) => {
    const category = monsterCategories.find((candidate) => candidate.id === monster.categoryId);

    if (categorySlug) {
      const selectedCategory = getMonsterCategoryBySlug(categorySlug);
      if (!selectedCategory) {
        return false;
      }

      const categoryChain = getMonsterCategoryChain(monster.categoryId);
      if (!categoryChain.some((entry) => entry.id === selectedCategory.id)) {
        return false;
      }
    }

    if (version && monster.gameVersion !== version) {
      return false;
    }

    return [monster.name, monster.reading, monster.description, category?.name ?? ""].some((field) =>
      matchesSearch(field, search),
    );
  });

export type { Item, ItemCategory, Monster, MonsterCategory };