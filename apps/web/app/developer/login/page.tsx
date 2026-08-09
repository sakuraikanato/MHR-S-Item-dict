import { DeveloperLoginForm } from "@/components/developer-login-form";

export default function DeveloperLoginPage() {
  return (
    <main className="mx-auto min-h-screen max-w-4xl px-4 py-6 lg:px-6">
      <section className="rounded-3xl border border-border bg-surface p-6">
        <p className="text-xs uppercase tracking-[0.32em] text-muted">Developer Access</p>
        <h1 className="mt-3 text-3xl font-semibold tracking-tight">開発者ログイン</h1>
        <p className="mt-3 max-w-2xl text-sm leading-6 text-muted">
          JWT は HttpOnly Cookie に保存し、localStorage には保持しません。
        </p>
      </section>
      <div className="mt-6">
        <DeveloperLoginForm />
      </div>
    </main>
  );
}