import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getAuthUser } from "@/lib/auth";

export async function POST(req: Request) {
  const user = await getAuthUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await req.json().catch(() => null);
  if (!body?.targetId || !body?.value) {
    return NextResponse.json({ error: "Invalid payload" }, { status: 400 });
  }

  const value = body.value === 1 ? 1 : -1;
  const existing = await prisma.postVote.findUnique({
    where: { userId_postId: { userId: user.sub, postId: body.targetId } },
  });

  if (existing?.value === value) {
    await prisma.postVote.delete({
      where: { userId_postId: { userId: user.sub, postId: body.targetId } },
    });
  } else {
    await prisma.postVote.upsert({
      where: { userId_postId: { userId: user.sub, postId: body.targetId } },
      create: { userId: user.sub, postId: body.targetId, value },
      update: { value },
    });
  }

  const votes = await prisma.postVote.aggregate({
    where: { postId: body.targetId },
    _sum: { value: true },
  });

  return NextResponse.json({ votes: votes._sum.value ?? 0 });
}
