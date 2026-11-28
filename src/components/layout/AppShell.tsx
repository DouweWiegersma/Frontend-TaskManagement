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
          <p className="mb-2 text-xs uppercase tracking-[0.16em] text-muted">Projecten</p>
          <div className="grid gap-1">
            <NavLink
              to="/"
              end
              className={({ isActive }) =>
                `rounded-xl px-3 py-2 text-sm ${isActive ? 'bg-copper text-white' : 'hover:bg-rail/70'}`
              }
            >
              Alle projecten
            </NavLink>
            {(projects ?? []).map((project) => (
              <NavLink
                key={project.projectId}
                to={`/projects/${project.projectId}`}
                className={({ isActive }) =>
                  `truncate rounded-xl px-3 py-2 text-sm ${isActive ? 'bg-copper text-white' : 'hover:bg-rail/70'}`
                }
              >
                {project.name}
              </NavLink>
            ))}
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
