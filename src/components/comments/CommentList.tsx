import { displayDate } from '../../lib/dates.ts'
import type { Comment } from '../../types/api.ts'

export function CommentList({ comments }: { comments: Comment[] }) {
  if (comments.length === 0) {
    return <p className="text-sm text-muted">Nog geen reacties.</p>
  }

  return (
    <ul className="grid gap-3">
      {comments.map((comment) => (
        <li key={comment.commentId} className="rounded-2xl border border-line bg-paper px-3 py-3">
          <p className="text-xs uppercase tracking-[0.14em] text-muted">
            {comment.username?.trim() || 'Onbekend'} · {displayDate(comment.createdAt)}
          </p>
          <p className="mt-2 text-sm">{comment.content}</p>
        </li>
      ))}
    </ul>
  )
}
