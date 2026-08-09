import { Hono } from "hono";
import { monsterQuerySchema } from "@mhr/validation";
import { catalogRepository } from "../repositories/catalog-repository";
import { catalogService } from "../services/catalog-service";
import { error, ok } from "./shared";

export const monsterRoutes = new Hono();

monsterRoutes.get("/", (c) => {
  const result = monsterQuerySchema.safeParse(c.req.query());
  if (!result.success) {
    return c.json(error("BAD_REQUEST", "入力値が正しくありません"), 400);
  }

  const monsters = catalogService.searchMonsters(result.data);
  return c.json(ok(monsters));
});

monsterRoutes.get("/:slug", (c) => {
  const monster = catalogRepository.getMonsterBySlug(c.req.param("slug"));
  if (!monster) {
    return c.json(error("NOT_FOUND", "データが見つかりません"), 404);
  }

  return c.json(
    ok({
      monster,
      media: catalogRepository.getMonsterMediaByMonsterId(monster.id),
    }),
  );
});