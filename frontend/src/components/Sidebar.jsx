import {
  Activity,
  BarChart3,
  LayoutDashboard,
  Rocket,
  ServerCog,
} from 'lucide-react'
import { NavLink } from 'react-router-dom'

const navigation = [
  { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/services', label: 'Services', icon: ServerCog },
  { to: '/incidents', label: 'Incidents', icon: Activity },
  { to: '/deployments', label: 'Deployments', icon: Rocket },
  { to: '/analytics', label: 'Analytics', icon: BarChart3 },
]

function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="brand">OP</div>
      <nav aria-label="Primary navigation">
        {navigation.map(({ to, label, icon: Icon }) => (
          <NavLink
            className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}
            key={to}
            to={to}
          >
            <Icon size={18} />
            <span>{label}</span>
          </NavLink>
        ))}
      </nav>
    </aside>
  )
}

export default Sidebar
