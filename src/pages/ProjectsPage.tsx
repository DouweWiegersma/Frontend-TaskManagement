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

  return (
    <div>
      <header className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-[0.16em] text-muted">Overzicht</p>
          <h1 className="font-serif text-5xl leading-none">Projecten</h1>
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
