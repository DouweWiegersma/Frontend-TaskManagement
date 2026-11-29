import { useState, type FormEvent } from 'react'
import { createTask } from '../../api/tasks.ts'
import { toApiDate } from '../../lib/dates.ts'
import { priorities, priorityLabel } from '../../lib/labels.ts'
import { fieldClass, primaryButtonClass } from '../../lib/styles.ts'
import type { Priority } from '../../types/api.ts'
import { Field } from '../ui/Field.tsx'
import { ErrorNote } from '../ui/States.tsx'

type TaskFormProps = {
  projectId: number
  defaultAssignee: string
  onClose: () => void
  onCreated: () => void
}

export function TaskForm({ projectId, defaultAssignee, onClose, onCreated }: TaskFormProps) {
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [priority, setPriority] = useState<Priority>('MEDIUM')
  const [dueDate, setDueDate] = useState('')
  const [assigneeId, setAssigneeId] = useState(defaultAssignee)
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [apiError, setApiError] = useState<string | null>(null)
  const [saving, setSaving] = useState(false)

  async function onSubmit(event: FormEvent) {
    event.preventDefault()
    const next: Record<string, string> = {}
    if (!title.trim()) next.title = 'Titel is verplicht.'
    if (!description.trim()) next.description = 'Omschrijving is verplicht.'
    if (!dueDate) next.dueDate = 'Deadline is verplicht.'
    if (!assigneeId.trim()) next.assigneeId = 'Gebruikersnaam is verplicht.'
    setErrors(next)
    if (Object.keys(next).length > 0) return

    setSaving(true)
    setApiError(null)
    try {
      await createTask({
        title: title.trim(),
        description: description.trim(),
        priority,
        dueDate: toApiDate(dueDate),
        projectId,
        assigneeId: assigneeId.trim(),
      })
      onCreated()
      onClose()
    } catch (error) {
      setApiError(error instanceof Error ? error.message : 'Aanmaken mislukte.')
    } finally {
      setSaving(false)
    }
  }

  return (
    <form className="grid gap-3" onSubmit={onSubmit} noValidate>
      {apiError ? <ErrorNote message={apiError} /> : null}
      <Field label="Titel" error={errors.title}>
        <input className={fieldClass} value={title} onChange={(event) => setTitle(event.target.value)} autoFocus />
      </Field>
      <Field label="Omschrijving" error={errors.description}>
        <textarea
          className={`${fieldClass} min-h-0 resize-none`}
          rows={3}
          value={description}
          onChange={(event) => setDescription(event.target.value)}
        />
      </Field>
      <div className="grid grid-cols-2 gap-3">
        <Field label="Prioriteit">
          <select className={fieldClass} value={priority} onChange={(event) => setPriority(event.target.value as Priority)}>
            {priorities.map((item) => (
              <option key={item} value={item}>
                {priorityLabel[item]}
              </option>
            ))}
          </select>
        </Field>
        <Field label="Deadline" error={errors.dueDate}>
          <input className={fieldClass} type="date" value={dueDate} onChange={(event) => setDueDate(event.target.value)} />
        </Field>
      </div>
      <Field label="Toegewezen aan" error={errors.assigneeId}>
        <input className={fieldClass} value={assigneeId} onChange={(event) => setAssigneeId(event.target.value)} />
      </Field>
      <button type="submit" className={primaryButtonClass} disabled={saving}>
        {saving ? 'Opslaan…' : 'Taak aanmaken'}
      </button>
    </form>
  )
}
