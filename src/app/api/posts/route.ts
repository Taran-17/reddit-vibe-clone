import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { postSchema } from "@/lib/validators";
import { getAuthUser } from "@/lib/auth";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const subredditName = searchParams.get("subreddit");

  const posts = await prisma.post.findMany({
    where: subredditName ? { subreddit: { name: subredditName } } : undefined,
    orderBy: { createdAt: "desc" },
    take: 30,
    include: {
      author: { select: { id: true, username: true } },
      subreddit: { select: { id: true, name: true, title: true } },
      _count: { select: { comments: true, votes: true } },
    },
  });

  return NextResponse.json({ posts });
}

export async function POST(req: Request) {
  const user = await getAuthUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await req.json().catch(() => null);
  const parsed = postSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid payload" }, { status: 400 });
  }

  const { subredditName, title, content } = parsed.data;
  const subreddit = await prisma.subreddit.findUnique({
    where: { name: subredditName },
  });

  if (!subreddit) {
    return NextResponse.json({ error: "Subreddit not found" }, { status: 404 });
  }

  const post = await prisma.post.create({
    data: {
      title,
      content,
      authorId: user.sub,
      subredditId: subreddit.id,
    },
  });

  return NextResponse.json({ post }, { status: 201 });
}
