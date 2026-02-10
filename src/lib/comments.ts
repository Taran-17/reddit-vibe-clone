type CommentRecord = {
  id: string;
  content: string;
  createdAt: Date;
  author: { username: string };
  parentId: string | null;
  votes: { value: number }[];
};

export type CommentNode = CommentRecord & { replies: CommentNode[] };

export function buildCommentTree(comments: CommentRecord[]) {
  const map = new Map<string, CommentNode>();
  const roots: CommentNode[] = [];

  comments.forEach((comment) => {
    map.set(comment.id, { ...comment, replies: [] });
  });

  map.forEach((comment) => {
    if (comment.parentId) {
      const parent = map.get(comment.parentId);
      if (parent) {
        parent.replies.push(comment);
        return;
      }
    }
    roots.push(comment);
  });

  return roots;
}
