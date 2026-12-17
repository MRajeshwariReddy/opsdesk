import { Pencil, Trash2, ChevronLeft, ChevronRight, Inbox } from 'lucide-react'
import { badgeClass, PAGE_SIZE } from '../constants'

export default function IncidentTable({ incidents, total, page, onPage, onEdit, onDelete, loading, filtered }) {
  const pages = Math.max(1, Math.ceil(total / PAGE_SIZE))
  return (
    <>
      <div className="table-scroll" aria-busy={loading}>
        <table>
          <thead><tr><th>Incident</th><th>Priority</th><th>Status</th><th>Assignee</th><th>Created</th><th className="actions-heading">Actions</th></tr></thead>
          <tbody>
            {incidents.map(incident => (
              <tr key={incident._id}>
                <td className="incident-cell"><strong>{incident.title}</strong><span title={incident.description}>{incident.description}</span></td>
                <td><span className={'badge priority ' + badgeClass(incident.priority)}>{incident.priority}</span></td>
                <td><span className={'badge status ' + badgeClass(incident.status)}>{incident.status}</span></td>
                <td>{incident.assignee || 'Unassigned'}</td>
                <td className="date-cell">{incident.createdAt ? new Date(incident.createdAt).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }) : '—'}</td>
                <td><div className="actions">
                  <button className="icon-button" title="Edit incident" aria-label={'Edit ' + incident.title} onClick={() => onEdit(incident)}><Pencil size={17} /></button>
                  <button className="icon-button danger-icon" title="Delete incident" aria-label={'Delete ' + incident.title} onClick={() => onDelete(incident)}><Trash2 size={17} /></button>
                </div></td>
              </tr>
            ))}
          </tbody>
        </table>
        {incidents.length === 0 && <div className="empty">
          <Inbox size={34} strokeWidth={1.5} />
          <strong>{loading ? 'Loading incidents…' : filtered ? 'No matching incidents' : 'No incidents yet'}</strong>
          <span>{loading ? 'Retrieving records from the database.' : filtered ? 'Try clearing your search or filters.' : 'Create an incident to start tracking issues.'}</span>
        </div>}
      </div>
      <div className="table-footer">
        <span>{total ? `${(page - 1) * PAGE_SIZE + 1}–${Math.min(page * PAGE_SIZE, total)} of ${total} incidents` : '0 incidents'}</span>
        <div className="pagination">
          <button className="icon-button" aria-label="Previous page" onClick={() => onPage(page - 1)} disabled={page <= 1 || loading}><ChevronLeft size={18} /></button>
          <span>Page {page} of {pages}</span>
          <button className="icon-button" aria-label="Next page" onClick={() => onPage(page + 1)} disabled={page >= pages || loading}><ChevronRight size={18} /></button>
        </div>
      </div>
    </>
  )
}
