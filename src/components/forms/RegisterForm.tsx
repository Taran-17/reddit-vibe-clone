"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function RegisterForm() {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    setLoading(true);

    const form = new FormData(e.currentTarget);
    const payload = {
      email: String(form.get("email") ?? "").trim(),
      username: String(form.get("username") ?? "").trim(),
      password: String(form.get("password") ?? ""),
    };

    const res = await fetch("/api/auth/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    setLoading(false);

    if (!res.ok) {
      const data = await res.json().catch(() => ({}));
      const issues = data?.issues
        ? Object.entries(data.issues).flatMap(([field, messages]: any) =>
            Array.isArray(messages)
              ? messages.map((msg: string) => `${field}: ${msg}`)
              : []
          )
        : [];
      setError(
        issues.length > 0 ? issues.join(", ") : data.error ?? "Registration failed"
      );
      return;
    }

    router.push("/");
    router.refresh();
  }

  return (
    <form onSubmit={handleSubmit} className="mt-6 space-y-4">
      <div>
        <label className="text-sm font-semibold text-slate-700">Email</label>
        <input
          name="email"
          type="email"
          required
          className="mt-2 w-full rounded-2xl border border-slate-200 px-4 py-3 text-sm"
        />
      </div>
      <div>
        <label className="text-sm font-semibold text-slate-700">Username</label>
        <input
          name="username"
          required
          className="mt-2 w-full rounded-2xl border border-slate-200 px-4 py-3 text-sm"
        />
      </div>
      <div>
        <label className="text-sm font-semibold text-slate-700">Password</label>
        <input
          name="password"
          type="password"
          required
          className="mt-2 w-full rounded-2xl border border-slate-200 px-4 py-3 text-sm"
        />
      </div>
      {error ? <p className="text-sm text-red-500">{error}</p> : null}
      <button
        type="submit"
        disabled={loading}
        className="w-full rounded-full bg-slate-900 px-4 py-3 text-sm font-semibold text-white"
      >
        {loading ? "Creating..." : "Create account"}
      </button>
    </form>
  );
}
