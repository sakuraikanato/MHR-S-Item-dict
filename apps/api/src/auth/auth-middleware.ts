import type { Context, Next } from "hono";
import { getCookie } from "hono/cookie";
import { verifyDeveloperJwt } from "./jwt";
import { cookieName } from "./token";

export interface AuthVariables {
  userId?: string;
  username?: string;
  role?: string;
  tokenVersion?: number;
}

export const authMiddleware = async (c: Context<{ Variables: AuthVariables }>, next: Next) => {
  const token = getCookie(c, cookieName);

  if (!token) {
    return c.json({ data: null, error: { code: "UNAUTHORIZED", message: "認証が必要です" } }, 401);
  }

  try {
    const payload = await verifyDeveloperJwt(token);
    c.set("userId", payload.sub);
    c.set("username", payload.username);
    c.set("role", payload.role);
    c.set("tokenVersion", payload.tokenVersion);
    await next();
  } catch {
    return c.json({ data: null, error: { code: "UNAUTHORIZED", message: "認証が必要です" } }, 401);
  }
};