import { displayDate } from '../../lib/dates.ts'
import { canStepPriority, canStepStatus, priorityLabel, statusLabel } from '../../lib/labels.ts'
import { quietButtonClass } from '../../lib/styles.ts'
import type { Priority, Task } from '../../types/api.ts'

const tone: Record<Priority, string> = {
  LOW: 'bg-[#7dd3c7]',
  MEDIUM: 'bg-warn',
  HIGH: 'bg-accent-2',
  URGENT: 'bg-[#e11d72]',
  DONE: 'bg-muted',
}

type TaskCardProps = {
  task: Task
  busy: boolean
  onOpen: () => void
  onPrevStatus: () => void
  onNextStatus: () => void
  onPrevPriority: () => void
  onNextPriority: () => void
}

export function TaskCard({
  task,
  busy,
  onOpen,
  onPrevStatus,
  onNextStatus,
  onPrevPriority,
  onNextPriority,
}: TaskCardProps) {
  const comments = task.comments?.length ?? 0

  return (
    <article className="rounded-2xl border border-line bg-panel p-3">
      <div className={`mb-3 h-1.5 rounded-full ${tone[task.priority]}`} />
      <button type="button" className="w-full text-left" onClick={onOpen}>
        <h3 className="font-serif text-2xl leading-none">{task.title}</h3>
        <p className="mt-2 line-clamp-2 text-sm text-muted">{task.description}</p>
      </button>
      <p className="mt-3 text-xs uppercase tracking-[0.14em] text-muted">
        {priorityLabel[task.priority]} · {statusLabel[task.status]}
      </p>
      <p className="mt-1 text-sm">
        {task.assigneeId || 'Niemand'}
        <span className="text-muted"> · {displayDate(task.dueDate)}</span>
      </p>
      {comments > 0 ? <p className="mt-1 text-sm text-copper">{comments} reacties</p> : null}
      <div className="mt-3 flex flex-wrap gap-2">
        <button type="button" className={quietButtonClass} disabled={busy || !canStepPriority(task.priority, 'prev')} onClick={onPrevPriority}>
          Lager
        </button>
        <button type="button" className={quietButtonClass} disabled={busy || !canStepPriority(task.priority, 'next')} onClick={onNextPriority}>
          Hoger
        </button>
        <button type="button" className={quietButtonClass} disabled={busy || !canStepStatus(task.status, 'prev')} onClick={onPrevStatus}>
          Terug
        </button>
        <button type="button" className={quietButtonClass} disabled={busy || !canStepStatus(task.status, 'next')} onClick={onNextStatus}>
          Verder
        </button>
      </div>
    </article>
  )
}
