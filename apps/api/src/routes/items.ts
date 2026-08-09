import { Hono } from "hono";
import { catalogService } from "../services/catalog-service";
import { itemQuerySchema } from "@mhr/validation";
import { catalogRepository } from "../repositories/catalog-repository";
import { error, ok } from "./shared";

export const itemRoutes = new Hono();

itemRoutes.get("/", (c) => {
  const result = itemQuerySchema.safeParse(c.req.query());
  if (!result.success) {
    return c.json(error("BAD_REQUEST", "入力値が正しくありません"), 400);
  }

  const items = catalogService.searchItems(result.data);
  return c.json(ok(items));
});

itemRoutes.get("/:slug", (c) => {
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