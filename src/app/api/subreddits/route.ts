import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { subredditSchema } from "@/lib/validators";
import { getAuthUser } from "@/lib/auth";

export async function GET() {
  const subreddits = await prisma.subreddit.findMany({
    orderBy: { createdAt: "desc" },
    take: 20,
    include: {
      _count: { select: { posts: true, subscriptions: true } },
    },
  });
  return NextResponse.json({ subreddits });
}

export async function POST(req: Request) {
  try {
    const user = await getAuthUser();
    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await req.json().catch(() => null);
    const parsed = subredditSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        {
          error: "Invalid payload",
          issues: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const { name, title, description } = parsed.data;
    const existing = await prisma.subreddit.findUnique({ where: { name } });
    if (existing) {
      return NextResponse.json({ error: "Subreddit exists" }, { status: 409 });
    }

    const subreddit = await prisma.subreddit.create({
      data: {
        name,
        title,
        description,
        creatorId: user.sub,
      },
    });

    return NextResponse.json({ subreddit }, { status: 201 });
  } catch (err) {
    console.error("Create subreddit failed:", err);
    const message =
      err instanceof Error ? err.message : "Unexpected server error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
