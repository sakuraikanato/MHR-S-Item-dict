"use client";

import { useState } from "react";
import { client } from "@/lib/client";

const apiBaseUrl = process.env.NEXT_PUBLIC_API_BASE_URL ?? "";
const defaultApiBaseUrl = "http://localhost:8000";

export function DeveloperLoginForm() {
  const [username, setUsername] = useState("developer");
  const [password, setPassword] = useState("developer1234");
  const [message, setMessage] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsLoading(true);
    setMessage(null);

    try {
      // const response = await fetch(`${(apiBaseUrl || defaultApiBaseUrl)}/api/auth/login`, {
      //   method: "POST",
      //   headers: { "Content-Type": "application/json" },
      //   credentials: "include",
      //   body: JSON.stringify({ username, password }),
      // });
      console.log({username, password})

      const response = await client.api.auth.login.$post({json: {username: username, password: password}});
      const data = await response.json();
      console.log(data)

      if (!response.ok) {
        setMessage(data?.error?.message ?? "ログインに失敗しました。");
        return;
      }

      setMessage("ログイン成功。HttpOnly Cookie を受け取りました。");
    } catch {
      setMessage("API に接続できませんでした。NEXT_PUBLIC_API_BASE_URL か 8000 番の API 起動を確認してください。");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 rounded-2xl border border-border bg-surface p-5">
      <div className="space-y-2">
        <label className="text-sm font-medium" htmlFor="username">
          ユーザー名
        </label>
        <input
          id="username"
          value={username}
          onChange={(event) => setUsername(event.target.value)}
          className="w-full rounded-xl border border-border bg-background px-4 py-2 text-sm outline-none focus:border-accent"
        />
      </div>
      <div className="space-y-2">
        <label className="text-sm font-medium" htmlFor="password">
          パスワード
        </label>
        <input
          id="password"
          type="password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          className="w-full rounded-xl border border-border bg-background px-4 py-2 text-sm outline-none focus:border-accent"
        />
      </div>
      <button
        type="submit"
        disabled={isLoading}
        className="rounded-full bg-accent px-4 py-2 text-sm font-medium text-accent-foreground transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {isLoading ? "送信中..." : "ログイン"}
      </button>
      {message ? <p className="text-sm text-muted">{message}</p> : null}
    </form>
  );
}