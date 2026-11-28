export type TaskStatus = 'PLANNED' | 'ACTIVE' | 'COMPLETED' | 'ARCHIVED' | 'CANCELED'

export type Priority = 'LOW' | 'MEDIUM' | 'HIGH' | 'URGENT' | 'DONE'

export type Comment = {
  commentId: number
  username: string | null
  content: string
  createdAt: string | null
}

export type Task = {
  taskId: number
  title: string
  description: string
  status: TaskStatus
  priority: Priority
  assigneeId: string | null
  dueDate: string | null
  createdById: string | null
  completedAt: string | null
  comments: Comment[] | null
}

export type Project = {
  projectId: number
  name: string
  description: string
  startDate: string | null
  endDate: string | null
  tasks: Task[] | null
}

export type User = {
  userName: string | null
  eMail: string | null
}

export type ProjectRequest = {
  name: string
  description: string
  start_Date: string | null
  end_Date: string | null
}

export type TaskRequest = {
  title: string
  description: string
  priority: Priority
  dueDate: string
  projectId: number
  assigneeId: string
}

export type CommentRequest = {
  user_id: string
  content: string
  task_id: number
}
