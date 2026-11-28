import { useCallback } from 'react'
import { Outlet } from 'react-router-dom'
import { getProjects } from '../api/projects.ts'
import { useAsync } from '../hooks/useAsync.ts'
import { ProjectsContext } from './projects-context.ts'

export function ProjectsProvider() {
  const load = useCallback(() => getProjects(), [])
  const { data, loading, error, reload } = useAsync(load)

  return (
    <ProjectsContext.Provider value={{ projects: data, loading, error, reload }}>
      <Outlet />
    </ProjectsContext.Provider>
  )
}
