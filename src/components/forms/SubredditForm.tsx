"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export default function SubredditForm() {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    setLoading(true);

    const form = new FormData(e.currentTarget);
    const description = String(form.get("description") ?? "").trim();
    const payload = {
      name: String(form.get("name") ?? "").trim(),
      title: String(form.get("title") ?? "").trim(),
      description: description.length > 0 ? description : undefined,
    };

    const res = await fetch("/api/subreddits", {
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
        issues.length > 0
          ? issues.join(", ")
          : data.error ?? "Unable to create subreddit"
      );
      return;
    }

    const data = await res.json();
    router.push(`/r/${data.subreddit.name}`);
    router.refresh();
  }

  return (
    <form onSubmit={handleSubmit} className="mt-6 space-y-4">
      <div>
        <label className="text-sm font-semibold text-slate-700">Name</label>
        <input
          name="name"
          required
          className="mt-2 w-full rounded-2xl border border-slate-200 px-4 py-3 text-sm"
        />
      </div>
      <div>
        <label className="text-sm font-semibold text-slate-700">Title</label>
        <input
          name="title"
          required
          className="mt-2 w-full rounded-2xl border border-slate-200 px-4 py-3 text-sm"
        />
      </div>
      <div>
        <label className="text-sm font-semibold text-slate-700">
          Description
        </label>
        <textarea
          name="description"
          rows={4}
          className="mt-2 w-full rounded-2xl border border-slate-200 px-4 py-3 text-sm"
        />
      </div>
      {error ? <p className="text-sm text-red-500">{error}</p> : null}
      <button
        type="submit"
        disabled={loading}
        className="w-full rounded-full bg-orange-500 px-4 py-3 text-sm font-semibold text-white"
      >
        {loading ? "Creating..." : "Create subreddit"}
      </button>
    </form>
  );
}
