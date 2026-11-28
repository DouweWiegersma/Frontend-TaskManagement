import type { User } from '../types/api.ts'
import { api } from './client.ts'

export function createUser(): Promise<User> {
  return api<User>('/v1/user', { method: 'POST' })
}

export function getMe(): Promise<User> {
  return api<User>('/v1/user/me')
}
