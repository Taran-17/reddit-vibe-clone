import Link from "next/link";
import { prisma } from "@/lib/prisma";

export default async function Home() {
  if (!process.env.DATABASE_URL) {
    return (
      <main className="mx-auto w-full max-w-6xl px-6 py-10">
        <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <h1 className="text-2xl font-semibold text-slate-900">
            Add your database connection
          </h1>
          <p className="mt-2 text-slate-600">
            Create a `.env` file with `DATABASE_URL` to load the feed.
          </p>
        </section>
      </main>
    );
  }

  const [posts, subreddits] = await Promise.all([
    prisma.post.findMany({
      orderBy: { createdAt: "desc" },
      take: 20,
      include: {
        author: { select: { username: true } },
        subreddit: { select: { name: true, title: true } },
        _count: { select: { comments: true, votes: true } },
      },
    }),
    prisma.subreddit.findMany({
      orderBy: { createdAt: "desc" },
      take: 10,
    }),
  ]);

  return (
    <main className="mx-auto flex w-full max-w-6xl gap-8 px-6 py-10">
      <section className="flex-1 space-y-6">
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <h1 className="text-3xl font-semibold tracking-tight text-slate-900">
            Your feed
          </h1>
          <p className="mt-3 text-base text-slate-600">
            Fresh posts from the latest communities. Start a subreddit or share
            your first post.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href="/subreddits/new"
              className="rounded-full bg-orange-500 px-5 py-2 text-sm font-semibold text-white"
            >
              Create subreddit
            </Link>
            <Link
              href="/submit"
              className="rounded-full border border-slate-200 px-5 py-2 text-sm font-semibold text-slate-700"
            >
              Create post
            </Link>
          </div>
        </div>

        <div className="space-y-4">
          {posts.length === 0 ? (
            <div className="rounded-3xl border border-dashed border-slate-200 bg-white p-6 text-slate-600">
              No posts yet. Create the first one.
            </div>
          ) : (
            posts.map((post) => (
              <article
                key={post.id}
                className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm"
              >
                <div className="flex items-center justify-between text-sm text-slate-500">
                  <span>r/{post.subreddit.name}</span>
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
                  <span>u/{post.author.username}</span>
                </div>
              </article>
            ))
          )}
        </div>
      </section>

      <aside className="hidden w-80 space-y-6 lg:block">
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <p className="text-sm font-semibold uppercase tracking-widest text-slate-400">
            Communities
          </p>
          <ul className="mt-4 space-y-3 text-sm text-slate-600">
            {subreddits.length === 0 ? (
              <li>No subreddits yet.</li>
            ) : (
              subreddits.map((sub) => (
                <li key={sub.id}>
                  <Link
                    href={`/r/${sub.name}`}
                    className="font-semibold text-slate-900"
                  >
                    r/{sub.name}
                  </Link>
                </li>
              ))
            )}
          </ul>
        </div>
      </aside>
    </main>
  );
}
