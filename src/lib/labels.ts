import type { Priority, TaskStatus } from '../types/api.ts'

export const statusLabel: Record<TaskStatus, string> = {
  PLANNED: 'Gepland',
  ACTIVE: 'Actief',
  COMPLETED: 'Afgerond',
  ARCHIVED: 'Archief',
  CANCELED: 'Geannuleerd',
}

export const priorityLabel: Record<Priority, string> = {
  LOW: 'Laag',
  MEDIUM: 'Midden',
  HIGH: 'Hoog',
  URGENT: 'Urgent',
  DONE: 'Klaar',
}

export const boardStatuses: TaskStatus[] = ['PLANNED', 'ACTIVE', 'COMPLETED', 'ARCHIVED']

export const priorities: Priority[] = ['LOW', 'MEDIUM', 'HIGH', 'URGENT']

export function canStepStatus(status: TaskStatus, direction: 'prev' | 'next'): boolean {
  if (direction === 'prev') return status !== 'PLANNED'
  return status === 'PLANNED' || status === 'ACTIVE' || status === 'COMPLETED'
}

export function canStepPriority(priority: Priority, direction: 'prev' | 'next'): boolean {
  if (direction === 'prev') return priority !== 'LOW'
  return priority === 'LOW' || priority === 'MEDIUM' || priority === 'HIGH'
}
