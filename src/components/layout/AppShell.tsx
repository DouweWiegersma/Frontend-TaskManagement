import { NavLink, Outlet } from 'react-router-dom'
import { useAuth } from '../../auth/auth-context.ts'
import { useProjects } from '../../projects/projects-context.ts'
import { quietButtonClass } from '../../lib/styles.ts'

export function AppShell() {
  const { profile, username, logout, profileError } = useAuth()
  const { projects } = useProjects()

  return (
    <div className="min-h-screen md:grid md:grid-cols-[17rem_1fr]">
      <aside className="border-b border-line bg-panel/85 px-5 py-6 backdrop-blur-md md:sticky md:top-0 md:h-screen md:overflow-y-auto md:border-r md:border-b-0">
        <NavLink to="/" className="block">
          <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-copper">Taskmanagement</p>
          <p className="font-serif text-4xl leading-none">Werkbord</p>
          <div className="mt-3 flex gap-1.5" aria-hidden="true">
            <span className="h-1.5 w-6 rounded-full bg-copper" />
            <span className="h-1.5 w-6 rounded-full bg-accent-3" />
            <span className="h-1.5 w-6 rounded-full bg-accent-2" />
          </div>
        </NavLink>

        <nav className="mt-8" aria-label="Projecten">
          <p className="mb-2 text-xs uppercase tracking-[0.16em] text-muted">Navigatie</p>
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              `flex items-center gap-2.5 rounded-xl border px-3 py-2.5 text-sm transition ${
                isActive
                  ? 'border-copper bg-copper text-white shadow-sm shadow-copper/25'
                  : 'border-line bg-panel/60 hover:border-copper/50 hover:bg-rail/70'
              }`
            }
          >
            <span className="grid h-5 w-5 shrink-0 grid-cols-2 gap-0.5" aria-hidden="true">
              <span className="rounded-[2px] bg-current opacity-80" />
              <span className="rounded-[2px] bg-current opacity-50" />
              <span className="rounded-[2px] bg-current opacity-50" />
              <span className="rounded-[2px] bg-current opacity-80" />
            </span>
            <span>
              <span className="block font-medium leading-tight">Alle projecten</span>
              <span className="block text-[11px] leading-tight opacity-80">Overzicht</span>
            </span>
          </NavLink>

          <div className="mt-5">
            <p className="mb-2 flex items-baseline justify-between gap-2 text-xs uppercase tracking-[0.16em] text-muted">
              <span>Borden</span>
              <span className="normal-case tracking-normal text-muted/80">
                {(projects ?? []).length}
              </span>
            </p>
            <div className="grid gap-0.5 border-l border-line pl-2">
              {(projects ?? []).length === 0 ? (
                <p className="px-2 py-2 text-sm text-muted">Nog geen projecten</p>
              ) : null}
              {(projects ?? []).map((project) => {
                const taskCount = project.tasks?.length ?? 0
                return (
                  <NavLink
                    key={project.projectId}
                    to={`/projects/${project.projectId}`}
                    className={({ isActive }) =>
                      `group relative truncate rounded-lg px-2.5 py-2 text-sm transition ${
                        isActive
                          ? 'bg-ink text-paper'
                          : 'text-ink hover:bg-rail/70'
                      }`
                    }
                  >
                    {({ isActive }) => (
                      <>
                        <span
                          className={`absolute top-1/2 left-0 h-4 w-0.5 -translate-y-1/2 rounded-full ${
                            isActive ? 'bg-accent-2' : 'bg-transparent group-hover:bg-copper/40'
                          }`}
                          aria-hidden="true"
                        />
                        <span className="block truncate font-medium leading-tight">{project.name}</span>
                        <span
                          className={`block text-[11px] leading-tight ${
                            isActive ? 'text-paper/70' : 'text-muted'
                          }`}
                        >
                          {taskCount === 1 ? '1 taak' : `${taskCount} taken`} · bord
                        </span>
                      </>
                    )}
                  </NavLink>
                )
              })}
            </div>
          </div>
        </nav>

        <div className="mt-8 border-t border-line pt-4">
          {profileError ? <p className="mb-3 text-sm text-copper-dark">{profileError}</p> : null}
          <p className="font-medium">{username || 'Ingelogd'}</p>
          {profile?.eMail ? <p className="truncate text-sm text-muted">{profile.eMail}</p> : null}
          <button type="button" className={`${quietButtonClass} mt-3`} onClick={logout}>
            Uitloggen
          </button>
        </div>
      </aside>
      <main className="px-5 py-8 md:px-10">
        <Outlet />
      </main>
    </div>
  )
}
