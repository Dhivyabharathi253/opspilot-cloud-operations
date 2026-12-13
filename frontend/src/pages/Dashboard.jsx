import { useEffect, useState } from 'react'
import { Activity, CheckCircle2, ServerCog, TriangleAlert } from 'lucide-react'
import StatCard from '../components/StatCard'
import api from '../services/api'

function Dashboard() {
  const [data, setData] = useState(null)
  const [error, setError] = useState('')

  useEffect(() => {
    api.get('/dashboard')
      .then(res => setData(res.data))
      .catch(err => setError(err.response?.data?.message || 'Unable to load dashboard'))
  }, [])

  const summary = data?.summary

  return <div>
    <div className="page-heading">
      <div><p className="eyebrow">Overview</p><h1>Operations dashboard</h1>
      <p className="muted">Application records stored in MongoDB.</p></div>
    </div>
    {error && <p className="form-error">{error}</p>}
    <section className="stats-grid">
      <StatCard label="Services" value={summary?.totalServices ?? '—'} detail={`${summary?.runningServices ?? 0} running`} icon={ServerCog}/>
      <StatCard label="Open incidents" value={summary?.openIncidents ?? '—'} detail="Unresolved records" icon={TriangleAlert}/>
      <StatCard label="Deployments" value={summary?.totalDeployments ?? '—'} detail="Recorded deployments" icon={Activity}/>
      <StatCard label="Running services" value={summary?.runningServices ?? '—'} detail="Application status" icon={CheckCircle2}/>
    </section>
    <section className="panel">
      <h2>Recent incidents</h2>
      {data?.recentIncidents?.length ? data.recentIncidents.map(item =>
        <p key={item._id}>{item.title} — {item.severity} ({item.status})</p>
      ) : <p className="muted">No incidents recorded.</p>}
      <p className="muted">{data?.metricsType}</p>
    </section>
  </div>
}
export default Dashboard
