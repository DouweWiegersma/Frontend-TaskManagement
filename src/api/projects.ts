import type { Project, ProjectRequest } from '../types/api.ts'
import { api } from './client.ts'

export function getProjects(): Promise<Project[]> {
  return api<Project[]>('/v1/project')
}

export function getProject(id: number): Promise<Project> {
  return api<Project>(`/v1/project/${id}`)
}

export function createProject(body: ProjectRequest): Promise<Project> {
  return api<Project>('/v1/project', {
    method: 'POST',
    body: JSON.stringify(body),
  })
}

export function deleteProject(id: number): Promise<void> {
  return api<void>(`/v1/project/${id}`, { method: 'DELETE' })
}
