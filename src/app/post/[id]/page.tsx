import { prisma } from "@/lib/prisma";
import CommentForm from "@/components/forms/CommentForm";
import VoteButtons from "@/components/votes/VoteButtons";
import { buildCommentTree } from "@/lib/comments";

type Props = {
  params: Promise<{ id: string }>;
};

export default async function PostDetailPage({ params }: Props) {
  const { id } = await params;
  const post = await prisma.post.findUnique({
    where: { id },
    include: {
      author: { select: { username: true } },
      subreddit: { select: { name: true } },
      votes: true,
      comments: {
        orderBy: { createdAt: "asc" },
        include: {
          author: { select: { username: true } },
          votes: true,
        },
      },
    },
  });

  if (!post) {
    return (
      <main className="mx-auto w-full max-w-4xl px-6 py-16">
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          Post not found.
        </div>
      </main>
    );
  }

  const commentTree = buildCommentTree(post.comments);

  return (
    <main className="mx-auto w-full max-w-4xl px-6 py-10">
      <article className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex items-center justify-between text-sm text-slate-500">
          <span>r/{post.subreddit.name}</span>
          <span>{post.createdAt.toLocaleDateString()}</span>
        </div>
        <h1 className="mt-3 text-2xl font-semibold text-slate-900">
          {post.title}
        </h1>
        {post.content ? (
          <p className="mt-3 text-base text-slate-600">{post.content}</p>
        ) : null}
        <div className="mt-4 flex items-center gap-3 text-sm text-slate-500">
          <span>u/{post.author.username}</span>
          <span>{post.votes.length} votes</span>
        </div>
        <VoteButtons
          targetId={post.id}
          targetType="post"
          initialVotes={post.votes.reduce((sum, v) => sum + v.value, 0)}
        />
      </article>

      <section className="mt-8 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="text-lg font-semibold text-slate-900">Comments</h2>
        <CommentForm postId={post.id} />
        <div className="mt-6 space-y-4">
          {commentTree.length === 0 ? (
            <p className="text-sm text-slate-500">No comments yet.</p>
          ) : (
            commentTree.map((comment) => (
              <CommentThread key={comment.id} comment={comment} depth={0} />
            ))
          )}
        </div>
      </section>
    </main>
  );
}

type CommentNode = ReturnType<typeof buildCommentTree>[number];

function CommentThread({
  comment,
  depth,
}: {
  comment: CommentNode;
  depth: number;
}) {
  return (
    <div className="space-y-3" style={{ marginLeft: depth * 16 }}>
      <div className="rounded-2xl border border-slate-100 bg-slate-50 p-4">
        <div className="flex items-center justify-between text-xs text-slate-500">
          <span>u/{comment.author.username}</span>
          <span>{comment.createdAt.toLocaleDateString()}</span>
        </div>
        <p className="mt-2 text-sm text-slate-700">{comment.content}</p>
        <VoteButtons
          targetId={comment.id}
          targetType="comment"
          initialVotes={comment.votes.reduce((sum, v) => sum + v.value, 0)}
        />
      </div>
      {comment.replies.map((reply) => (
        <CommentThread key={reply.id} comment={reply} depth={depth + 1} />
      ))}
    </div>
  );
}
