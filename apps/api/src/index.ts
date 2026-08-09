import { Hono } from "hono";
import { apiRoutes } from "./routes";

const app = new Hono();

app.route("/api", apiRoutes);
app.get("/", (c) => c.json({ data: { service: "mhr-s-item-dict-api" }, error: null }));

if (import.meta.main) {
  Bun.serve({
    port: Number(process.env.PORT ?? 8000),
    fetch: app.fetch,
  });
}

export default app;
