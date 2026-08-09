import { Hono } from "hono";
import { authRoutes } from "./auth";
import { developerRoutes } from "./developer";
import { error, ok } from "./shared";
import { itemRoutes } from "./items";
import { monsterRoutes } from "./monsters";

export const apiRoutes = new Hono();

apiRoutes.get("/health", (c) => c.json(ok({ status: "ok" })));
apiRoutes.route("/items", itemRoutes);
apiRoutes.route("/monsters", monsterRoutes);
apiRoutes.route("/auth", authRoutes);
apiRoutes.route("/developer", developerRoutes);

apiRoutes.notFound((c) => c.json(error("NOT_FOUND", "データが見つかりません"), 404));