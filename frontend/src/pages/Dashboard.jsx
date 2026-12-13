import { Activity, CheckCircle2, ServerCog, TriangleAlert } from 'lucide-react'
import StatCard from '../components/StatCard'

function Dashboard() {
  return (
    <div>
      <div className="page-heading">
        <div>
          <p className="eyebrow">Overview</p>
          <h1>Operations dashboard</h1>
          <p className="muted">A live view of your cloud environment.</p>
        </div>
        <span className="status-pill"><span /> All systems operational</span>
      </div>
      <section className="stats-grid" aria-label="Operations summary">
        <StatCard label="Services" value="12" detail="10 healthy" icon={ServerCog} />
        <StatCard label="Incidents" value="2" detail="1 needs attention" icon={TriangleAlert} />
        <StatCard label="Deployments" value="18" detail="This month" icon={Activity} />
        <StatCard label="Availability" value="99.98%" detail="Last 30 days" icon={CheckCircle2} />
      </section>
      <section className="panel">
        <h2>Recent activity</h2>
        <p className="muted">Deployment and incident updates will appear here.</p>
      </section>
    </div>
  )
}

export default Dashboard
