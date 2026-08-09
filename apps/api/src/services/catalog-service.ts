import type { GameVersion } from "@mhr/types";
import { catalogRepository } from "../repositories/catalog-repository";

const normalize = (value: string) => value.normalize("NFKC").toLowerCase().replaceAll(/\s+/g, "");

export const catalogService = {
  searchItems(filters: { search?: string; category?: string; rarity?: number; version?: GameVersion }) {
    const items = catalogRepository.getItems();
    return items.filter((item) => {
      if (filters.category) {
        const category = catalogRepository.getItemCategoryBySlug(filters.category);
        if (!category) {
          return false;
        }

        const categoryChain = catalogRepository.getItemCategoryChain(item.categoryId);
        if (!categoryChain.some((entry) => entry.id === category.id)) {
          return false;
        }
      }

      if (typeof filters.rarity === "number" && item.rarity !== filters.rarity) {
        return false;
      }

      if (filters.version && item.gameVersion !== filters.version) {
        return false;
      }

      if (!filters.search) {
        return true;
      }

      const query = normalize(filters.search);
      return [item.name, item.reading, item.description, item.notes].some((field) => normalize(field).includes(query));
    });
  },
  searchMonsters(filters: { search?: string; category?: string; version?: GameVersion }) {
    const monsters = catalogRepository.getMonsters();
    return monsters.filter((monster) => {
      if (filters.category) {
        const category = catalogRepository.getMonsterCategoryBySlug(filters.category);
        if (!category) {
          return false;
        }

        const categoryChain = catalogRepository.getMonsterCategoryChain(monster.categoryId);
        if (!categoryChain.some((entry) => entry.id === category.id)) {
          return false;
        }
      }

      if (filters.version && monster.gameVersion !== filters.version) {
        return false;
      }

      if (!filters.search) {
        return true;
      }

      const query = normalize(filters.search);
      return [monster.name, monster.reading, monster.description].some((field) => normalize(field).includes(query));
    });
  },
};