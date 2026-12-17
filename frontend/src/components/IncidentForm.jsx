import { useEffect, useRef, useState } from 'react'
import { X } from 'lucide-react'
import { PRIORITIES, STATUSES, validateIncident } from '../constants'
import { errorMessage } from '../api/incidents'

export default function IncidentForm({ incident, onClose, onSave }) {
  const [values, setValues] = useState({
    title: incident?.title ?? '', description: incident?.description ?? '',
    priority: incident?.priority ?? 'Medium', status: incident?.status ?? 'Open',
    assignee: incident?.assignee ?? '',
  })
  const [errors, setErrors] = useState({})
  const [failure, setFailure] = useState('')
  const [saving, setSaving] = useState(false)
  const dialog = useRef(null)
  useEffect(() => {
    const element = dialog.current
    element.showModal()
    return () => element.close()
  }, [])
  const change = e => {
    const { name, value } = e.target
    setValues(old => ({ ...old, [name]: value }))
    setErrors(old => ({ ...old, [name]: '' }))
  }
  async function submit(e) {
    e.preventDefault()
    const validation = validateIncident(values)
    setErrors(validation)
    if (Object.keys(validation).length) return
    setSaving(true)
    setFailure('')
    try {
      await onSave({ ...values, title: values.title.trim(), description: values.description.trim(), assignee: values.assignee.trim() })
      onClose()
    } catch (error) {
      setFailure(errorMessage(error))
      setSaving(false)
    }
  }
  return (
    <dialog ref={dialog} className="dialog" onCancel={e => { e.preventDefault(); if (!saving) onClose() }}>
      <form onSubmit={submit} noValidate>
        <header className="dialog-header"><div><h2>{incident ? 'Edit incident' : 'Create incident'}</h2><p>{incident ? 'Update details and track progress.' : 'Record a new issue for your team.'}</p></div>
          <button type="button" className="icon-button" aria-label="Close" disabled={saving} onClick={onClose}><X size={21} /></button>
        </header>
        <div className="form-body">
          {failure && <div className="error" role="alert">{failure}</div>}
          <label className="field">Title <span className="required">*</span>
            <input name="title" value={values.title} onChange={change} maxLength={100} placeholder="e.g. API gateway timeout" required aria-invalid={!!errors.title} />
            {errors.title && <span className="field-error">{errors.title}</span>}
          </label>
          <label className="field">Description <span className="required">*</span>
            <textarea name="description" rows={4} maxLength={1000} value={values.description} onChange={change} placeholder="Describe the issue and its impact…" required aria-invalid={!!errors.description} />
            {errors.description && <span className="field-error">{errors.description}</span>}
            <span className="counter">{values.description.length}/1000</span>
          </label>
          <div className="form-grid">
            <label className="field">Priority<select name="priority" value={values.priority} onChange={change}>{PRIORITIES.map(value => <option key={value}>{value}</option>)}</select>{errors.priority && <span className="field-error">{errors.priority}</span>}</label>
            <label className="field">Status<select name="status" value={values.status} onChange={change}>{STATUSES.map(value => <option key={value}>{value}</option>)}</select>{errors.status && <span className="field-error">{errors.status}</span>}</label>
          </div>
          <label className="field">Assignee <span className="optional">Optional</span><input name="assignee" value={values.assignee} onChange={change} placeholder="Team member's name" /></label>
        </div>
        <footer className="dialog-footer"><button type="button" className="button secondary" disabled={saving} onClick={onClose}>Cancel</button><button className="button primary" type="submit" disabled={saving}>{saving ? 'Saving…' : incident ? 'Save changes' : 'Create incident'}</button></footer>
      </form>
    </dialog>
  )
}
