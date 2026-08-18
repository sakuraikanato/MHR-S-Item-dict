// import {
//   getItemBySlug,
//   getItemCategoryBySlug,
//   getItemCategoryChildren,
//   getItemCategoryChain,
//   getMonsterBySlug,
//   getMonsterCategoryBySlug,
//   getMonsterCategoryChildren,
//   getMonsterCategoryChain,
//   getRootItemCategories,
//   getRootMonsterCategories,
//   itemAcquisitionsByItemId,
//   itemCategories,
//   items,
//   monsterMediaByMonsterId,
//   monsterCategories,
//   monsters,
// } from "@mhr/types";

import { 
  items,
  itemCategories,
  itemAcquisitions,
  monsterCategories,
  monsterMedia,
  monsters
} from "api/db/schema";
import { 
  itemCategorySchema,
  monsterCategorySchema
} from "@mhr/validation";

import db from "api/db";
import { sql, eq, isNull } from "drizzle-orm";

import z from "zod";
// import { camelCaseSchema } from 'zod-to-camel-case';
import { monstersBySlug } from "@mhr/types";

import { createItemCategorySchema } from "../utils/query-schema"
import camelcaseKeys from "camelcase-keys";


const createItemCategory = async (
  name: string,
  slug: string,
  parentId: number | null,
) => {
  const args = createItemCategorySchema.safeParse({name, slug, parentId});
  if (args.success) {
    await db.insert(itemCategories).values({
      name: args.data.name, 
      slug: args.data.slug, 
      parentId: args.data.parentId, 
      displayOrder: 0, 
      isVisible: true
    })
  } else {
    return null;
  }
}

const getItemCategories = async () => {
  const allitemCategories = await db.select().from(itemCategories);
  return allitemCategories;
}

const getRootItemCategories = async () => {
  const rootItemCategories = await db.select().from(itemCategories).where(isNull(itemCategories.parentId));
  
  return rootItemCategories;
}

const getItemCategoryBySlug = async (slug: string) => {
  const itemCategory = await db.select().from(itemCategories).where(eq(itemCategories.slug, slug));
  return itemCategory[0]
}

const getItemCategoryChildren = async (parent_id: number) => {
  const childrenItemCategories = await db.select().from(itemCategories).where(eq(itemCategories.parentId, parent_id));
  return childrenItemCategories
}

const getItemCategoryChain = async (childrenId: number) => {
  let raw_result = await db.execute(sql`
  WITH RECURSIVE category_hierarchy AS (
    SELECT
      id,
      name,
      slug,
      parent_id,
      display_order,
      is_visible,
      0 AS depth
    FROM item_categories
    WHERE id = ${childrenId}

    UNION ALL

    SELECT
      parent.id,
      parent.name,
      parent.slug,
      parent.parent_id,
      parent.display_order,
      parent.is_visible,
      child.depth + 1
    FROM item_categories AS parent
    INNER JOIN category_hierarchy AS child
      ON parent.id = child.parent_id
  )
  SELECT
    id,
    name,
    slug,
    parent_id,
    display_order,
    is_visible,
    depth
  FROM category_hierarchy
  ORDER BY depth DESC
`);
  console.log(camelcaseKeys(raw_result[0]))
  const itemCategoriesSchema = z.array(itemCategorySchema);
  const result = itemCategoriesSchema.safeParse(camelcaseKeys(raw_result[0]));
  if (result.success) {
    return result.data
  }
  throw result.error;
}

const getItems = async () => {
  const allItems = await db.select().from(items);
  return allItems;
};

const getItemBySlug = async (slug: string) => {
  const item = await db.select().from(items).where(eq(items.slug, slug));
  return item;
};

const getItemAcquisitionsByItemId = async (itemId: number) => {
  const itemAcquisition = await db.select().from(itemAcquisitions).where(eq(itemAcquisitions.id, itemId));
  return itemAcquisition;
}

const getRootMonsterCategories = async () => {
  const rootMonsterCategories = await db.select().from(monsterCategories).where(isNull(monsterCategories.parentId));
  return rootMonsterCategories;
}

const getMonsterCategoryBySlug = async (slug: string) => {
  const monsterCatefory = await db.select().from(monsterCategories).where(eq(monsterCategories.slug, slug));
  return monsterCatefory;
}

const getMonsterCategoryChildren = async (parentId: number) => {
  const monsterCategoriesChildren = await db.select().from(monsterCategories).where(eq(monsterCategories.parentId, parentId));
  return monsterCategoriesChildren;
}

const getMonsterCategoryChain = async (childrenId: number) => {
  let raw_result = await db.execute(sql`
  WITH RECURSIVE category_hierarchy AS (
    SELECT
      id,
      name,
      slug,
      parent_id,
      displayOrder,
      isVisible,
      0 AS depth
    FROM monster_categories
    WHERE id = ${childrenId}

    UNION ALL

    SELECT
      parent.id,
      parent.name,
      parent.slug,
      parent.parent_id,
      parent.displayOrder,
      parent.isVisible,
      child.depth + 1
    FROM monster_categories AS parent
    INNER JOIN category_hierarchy AS child
      ON parent.id = child.parent_id
  )
  SELECT
    id,
    name,
    slug,
    parent_id,
    displayOrder,
    isVisible,
    depth
  FROM category_hierarchy
  ORDER BY depth DESC
`)

  console.log(raw_result[0])
  const monsterCategoriesSchema = z.array(monsterCategorySchema);
  const result = monsterCategoriesSchema.safeParse(raw_result[0]);
  if (result.success) {
    return result.data
  }
  return null;
};

const getMonsters = async () => {
  const allMonsters = await db.select().from(monsters);
  return allMonsters;
}

const getMonsterBySlug = async (slug: string) => {
  const monster = await db.select().from(monsters).where(eq(monsters.slug, slug));
  return monster;
}

export const catalogRepository = {
  createItemCategory,
  getRootItemCategories,
  getItemCategories,
  getItemCategoryBySlug,
  getItemCategoryChildren,
  getItemCategoryChain,
  getItems,
  getItemBySlug,
  getItemAcquisitionsByItemId,
  getRootMonsterCategories,
  getMonsterCategoryBySlug, 
  getMonsterCategoryChildren,
  getMonsterCategoryChain,
  getMonsters,
  getMonsterBySlug,
};