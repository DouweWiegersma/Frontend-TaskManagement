import { useState, type FormEvent } from 'react'
import { createProject } from '../../api/projects.ts'
import { toApiDate } from '../../lib/dates.ts'
import { fieldClass, primaryButtonClass } from '../../lib/styles.ts'
import { Field } from '../ui/Field.tsx'
import { ErrorNote } from '../ui/States.tsx'

export function ProjectForm({ onClose, onCreated }: { onClose: () => void; onCreated: () => void }) {
  const [name, setName] = useState('')
  const [description, setDescription] = useState('')
  const [start, setStart] = useState('')
  const [end, setEnd] = useState('')
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [apiError, setApiError] = useState<string | null>(null)
  const [saving, setSaving] = useState(false)

  async function onSubmit(event: FormEvent) {
    event.preventDefault()
    const next: Record<string, string> = {}
    if (!name.trim()) next.name = 'Naam is verplicht.'
    if (!description.trim()) next.description = 'Omschrijving is verplicht.'
    setErrors(next)
    if (Object.keys(next).length > 0) return

    setSaving(true)
    setApiError(null)
    const payload = {
      name: name.trim(),
      description: description.trim(),
      start_Date: start ? toApiDate(start) : null,
      end_Date: end ? toApiDate(end) : null,
    }
    try {
      await createProject(payload)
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
      <Field label="Naam" error={errors.name}>
        <input className={fieldClass} value={name} onChange={(event) => setName(event.target.value)} autoFocus />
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
        <Field label="Start">
          <input className={fieldClass} type="date" value={start} onChange={(event) => setStart(event.target.value)} />
        </Field>
        <Field label="Einde">
          <input className={fieldClass} type="date" value={end} onChange={(event) => setEnd(event.target.value)} />
        </Field>
      </div>
      <button type="submit" className={`${primaryButtonClass} mt-1`} disabled={saving}>
        {saving ? 'Opslaan…' : 'Project aanmaken'}
      </button>
    </form>
  )
}
