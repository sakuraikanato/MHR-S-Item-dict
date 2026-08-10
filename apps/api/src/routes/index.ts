import { Hono } from "hono";
import { authRoutes } from "./auth";
import { developerRoutes } from "./developer";
import { error, ok } from "./shared";
import { itemRoutes } from "./items";
import { monsterRoutes } from "./monsters";

export const apiRoutes = new Hono()

.get("/health", (c) => c.json(ok({ status: "ok" })))
.route("/items", itemRoutes)
.route("/monsters", monsterRoutes)
.route("/auth", authRoutes)
.route("/developer", developerRoutes)

.notFound((c) => c.json(error("NOT_FOUND", "データが見つかりません"), 404));