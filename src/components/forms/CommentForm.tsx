"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

type Props = {
  postId: string;
  parentId?: string | null;
};

export default function CommentForm({ postId, parentId }: Props) {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    setLoading(true);

    const form = new FormData(e.currentTarget);
    const payload = {
      postId,
      parentId,
      content: form.get("content"),
    };

    const res = await fetch("/api/comments", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    setLoading(false);

    if (!res.ok) {
      const data = await res.json().catch(() => ({}));
      setError(data.error ?? "Unable to comment");
      return;
    }

    (e.currentTarget as HTMLFormElement).reset();
    router.refresh();
  }

  return (
    <form onSubmit={handleSubmit} className="mt-4 space-y-3">
      <textarea
        name="content"
        required
        rows={4}
        className="w-full rounded-2xl border border-slate-200 px-4 py-3 text-sm"
        placeholder="Add your comment"
      />
      {error ? <p className="text-sm text-red-500">{error}</p> : null}
      <button
        type="submit"
        disabled={loading}
        className="rounded-full bg-slate-900 px-4 py-2 text-sm font-semibold text-white"
      >
        {loading ? "Posting..." : "Post comment"}
      </button>
    </form>
  );
}
