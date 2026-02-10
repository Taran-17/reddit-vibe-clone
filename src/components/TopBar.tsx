"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

type AuthUser = { id: string; email: string; username: string } | null;

export default function TopBar() {
  const [user, setUser] = useState<AuthUser>(null);

  useEffect(() => {
    let active = true;
    fetch("/api/auth/me")
      .then((res) => res.json())
      .then((data) => {
        if (active) setUser(data.user ?? null);
      })
      .catch(() => {
        if (active) setUser(null);
      });
    return () => {
      active = false;
    };
  }, []);

  async function handleLogout() {
    await fetch("/api/auth/logout", { method: "POST" });
    setUser(null);
  }

  return (
    <header className="border-b border-slate-200 bg-white">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-4">
        <Link href="/" className="flex items-center gap-3">
          <div className="h-9 w-9 rounded-xl bg-orange-500" />
          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-slate-400">
              Reddit Vibe
            </p>
            <p className="text-lg font-semibold text-slate-900">
              Community-driven feeds
            </p>
          </div>
        </Link>
        <div className="flex items-center gap-2">
          {user ? (
            <>
              <span className="text-sm font-semibold text-slate-700">
                u/{user.username}
              </span>
              <button
                onClick={handleLogout}
                className="rounded-full border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700"
              >
                Log out
              </button>
            </>
          ) : (
            <>
              <Link
                href="/login"
                className="rounded-full border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700"
              >
                Log in
              </Link>
              <Link
                href="/register"
                className="rounded-full bg-slate-900 px-4 py-2 text-sm font-semibold text-white"
              >
                Create account
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
