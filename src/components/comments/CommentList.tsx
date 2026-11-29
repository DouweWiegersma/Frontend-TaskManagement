import { useState } from 'react'
import { deleteComment } from '../../api/comments.ts'
import { displayDate } from '../../lib/dates.ts'
import { dangerButtonClass } from '../../lib/styles.ts'
import type { Comment } from '../../types/api.ts'

export function CommentList({
  comments,
  onChanged,
}: {
  comments: Comment[]
  onChanged: () => void
}) {
  const [busyId, setBusyId] = useState<number | null>(null)
  const [error, setError] = useState<string | null>(null)

  if (comments.length === 0) {
    return <p className="text-sm text-muted">Nog geen reacties.</p>
  }

  async function onDelete(commentId: number) {
    if (!window.confirm('Deze reactie verwijderen?')) return
    setBusyId(commentId)
    setError(null)
    try {
      await deleteComment(commentId)
      onChanged()
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Verwijderen mislukte.')
    } finally {
      setBusyId(null)
    }
  }

  return (
    <div className="grid gap-3">
      {error ? <p className="text-sm text-accent-2">{error}</p> : null}
      <ul className="grid gap-3">
        {comments.map((comment) => (
          <li key={comment.commentId} className="rounded-2xl border border-line bg-paper px-3 py-3">
            <div className="flex items-start justify-between gap-3">
              <p className="text-xs uppercase tracking-[0.14em] text-muted">
                {comment.username?.trim() || 'Onbekend'} · {displayDate(comment.createdAt)}
              </p>
              <button
                type="button"
                className={dangerButtonClass}
                disabled={busyId === comment.commentId}
                onClick={() => onDelete(comment.commentId)}
              >
                {busyId === comment.commentId ? '…' : 'Verwijder'}
              </button>
            </div>
            <p className="mt-2 text-sm">{comment.content}</p>
          </li>
        ))}
      </ul>
    </div>
  )
}
