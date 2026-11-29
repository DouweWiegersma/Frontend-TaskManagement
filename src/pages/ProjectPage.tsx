import { useCallback, useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { deleteProject, getProject } from '../api/projects.ts'
import { nextPriority, nextStatus, prevPriority, prevStatus } from '../api/tasks.ts'
import { useAuth } from '../auth/auth-context.ts'
import { TaskCard } from '../components/tasks/TaskCard.tsx'
import { TaskDrawer } from '../components/tasks/TaskDrawer.tsx'
import { TaskForm } from '../components/tasks/TaskForm.tsx'
import { Modal } from '../components/ui/Modal.tsx'
import { EmptyNote, ErrorNote, LoadingBlock } from '../components/ui/States.tsx'
import { useAsync } from '../hooks/useAsync.ts'
import { displayDate } from '../lib/dates.ts'
import { boardStatuses, statusLabel } from '../lib/labels.ts'
import { dangerButtonClass, primaryButtonClass, quietButtonClass } from '../lib/styles.ts'
import { useProjects } from '../projects/projects-context.ts'

export function ProjectPage() {
  const { projectId: rawId } = useParams()
  const projectId = Number(rawId)
  const validId = Number.isFinite(projectId) && projectId > 0
  const navigate = useNavigate()
  const { username } = useAuth()
  const { reload: reloadProjects } = useProjects()

  const load = useCallback(() => {
    if (!validId) return Promise.reject(new Error('Ongeldig project'))
    return getProject(projectId)
  }, [projectId, validId])
  const { data: project, loading, error, reload } = useAsync(load)

  const [createOpen, setCreateOpen] = useState(false)
  const [selectedTaskId, setSelectedTaskId] = useState<number | null>(null)
  const [taskRevision, setTaskRevision] = useState(0)
  const [busyTaskId, setBusyTaskId] = useState<number | null>(null)
  const [actionError, setActionError] = useState<string | null>(null)
  const [deletingProject, setDeletingProject] = useState(false)

  useEffect(() => {
    document.title = project ? `${project.name} · Werkbord` : 'Project · Werkbord'
  }, [project])

  useEffect(() => {
    setSelectedTaskId(null)
    setCreateOpen(false)
    setActionError(null)
  }, [projectId])

  async function runTaskAction(taskId: number, action: () => Promise<unknown>) {
    setBusyTaskId(taskId)
    setActionError(null)
    try {
      await action()
      setTaskRevision((value) => value + 1)
      reload()
      reloadProjects()
    } catch (err) {
      setActionError(err instanceof Error ? err.message : 'Actie mislukte.')
    } finally {
      setBusyTaskId(null)
    }
  }

  function refreshAfterChange() {
    setTaskRevision((value) => value + 1)
    reload()
    reloadProjects()
  }

  async function onDeleteProject() {
    if (!project) return
    if (!window.confirm(`Project “${project.name}” en alle taken/reacties verwijderen?`)) return
    setDeletingProject(true)
    setActionError(null)
    try {
      await deleteProject(project.projectId)
      reloadProjects()
      navigate('/', { replace: true })
    } catch (err) {
      setActionError(err instanceof Error ? err.message : 'Project verwijderen mislukte.')
      setDeletingProject(false)
    }
  }

  if (!validId) {
    return (
      <EmptyNote title="Ongeldig project">
        <p>Dit adres hoort bij geen project.</p>
        <Link to="/" className={`${quietButtonClass} mt-4 inline-flex`}>
          Terug naar projecten
        </Link>
      </EmptyNote>
    )
  }

  const tasks = project?.tasks ?? []

  return (
    <div>
      <header className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div className="min-w-0 border-l-4 border-accent-2 pl-4">
          <p className="text-xs uppercase tracking-[0.16em] text-muted">
            <Link to="/" className="hover:text-copper">
              Alle projecten
            </Link>
            <span className="mx-1.5 text-line">/</span>
            <span className="text-accent-2">Takenbord</span>
          </p>
          <h1 className="mt-1 font-serif text-5xl leading-none">{project?.name ?? 'Project'}</h1>
          {project ? (
            <p className="mt-3 max-w-2xl text-muted">
              {project.description}
              <span className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm">
                <span>
                  {displayDate(project.startDate)} — {displayDate(project.endDate)}
                </span>
                <span className="text-line">·</span>
                <span>
                  {tasks.length === 1 ? '1 taak' : `${tasks.length} taken`} op dit bord
                </span>
              </span>
            </p>
          ) : null}
        </div>
        <div className="flex flex-wrap gap-2">
          <button type="button" className={primaryButtonClass} onClick={() => setCreateOpen(true)} disabled={!project || deletingProject}>
            Nieuwe taak
          </button>
          <button type="button" className={dangerButtonClass} onClick={onDeleteProject} disabled={!project || deletingProject}>
            {deletingProject ? 'Verwijderen…' : 'Verwijder project'}
          </button>
        </div>
      </header>

      {loading && !project ? <LoadingBlock label="Project laden" /> : null}
      {error && !project ? <ErrorNote message={error} onRetry={reload} /> : null}
      {actionError ? (
        <div className="mb-4">
          <ErrorNote message={actionError} />
        </div>
      ) : null}
      {error && project ? (
        <div className="mb-4">
          <ErrorNote message={error} onRetry={reload} />
        </div>
      ) : null}

      {project && tasks.length === 0 ? (
        <EmptyNote title="Nog geen taken">
          Maak een taak aan en schuif die van gepland naar archief.
        </EmptyNote>
      ) : null}

      {project && tasks.length > 0 ? (
        <div className="-mx-1 rounded-3xl border border-line bg-panel/55 p-3 md:p-4">
          <div className="grid gap-4 xl:grid-cols-4">
            {boardStatuses.map((status) => {
              const columnTasks = tasks.filter((task) => task.status === status)
              return (
                <section key={status} className="min-w-0">
                  <div className="mb-3 flex items-baseline justify-between gap-2 px-1">
                    <h2 className="text-xs uppercase tracking-[0.16em] text-muted">{statusLabel[status]}</h2>
                    <span className="text-sm text-muted">{columnTasks.length}</span>
                  </div>
                  <div className="grid gap-3">
                    {columnTasks.length === 0 ? (
                      <p className="rounded-2xl border border-dashed border-line px-3 py-6 text-sm text-muted">Leeg</p>
                    ) : null}
                    {columnTasks.map((task) => (
                      <TaskCard
                        key={task.taskId}
                        task={task}
                        busy={busyTaskId === task.taskId}
                        onOpen={() => setSelectedTaskId(task.taskId)}
                        onPrevStatus={() => runTaskAction(task.taskId, () => prevStatus(task.taskId))}
                        onNextStatus={() => runTaskAction(task.taskId, () => nextStatus(task.taskId))}
                        onPrevPriority={() => runTaskAction(task.taskId, () => prevPriority(task.taskId))}
                        onNextPriority={() => runTaskAction(task.taskId, () => nextPriority(task.taskId))}
                      />
                    ))}
                  </div>
                </section>
              )
            })}
          </div>
        </div>
      ) : null}

      {tasks.some((task) => task.status === 'CANCELED') ? (
        <section className="mt-8">
          <h2 className="mb-3 font-serif text-2xl">Geannuleerd</h2>
          <div className="grid gap-3 md:grid-cols-2">
            {tasks
              .filter((task) => task.status === 'CANCELED')
              .map((task) => (
                <TaskCard
                  key={task.taskId}
                  task={task}
                  busy={busyTaskId === task.taskId}
                  onOpen={() => setSelectedTaskId(task.taskId)}
                  onPrevStatus={() => runTaskAction(task.taskId, () => prevStatus(task.taskId))}
                  onNextStatus={() => runTaskAction(task.taskId, () => nextStatus(task.taskId))}
                  onPrevPriority={() => runTaskAction(task.taskId, () => prevPriority(task.taskId))}
                  onNextPriority={() => runTaskAction(task.taskId, () => nextPriority(task.taskId))}
                />
              ))}
          </div>
        </section>
      ) : null}

      {createOpen && project ? (
        <Modal title="Nieuwe taak" onClose={() => setCreateOpen(false)}>
          <TaskForm
            projectId={project.projectId}
            defaultAssignee={username}
            onClose={() => setCreateOpen(false)}
            onCreated={refreshAfterChange}
          />
        </Modal>
      ) : null}

      {selectedTaskId != null ? (
        <TaskDrawer
          key={`${selectedTaskId}-${taskRevision}`}
          taskId={selectedTaskId}
          busy={busyTaskId === selectedTaskId}
          onClose={() => setSelectedTaskId(null)}
          onChanged={refreshAfterChange}
          onDeleted={() => {
            setSelectedTaskId(null)
            refreshAfterChange()
          }}
          onPrevStatus={() => runTaskAction(selectedTaskId, () => prevStatus(selectedTaskId))}
          onNextStatus={() => runTaskAction(selectedTaskId, () => nextStatus(selectedTaskId))}
          onPrevPriority={() => runTaskAction(selectedTaskId, () => prevPriority(selectedTaskId))}
          onNextPriority={() => runTaskAction(selectedTaskId, () => nextPriority(selectedTaskId))}
        />
      ) : null}
    </div>
  )
}
