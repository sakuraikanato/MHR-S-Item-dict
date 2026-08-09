import { Hono } from "hono";
import { developerUserCreateSchema, deleteRequestSchema } from "@mhr/validation";
import { authMiddleware } from "../auth/auth-middleware";
import { developerDeleteTokenEnv, developerUserCreateTokenEnv } from "../auth/token";
import { userRepository } from "../repositories/user-repository";
import { error, ok } from "./shared";

export const developerRoutes = new Hono();

developerRoutes.use("*", authMiddleware);

developerRoutes.get("/users", async (c) => {
  return c.json(ok(await userRepository.listUsers()));
});

developerRoutes.post("/users", async (c) => {
  const body = await c.req.json().catch(() => null);
  const result = developerUserCreateSchema.safeParse(body);

  if (!result.success) {
    return c.json(error("BAD_REQUEST", "入力値が正しくありません"), 400);
  }

  if (result.data.token !== (process.env[developerUserCreateTokenEnv] ?? "local-user-create-token")) {
    return c.json(error("UNAUTHORIZED", "認証が必要です"), 401);
  }

  const user = await userRepository.createDeveloperUser(result.data.username, result.data.password);
  return c.json(ok({ user }));
});

developerRoutes.delete("/users/:id", async (c) => {
  const body = await c.req.json().catch(() => null);
  const result = deleteRequestSchema.safeParse(body);

  if (!result.success) {
    return c.json(error("BAD_REQUEST", "入力値が正しくありません"), 400);
  }

  if (result.data.token !== (process.env[developerDeleteTokenEnv] ?? "local-user-delete-token")) {
    return c.json(error("UNAUTHORIZED", "認証が必要です"), 401);
  }

  const user = await userRepository.deactivateUser(Number(c.req.param("id")));
  if (!user) {
    return c.json(error("NOT_FOUND", "データが見つかりません"), 404);
  }

  return c.json(ok({ user }));
});