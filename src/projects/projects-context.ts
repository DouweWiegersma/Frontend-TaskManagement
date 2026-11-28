import { createContext, useContext } from 'react'
import type { Project } from '../types/api.ts'

export type ProjectsState = {
  projects: Project[] | null
  loading: boolean
  error: string | null
  reload: () => void
}

export const ProjectsContext = createContext<ProjectsState | null>(null)

export function useProjects(): ProjectsState {
  const value = useContext(ProjectsContext)
  if (!value) throw new Error('useProjects buiten ProjectsProvider')
  return value
}
