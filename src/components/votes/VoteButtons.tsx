"use client";

import { useState } from "react";

type Props = {
  targetId: string;
  targetType: "post" | "comment";
  initialVotes: number;
};

export default function VoteButtons({
  targetId,
  targetType,
  initialVotes,
}: Props) {
  const [votes, setVotes] = useState(initialVotes);
  const [loading, setLoading] = useState(false);

  async function vote(value: 1 | -1) {
    if (loading) return;
    setLoading(true);
    const res = await fetch(`/api/votes/${targetType}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ targetId, value }),
    });
    const data = await res.json().catch(() => null);
    setLoading(false);
    if (res.ok && data?.votes !== undefined) {
      setVotes(data.votes);
    }
  }

  return (
    <div className="mt-3 flex items-center gap-3 text-sm">
      <button
        onClick={() => vote(1)}
        className="rounded-full border border-slate-200 px-3 py-1 text-slate-700"
        disabled={loading}
      >
        ▲
      </button>
      <span className="text-slate-600">{votes}</span>
      <button
        onClick={() => vote(-1)}
        className="rounded-full border border-slate-200 px-3 py-1 text-slate-700"
        disabled={loading}
      >
        ▼
      </button>
    </div>
  );
}
