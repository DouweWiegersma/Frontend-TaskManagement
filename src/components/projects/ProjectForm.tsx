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
    // #region agent log
    fetch('http://127.0.0.1:7521/ingest/e15d7e41-4d5a-409d-8114-fde84331ac9b',{method:'POST',headers:{'Content-Type':'application/json','X-Debug-Session-Id':'dc6f79'},body:JSON.stringify({sessionId:'dc6f79',runId:'post-fix',hypothesisId:'C',location:'ProjectForm.tsx:onSubmit',message:'create project submit',data:{payload,apiBase:import.meta.env.VITE_API_URL||null},timestamp:Date.now()})}).catch(()=>{});
    // #endregion
    try {
      await createProject(payload)
      // #region agent log
      fetch('http://127.0.0.1:7521/ingest/e15d7e41-4d5a-409d-8114-fde84331ac9b',{method:'POST',headers:{'Content-Type':'application/json','X-Debug-Session-Id':'dc6f79'},body:JSON.stringify({sessionId:'dc6f79',runId:'post-fix',hypothesisId:'C',location:'ProjectForm.tsx:success',message:'create project succeeded',data:{},timestamp:Date.now()})}).catch(()=>{});
      // #endregion
      onCreated()
      onClose()
    } catch (error) {
      // #region agent log
      fetch('http://127.0.0.1:7521/ingest/e15d7e41-4d5a-409d-8114-fde84331ac9b',{method:'POST',headers:{'Content-Type':'application/json','X-Debug-Session-Id':'dc6f79'},body:JSON.stringify({sessionId:'dc6f79',runId:'post-fix',hypothesisId:'A',location:'ProjectForm.tsx:catch',message:'create project failed',data:{errorName:error instanceof Error?error.name:'unknown',errorMessage:error instanceof Error?error.message:String(error),isApiError:error instanceof Error&&error.name==='ApiError'},timestamp:Date.now()})}).catch(()=>{});
      // #endregion
      setApiError(error instanceof Error ? error.message : 'Aanmaken mislukte.')
    } finally {
      setSaving(false)
    }
  }

  return (
    <form className="grid gap-4" onSubmit={onSubmit} noValidate>
      {apiError ? <ErrorNote message={apiError} /> : null}
      <Field label="Naam" error={errors.name}>
        <input className={fieldClass} value={name} onChange={(event) => setName(event.target.value)} />
      </Field>
      <Field label="Omschrijving" error={errors.description}>
        <textarea className={`${fieldClass} min-h-28`} value={description} onChange={(event) => setDescription(event.target.value)} />
      </Field>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Start">
          <input className={fieldClass} type="date" value={start} onChange={(event) => setStart(event.target.value)} />
        </Field>
        <Field label="Einde">
          <input className={fieldClass} type="date" value={end} onChange={(event) => setEnd(event.target.value)} />
        </Field>
      </div>
      <button type="submit" className={primaryButtonClass} disabled={saving}>
        {saving ? 'Opslaan…' : 'Project aanmaken'}
      </button>
    </form>
  )
}
