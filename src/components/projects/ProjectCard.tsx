import { Link } from 'react-router-dom'
import { displayDate } from '../../lib/dates.ts'
import type { Project } from '../../types/api.ts'

export function ProjectCard({ project }: { project: Project }) {
  const tasks = project.tasks ?? []
  const active = tasks.filter((task) => task.status === 'ACTIVE').length

  return (
    <Link
      to={`/projects/${project.projectId}`}
      className="flex min-h-44 flex-col justify-between rounded-3xl border border-line bg-panel/90 p-5 shadow-sm shadow-copper/5 transition hover:-translate-y-0.5 hover:border-copper hover:shadow-md hover:shadow-accent-3/10"
    >
      <div>
        <p className="text-[11px] uppercase tracking-[0.16em] text-copper">Takenbord</p>
        <h2 className="mt-1 font-serif text-3xl leading-none">{project.name}</h2>
        <p className="mt-3 line-clamp-3 text-sm text-muted">{project.description}</p>
      </div>
      <p className="mt-6 text-sm">
        <span className="text-copper">{active} actief</span>
        <span className="text-muted"> · {tasks.length} taken</span>
        <span className="mt-1 block text-muted">
          {displayDate(project.startDate)} — {displayDate(project.endDate)}
        </span>
        <span className="mt-3 block font-medium text-ink">Open bord →</span>
      </p>
    </Link>
  )
}
