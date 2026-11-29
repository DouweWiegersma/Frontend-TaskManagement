import { useEffect, useState } from 'react'
import { ProjectCard } from '../components/projects/ProjectCard.tsx'
import { ProjectForm } from '../components/projects/ProjectForm.tsx'
import { Modal } from '../components/ui/Modal.tsx'
import { EmptyNote, ErrorNote, LoadingBlock } from '../components/ui/States.tsx'
import { primaryButtonClass } from '../lib/styles.ts'
import { useProjects } from '../projects/projects-context.ts'

export function ProjectsPage() {
  const { projects, loading, error, reload } = useProjects()
  const [open, setOpen] = useState(false)

  useEffect(() => {
    document.title = 'Projecten · Werkbord'
  }, [])

  const projectCount = projects?.length ?? 0
  const taskCount = (projects ?? []).reduce((sum, project) => sum + (project.tasks?.length ?? 0), 0)

  return (
    <div>
      <header className="mb-8 flex flex-wrap items-end justify-between gap-4 border-b border-line pb-6">
        <div>
          <p className="text-xs uppercase tracking-[0.16em] text-copper">Overzicht</p>
          <h1 className="font-serif text-5xl leading-none">Alle projecten</h1>
          <p className="mt-3 max-w-xl text-muted">
            Kies een project om het takenbord te openen, of maak een nieuw project aan.
          </p>
          {projects ? (
            <p className="mt-4 text-sm text-muted">
              <span className="font-medium text-ink">{projectCount}</span>
              {projectCount === 1 ? ' project' : ' projecten'}
              <span className="mx-2 text-line">·</span>
              <span className="font-medium text-ink">{taskCount}</span>
              {taskCount === 1 ? ' taak' : ' taken'} in totaal
            </p>
          ) : null}
        </div>
        <button type="button" className={primaryButtonClass} onClick={() => setOpen(true)}>
          Nieuw project
        </button>
      </header>

      {loading && !projects ? <LoadingBlock label="Projecten laden" /> : null}
      {error && !projects ? <ErrorNote message={error} onRetry={reload} /> : null}
      {projects && projects.length === 0 ? (
        <EmptyNote title="Nog geen projecten">
          Begin met een naam en een korte omschrijving. Taken komen daarna op het bord.
        </EmptyNote>
      ) : null}
      {projects && projects.length > 0 ? (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {projects.map((project) => (
            <ProjectCard key={project.projectId} project={project} />
          ))}
        </div>
      ) : null}
      {error && projects ? (
        <div className="mt-4">
          <ErrorNote message={error} onRetry={reload} />
        </div>
      ) : null}

      {open ? (
        <Modal title="Nieuw project" onClose={() => setOpen(false)}>
          <ProjectForm onClose={() => setOpen(false)} onCreated={reload} />
        </Modal>
      ) : null}
    </div>
  )
}
