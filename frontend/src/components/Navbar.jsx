import { LogOut } from 'lucide-react'
import { useAuth } from '../context/AuthContext'

function Navbar() {
  const { user, logout } = useAuth()

  return (
    <header className="navbar">
      <div>
        <p className="eyebrow">OpsPilot Cloud</p>
        <p className="navbar-user">{user?.name || 'Operations workspace'}</p>
      </div>
      <button className="button button-ghost" type="button" onClick={logout}>
        <LogOut size={16} />
        Sign out
      </button>
    </header>
  )
}

export default Navbar
