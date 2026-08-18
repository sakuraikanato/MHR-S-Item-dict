import { Hono } from "hono";
import { catalogService } from "../services/catalog-service";
import { itemQuerySchema } from "@mhr/validation";
import { catalogRepository } from "../repositories/catalog-repository";
import { error, ok } from "./shared";

import { createItemCategorySchema } from "../utils/query-schema";
import { getItemCategoryChain, itemCategories } from "@mhr/types";

export const itemRoutes = new Hono()

.get("/", (c) => {
  const result = itemQuerySchema.safeParse(c.req.query());
  if (!result.success) {
    return c.json(error("BAD_REQUEST", "入力値が正しくありません"), 400);
  }

  const items = catalogService.searchItems(result.data);
  return c.json(ok(items));
})

.get("/category", async (c) => {
  try {
    const categories = await catalogRepository.getItemCategories();
    return c.json({categories}, 200)
  } catch {
    return c.json({}, 400);
  }
})

.get("/category/chain/:id", async (c) => {
  try {
    const categoryChain = await catalogRepository.getItemCategoryChain(Number(c.req.param("id")))
    return c.json(categoryChain, 200);
  } catch(e) {
    return c.json(e, 400);
  }
})

.post("/category", async (c) => {
  console.log(await c.req.json());
  const result = createItemCategorySchema.safeParse(await c.req.json());
  if (result.success) {
    const {name, slug, parentId} = result.data;
    catalogRepository.createItemCategory(name, slug, parentId);
    return c.json({}, 200);
  }
  return c.json(result.error, 400);
})

.get("/:slug", (c) => {
  const item = catalogRepository.getItemBySlug(c.req.param("slug"));
  if (!item) {
    return c.json(error("NOT_FOUND", "データが見つかりません"), 404);
  }

  return c.json(
    ok({
      item,
      acquisitions: catalogRepository.getItemAcquisitionsByItemId(item.id),
    }),
  );
});