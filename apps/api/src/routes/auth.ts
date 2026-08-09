import { Hono } from "hono";
import { setCookie } from "hono/cookie";
import { loginSchema } from "@mhr/validation";
import { authService } from "../services/auth-service";
import { cookieName } from "../auth/token";
import { authMiddleware } from "../auth/auth-middleware";
import { error, ok } from "./shared";

export const authRoutes = new Hono();

authRoutes.post("/login", async (c) => {
  const body = await c.req.json().catch(() => null);
  const result = loginSchema.safeParse(body);

  if (!result.success) {
    return c.json(error("BAD_REQUEST", "入力値が正しくありません"), 400);
  }

  const session = await authService.login(result.data.username, result.data.password);

  if (!session) {
    return c.json(error("UNAUTHORIZED", "認証が必要です"), 401);
  }

  setCookie(c, cookieName, session.token, {
    httpOnly: true,
    sameSite: "Lax",
    secure: true,
    path: "/",
    maxAge: 60 * 60 * 24 * 7,
  });

  return c.json(ok({ user: session.user }));
});

authRoutes.get("/me", authMiddleware, (c) => {
  return c.json(
    ok({
      user: {
        id: Number(c.get("userId")),
        username: c.get("username"),
        role: c.get("role"),
        tokenVersion: c.get("tokenVersion"),
      },
    }),
  );
});