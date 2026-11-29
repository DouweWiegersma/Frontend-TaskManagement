import type { Task, TaskRequest } from '../types/api.ts'
import { api } from './client.ts'

export function getTask(id: number): Promise<Task> {
  return api<Task>(`/v1/task/${id}`)
}

export function createTask(body: TaskRequest): Promise<Task> {
  return api<Task>('/v1/task', {
    method: 'POST',
    body: JSON.stringify(body),
  })
}

export function nextStatus(id: number): Promise<Task> {
  return api<Task>(`/v1/task/${id}/next-status`, { method: 'PATCH' })
}

export function prevStatus(id: number): Promise<Task> {
  return api<Task>(`/v1/task/${id}/prev-status`, { method: 'PATCH' })
}

export function nextPriority(id: number): Promise<Task> {
  return api<Task>(`/v1/task/${id}/next-priority`, { method: 'PATCH' })
}

export function prevPriority(id: number): Promise<Task> {
  return api<Task>(`/v1/task/${id}/prev-priority`, { method: 'PATCH' })
}

export function deleteTask(id: number): Promise<void> {
  return api<void>(`/v1/task/${id}`, { method: 'DELETE' })
}
