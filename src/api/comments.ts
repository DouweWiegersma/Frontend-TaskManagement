import type { Comment, CommentRequest } from '../types/api.ts'
import { api } from './client.ts'

export function createComment(body: CommentRequest): Promise<Comment> {
  return api<Comment>('/v1/comment', {
    method: 'POST',
    body: JSON.stringify(body),
  })
}
