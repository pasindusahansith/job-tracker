function ApplicationCard({ application, onEdit, onDelete }) {
  return (
    <div className="app-card">
      <div className="app-card-top">
        <h3>{application.company}</h3>
        <button className="delete-btn" onClick={onDelete}>×</button>
      </div>
      <p className="app-role">{application.role}</p>
      <p className="app-date">Applied: {application.dateApplied}</p>
      {application.notes && <p className="app-notes">{application.notes}</p>}
      <button className="edit-btn" onClick={onEdit}>Edit</button>
    </div>
  )
}

export default ApplicationCard