import { Hono } from "hono";
import { cors } from "hono/cors";
import { apiRoutes } from "./routes";

const app = new Hono()

.use("*", cors({
  origin: "*"
}))
.route("/api", apiRoutes)
.get("/", (c) => c.json({ data: { service: "mhr-s-item-dict-api" }, error: null }))

if (import.meta.main) {
  Bun.serve({
    port: Number(process.env.PORT ?? 8000),
    fetch: app.fetch,
  });
}

export type AppType = typeof app
export default app;
