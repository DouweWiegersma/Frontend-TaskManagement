import { useState, type FormEvent } from 'react'
import { createComment } from '../../api/comments.ts'
import { fieldClass, primaryButtonClass } from '../../lib/styles.ts'
import { Field } from '../ui/Field.tsx'
import { ErrorNote } from '../ui/States.tsx'

export function CommentForm({
  taskId,
  userId,
  onCreated,
}: {
  taskId: number
  userId: string
  onCreated: () => void
}) {
  const [content, setContent] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [saving, setSaving] = useState(false)

  async function onSubmit(event: FormEvent) {
    event.preventDefault()
    if (!userId.trim()) {
      setError('Geen gebruikersnaam in de sessie. Log opnieuw in.')
      return
    }
    if (!content.trim()) {
      setError('Schrijf eerst een reactie.')
      return
    }
    setSaving(true)
    setError(null)
    try {
      await createComment({ user_id: userId.trim(), content: content.trim(), task_id: taskId })
      setContent('')
      onCreated()
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Reactie plaatsen mislukte.')
    } finally {
      setSaving(false)
    }
  }

  return (
    <form className="grid gap-3" onSubmit={onSubmit} noValidate>
      {error ? <ErrorNote message={error} /> : null}
      <Field label="Reactie">
        <textarea className={`${fieldClass} min-h-24`} value={content} onChange={(event) => setContent(event.target.value)} />
      </Field>
      <button type="submit" className={primaryButtonClass} disabled={saving}>
        {saving ? 'Plaatsen…' : 'Reactie plaatsen'}
      </button>
    </form>
  )
}
