import { createElement } from 'react'
import { Activity, AlertCircle, Clock, CheckCircle } from 'lucide-react'

export default function DashboardStats({ stats, loading }) {
  const cards = [
    { label: 'Total incidents', value: stats?.total, icon: Activity, tone: 'blue' },
    { label: 'Open', value: stats?.byStatus?.Open?.total ?? 0, icon: AlertCircle, tone: 'red' },
    { label: 'In progress', value: stats?.byStatus?.['In Progress']?.total ?? 0, icon: Clock, tone: 'amber' },
    { label: 'Resolved', value: stats?.byStatus?.Resolved?.total ?? 0, icon: CheckCircle, tone: 'green' },
  ]
  return (
    <section className="stats" aria-label="Incident statistics">
      {cards.map(({ label, value, icon: Icon, tone }) => (
        <article className="stat-card" key={label}>
          <div className="stat-top"><span>{label}</span><span className={'stat-icon ' + tone}>{createElement(Icon, { size: 19 })}</span></div>
          <strong>{loading && !stats ? '…' : stats ? value ?? 0 : '—'}</strong>
        </article>
      ))}
    </section>
  )
}
