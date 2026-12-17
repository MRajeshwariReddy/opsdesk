import { Search, X } from 'lucide-react'
import { PRIORITIES, STATUSES } from '../constants'

export default function IncidentFilters({ filters, onChange, onReset }) {
  return (
    <div className="filters">
      <label className="search-field">
        <Search size={18} aria-hidden="true" />
        <input aria-label="Search incidents" placeholder="Search by title or description…" value={filters.search}
          onChange={e => onChange('search', e.target.value)} />
      </label>
      <label className="filter-field">
        <span>Priority</span>
        <select value={filters.priority} onChange={e => onChange('priority', e.target.value)}>
          <option value="">All priorities</option>
          {PRIORITIES.map(value => <option key={value}>{value}</option>)}
        </select>
      </label>
      <label className="filter-field">
        <span>Status</span>
        <select value={filters.status} onChange={e => onChange('status', e.target.value)}>
          <option value="">All statuses</option>
          {STATUSES.map(value => <option key={value}>{value}</option>)}
        </select>
      </label>
      {(filters.search || filters.priority || filters.status) &&
        <button className="button secondary clear" onClick={onReset}><X size={15} /> Clear</button>}
    </div>
  )
}
