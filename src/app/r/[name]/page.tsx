import Link from "next/link";
import { prisma } from "@/lib/prisma";

type Props = {
  params: Promise<{ name: string }>;
};

export default async function SubredditPage({ params }: Props) {
  const { name } = await params;
  const subreddit = await prisma.subreddit.findUnique({
    where: { name },
  });

  if (!subreddit) {
    return (
      <main className="mx-auto w-full max-w-4xl px-6 py-16">
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          Subreddit not found.
        </div>
      </main>
    );
  }

  const posts = await prisma.post.findMany({
    where: { subredditId: subreddit.id },
    orderBy: { createdAt: "desc" },
    include: {
      author: { select: { username: true } },
      _count: { select: { comments: true, votes: true } },
    },
  });

  return (
    <main className="mx-auto w-full max-w-5xl px-6 py-10">
      <header className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
        <p className="text-sm font-semibold uppercase tracking-widest text-slate-400">
          r/{subreddit.name}
        </p>
        <h1 className="mt-2 text-2xl font-semibold text-slate-900">
          {subreddit.title}
        </h1>
        {subreddit.description ? (
          <p className="mt-2 text-sm text-slate-600">
            {subreddit.description}
          </p>
        ) : null}
        <div className="mt-4 flex gap-3">
          <Link
            href="/submit"
            className="rounded-full bg-slate-900 px-4 py-2 text-sm font-semibold text-white"
          >
            Create post
          </Link>
        </div>
      </header>

      <section className="mt-8 space-y-4">
        {posts.length === 0 ? (
          <div className="rounded-3xl border border-dashed border-slate-200 bg-white p-6 text-slate-600">
            No posts yet.
          </div>
        ) : (
          posts.map((post) => (
            <article
              key={post.id}
              className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm"
            >
              <div className="flex items-center justify-between text-sm text-slate-500">
                <span>u/{post.author.username}</span>
                <span>{post.createdAt.toLocaleDateString()}</span>
              </div>
              <Link href={`/post/${post.id}`}>
                <h2 className="mt-3 text-xl font-semibold text-slate-900">
                  {post.title}
                </h2>
              </Link>
              {post.content ? (
                <p className="mt-2 text-sm text-slate-600">
                  {post.content.slice(0, 220)}
                </p>
              ) : null}
              <div className="mt-4 flex items-center gap-4 text-sm text-slate-500">
                <span>{post._count.votes} votes</span>
                <span>{post._count.comments} comments</span>
              </div>
            </article>
          ))
        )}
      </section>
    </main>
  );
}
