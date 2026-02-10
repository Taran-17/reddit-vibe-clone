"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

type Subreddit = { id: string; name: string; title: string };

export default function PostForm() {
  const router = useRouter();
  const [subreddits, setSubreddits] = useState<Subreddit[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetch("/api/subreddits")
      .then((res) => res.json())
      .then((data) => setSubreddits(data.subreddits ?? []))
      .catch(() => setSubreddits([]));
  }, []);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    setLoading(true);

    const form = new FormData(e.currentTarget);
    const payload = {
      subredditName: form.get("subredditName"),
      title: form.get("title"),
      content: form.get("content"),
    };

    const res = await fetch("/api/posts", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    setLoading(false);

    if (!res.ok) {
      const data = await res.json().catch(() => ({}));
      setError(data.error ?? "Unable to create post");
      return;
    }

    const data = await res.json();
    router.push(`/post/${data.post.id}`);
    router.refresh();
  }

  return (
    <form onSubmit={handleSubmit} className="mt-6 space-y-4">
      <div>
        <label className="text-sm font-semibold text-slate-700">
          Subreddit
        </label>
        <select
          name="subredditName"
          required
          className="mt-2 w-full rounded-2xl border border-slate-200 px-4 py-3 text-sm"
        >
          <option value="">Select a community</option>
          {subreddits.map((sub) => (
            <option key={sub.id} value={sub.name}>
              r/{sub.name} — {sub.title}
            </option>
          ))}
        </select>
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
        <label className="text-sm font-semibold text-slate-700">Content</label>
        <textarea
          name="content"
          rows={6}
          className="mt-2 w-full rounded-2xl border border-slate-200 px-4 py-3 text-sm"
        />
      </div>
      {error ? <p className="text-sm text-red-500">{error}</p> : null}
      <button
        type="submit"
        disabled={loading}
        className="w-full rounded-full bg-slate-900 px-4 py-3 text-sm font-semibold text-white"
      >
        {loading ? "Posting..." : "Create post"}
      </button>
    </form>
  );
}
