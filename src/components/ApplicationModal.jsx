import { useState } from 'react'

function ApplicationModal({ initialData, onSave, onClose }) {
  const [form, setForm] = useState({
    company: initialData?.company || '',
    role: initialData?.role || '',
    dateApplied: initialData?.dateApplied || new Date().toISOString().split('T')[0],
    link: initialData?.link || '',
    notes: initialData?.notes || '',
  })

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!form.company.trim() || !form.role.trim()) return
    onSave(form)
  }

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <h2>{initialData ? 'Edit Application' : 'Add Application'}</h2>
        <form onSubmit={handleSubmit}>
          <label>Company</label>
          <input name="company" value={form.company} onChange={handleChange} required />

          <label>Role</label>
          <input name="role" value={form.role} onChange={handleChange} required />

          <label>Date Applied</label>
          <input type="date" name="dateApplied" value={form.dateApplied} onChange={handleChange} />

          <label>Job Link (optional)</label>
          <input name="link" value={form.link} onChange={handleChange} placeholder="https://..." />

          <label>Notes</label>
          <textarea name="notes" value={form.notes} onChange={handleChange} rows="3"></textarea>

          <div className="modal-actions">
            <button type="button" className="cancel-btn" onClick={onClose}>Cancel</button>
            <button type="submit" className="save-btn">Save</button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default ApplicationModal