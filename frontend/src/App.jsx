import { useEffect, useState } from 'react'
import { Activity, LayoutDashboard, List, Plus, RefreshCw, AlertCircle, CheckCircle } from 'lucide-react'
import DashboardStats from './components/DashboardStats'
import IncidentFilters from './components/IncidentFilters'
import IncidentTable from './components/IncidentTable'
import IncidentForm from './components/IncidentForm'
import { incidentsApi, errorMessage } from './api/incidents'
import { PAGE_SIZE } from './constants'
import './App.css'

const EMPTY_FILTERS = { search: '', status: '', priority: '' }

export default function App() {
  const [filters, setFilters] = useState(EMPTY_FILTERS)
  const [page, setPage] = useState(1)
  const [records, setRecords] = useState([])
  const [total, setTotal] = useState(0)
  const [stats, setStats] = useState(null)
  const [loading, setLoading] = useState(true)
  const [statsLoading, setStatsLoading] = useState(true)
  const [listError, setListError] = useState('')
  const [statsError, setStatsError] = useState('')
  const [actionError, setActionError] = useState('')
  const [notice, setNotice] = useState('')
  const [revision, setRevision] = useState(0)
  const [editor, setEditor] = useState(null)
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    const controller = new AbortController()
    // Short debounce prevents a request for every keystroke.
    const timer = setTimeout(async () => {
      setLoading(true)
      setListError('')
      try {
        const result = await incidentsApi.list({ ...filters, page, limit: PAGE_SIZE }, controller.signal)
        if (controller.signal.aborted) return
        const lastPage = Math.max(1, Math.ceil(result.total / PAGE_SIZE))
        if (page > lastPage) { setPage(lastPage); return }
        setRecords(result.data)
        setTotal(result.total)
      } catch (error) {
        if (!controller.signal.aborted) setListError(errorMessage(error))
      } finally {
        if (!controller.signal.aborted) setLoading(false)
      }
    }, 250)
    return () => { clearTimeout(timer); controller.abort() }
  }, [filters, page, revision])

  useEffect(() => {
    const controller = new AbortController()
    async function loadStats() {
      setStatsLoading(true)
      setStatsError('')
      try {
        const result = await incidentsApi.stats(controller.signal)
        if (!controller.signal.aborted) setStats(result)
      } catch (error) {
        if (!controller.signal.aborted) setStatsError(errorMessage(error))
      } finally {
        if (!controller.signal.aborted) setStatsLoading(false)
      }
    }
    loadStats()
    return () => controller.abort()
  }, [revision])

  function refresh() { setRevision(old => old + 1) }
  function changeFilter(key, value) {
    setFilters(old => ({ ...old, [key]: value }))
    setPage(1)
  }
  async function saveIncident(values) {
    if (editor.incident) {
      await incidentsApi.update(editor.incident._id, values)
      setNotice('Incident updated successfully.')
    } else {
      await incidentsApi.create(values)
      setNotice('Incident created successfully.')
      setPage(1)
      setFilters(EMPTY_FILTERS)
    }
    setActionError('')
    refresh()
  }
  async function deleteIncident(incident) {
    if (deleting || !window.confirm('Delete "' + incident.title + '"? This cannot be undone.')) return
    setDeleting(true)
    setActionError('')
    setNotice('')
    try {
      await incidentsApi.remove(incident._id)
      setNotice('Incident deleted successfully.')
      refresh()
    } catch (error) {
      setActionError(errorMessage(error))
    } finally { setDeleting(false) }
  }

  const anyError = listError || statsError || actionError
  return (
    <div className="app-shell">
      <aside className="sidebar">
        <a href="#overview" className="brand"><span className="brand-symbol"><Activity size={24} /></span><span>OpsDesk<small>Incident management</small></span></a>
        <nav aria-label="Main navigation">
          <span className="nav-label">WORKSPACE</span>
          <a href="#overview" className="nav-link"><LayoutDashboard size={19} /> Overview</a>
          <a href="#incidents" className="nav-link"><List size={19} /> Incidents</a>
        </nav>
        <div className="sidebar-bottom"><span className="workspace-dot" /> Operations workspace</div>
      </aside>
      <main className="main" id="overview">
        <header className="page-header">
          <div><h1>Incident overview</h1><p>Monitor, assign and resolve operational incidents.</p></div>
          <button className="button primary" onClick={() => { setNotice(''); setEditor({ incident: null }) }}><Plus size={19} /> New incident</button>
        </header>
        <DashboardStats stats={stats} loading={statsLoading} />
        {anyError && <div role="alert" className="error alert-bar"><AlertCircle size={19} /><span>{actionError || (listError && 'Incidents: ' + listError) || ('Statistics: ' + statsError)}</span><button className="button secondary" onClick={() => { setActionError(''); refresh() }}>Retry</button></div>}
        {notice && <div className="notice alert-bar" role="status"><CheckCircle size={18} /><span>{notice}</span><button className="text-button" onClick={() => setNotice('')}>Dismiss</button></div>}
        <section className="incident-panel" id="incidents">
          <div className="panel-header"><div><h2>All incidents</h2><p>Search, filter and manage your incident queue.</p></div>
            <button className="button secondary" onClick={refresh} disabled={loading || statsLoading}><RefreshCw size={16} /> Refresh</button></div>
          <IncidentFilters filters={filters} onChange={changeFilter} onReset={() => { setFilters(EMPTY_FILTERS); setPage(1) }} />
          <IncidentTable incidents={records} total={total} page={page} onPage={setPage} loading={loading}
            filtered={Boolean(filters.search || filters.status || filters.priority)} onEdit={incident => { setNotice(''); setEditor({ incident }) }} onDelete={deleteIncident} />
        </section>
        <footer className="page-footer">OpsDesk · Incident management</footer>
      </main>
      {editor && <IncidentForm incident={editor.incident} onClose={() => setEditor(null)} onSave={saveIncident} />}
    </div>
  )
}
