import { useCallback, useEffect, useState } from 'react'
import { useAuth } from '../../auth/auth-context.ts'
import { deleteTask, getTask } from '../../api/tasks.ts'
import { CommentForm } from '../comments/CommentForm.tsx'
import { CommentList } from '../comments/CommentList.tsx'
import { useAsync } from '../../hooks/useAsync.ts'
import { displayDate } from '../../lib/dates.ts'
import { canStepPriority, canStepStatus, priorityLabel, statusLabel } from '../../lib/labels.ts'
import { dangerButtonClass, quietButtonClass } from '../../lib/styles.ts'
import { ErrorNote, LoadingBlock } from '../ui/States.tsx'

type TaskDrawerProps = {
  taskId: number
  busy: boolean
  onClose: () => void
  onChanged: () => void
  onDeleted: () => void
  onPrevStatus: () => void
  onNextStatus: () => void
  onPrevPriority: () => void
  onNextPriority: () => void
}

export function TaskDrawer({
  taskId,
  busy,
  onClose,
  onChanged,
  onDeleted,
  onPrevStatus,
  onNextStatus,
  onPrevPriority,
  onNextPriority,
}: TaskDrawerProps) {
  const { username } = useAuth()
  const load = useCallback(() => getTask(taskId), [taskId])
  const { data: task, loading, error, reload } = useAsync(load)
  const [deleting, setDeleting] = useState(false)
  const [deleteError, setDeleteError] = useState<string | null>(null)

  async function onDeleteTask() {
    if (!window.confirm('Deze taak en alle reacties verwijderen?')) return
    setDeleting(true)
    setDeleteError(null)
    try {
      await deleteTask(taskId)
      onDeleted()
    } catch (err) {
      setDeleteError(err instanceof Error ? err.message : 'Taak verwijderen mislukte.')
      setDeleting(false)
    }
  }

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if (event.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  return (
    <div className="fixed inset-0 z-30 flex justify-end bg-ink/35" onClick={onClose}>
      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Taak"
        className="h-full w-full max-w-md overflow-y-auto border-l border-line bg-panel p-6 shadow-2xl"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="mb-6 flex items-start justify-between gap-4">
          <p className="text-xs uppercase tracking-[0.16em] text-copper">Taak</p>
          <button type="button" className="text-2xl leading-none text-muted" onClick={onClose} aria-label="Sluiten">
            ×
          </button>
        </div>

        {loading && !task ? <LoadingBlock label="Taak laden" /> : null}
        {error && !task ? <ErrorNote message={error} onRetry={reload} /> : null}
        {task ? (
          <div className="grid gap-6">
            <div>
              <h2 className="font-serif text-4xl leading-none">{task.title}</h2>
              <p className="mt-4 text-sm leading-relaxed">{task.description}</p>
            </div>
            <dl className="grid grid-cols-2 gap-3 text-sm">
              <div>
                <dt className="text-xs uppercase tracking-[0.14em] text-muted">Status</dt>
                <dd>{statusLabel[task.status]}</dd>
              </div>
              <div>
                <dt className="text-xs uppercase tracking-[0.14em] text-muted">Prioriteit</dt>
                <dd>{priorityLabel[task.priority]}</dd>
              </div>
              <div>
                <dt className="text-xs uppercase tracking-[0.14em] text-muted">Deadline</dt>
                <dd>{displayDate(task.dueDate)}</dd>
              </div>
              <div>
                <dt className="text-xs uppercase tracking-[0.14em] text-muted">Toegewezen</dt>
                <dd>{task.assigneeId || 'Niemand'}</dd>
              </div>
              <div>
                <dt className="text-xs uppercase tracking-[0.14em] text-muted">Aangemaakt door</dt>
                <dd>{task.createdById || 'Onbekend'}</dd>
              </div>
              <div>
                <dt className="text-xs uppercase tracking-[0.14em] text-muted">Afgerond</dt>
                <dd>{task.completedAt ? displayDate(task.completedAt) : 'Nog niet'}</dd>
              </div>
            </dl>
            <div className="flex flex-wrap gap-2">
              <button type="button" className={quietButtonClass} disabled={busy || deleting || !canStepPriority(task.priority, 'prev')} onClick={onPrevPriority}>
                Lager
              </button>
              <button type="button" className={quietButtonClass} disabled={busy || deleting || !canStepPriority(task.priority, 'next')} onClick={onNextPriority}>
                Hoger
              </button>
              <button type="button" className={quietButtonClass} disabled={busy || deleting || !canStepStatus(task.status, 'prev')} onClick={onPrevStatus}>
                Terug
              </button>
              <button type="button" className={quietButtonClass} disabled={busy || deleting || !canStepStatus(task.status, 'next')} onClick={onNextStatus}>
                Verder
              </button>
              <button type="button" className={dangerButtonClass} disabled={busy || deleting} onClick={onDeleteTask}>
                {deleting ? 'Verwijderen…' : 'Verwijder taak'}
              </button>
            </div>
            {deleteError ? <ErrorNote message={deleteError} /> : null}
            <section className="grid gap-3">
              <h3 className="font-serif text-2xl">Reacties</h3>
              <CommentList comments={task.comments ?? []} onChanged={onChanged} />
              <CommentForm taskId={task.taskId} userId={username} onCreated={onChanged} />
            </section>
          </div>
        ) : null}
      </aside>
    </div>
  )
}
