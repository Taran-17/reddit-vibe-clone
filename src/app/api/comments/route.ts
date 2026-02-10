import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getAuthUser } from "@/lib/auth";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const postId = searchParams.get("postId");
  if (!postId) {
    return NextResponse.json({ error: "Missing postId" }, { status: 400 });
  }

  const comments = await prisma.comment.findMany({
    where: { postId },
    orderBy: { createdAt: "asc" },
    include: {
      author: { select: { username: true } },
      votes: true,
    },
  });

  return NextResponse.json({ comments });
}

export async function POST(req: Request) {
  const user = await getAuthUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await req.json().catch(() => null);
  if (!body?.postId || !body?.content) {
    return NextResponse.json({ error: "Invalid payload" }, { status: 400 });
  }

  const comment = await prisma.comment.create({
    data: {
      content: body.content,
      postId: body.postId,
      parentId: body.parentId ?? null,
      authorId: user.sub,
    },
  });

  return NextResponse.json({ comment }, { status: 201 });
}
