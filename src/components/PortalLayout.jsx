import { Link } from 'react-router-dom'
import Icon from './Icon.jsx'
import '../portal.css'
export default function PortalLayout({ title, user, tabs, tab, setTab, onLogout, extra, children }) {
  return (
    <div className="portal">
      <header className="p-head">
        <div className="container p-head-in">
          <Link to="/" className="brand"><Icon name="building" size={24} stroke={1.4} /><span>{title}</span></Link>
          <div className="p-user">{extra}<span><Icon name="user" size={16} /> {user.name}</span><button className="btn btn-ghost btn-sm" onClick={onLogout}>Log out</button></div>
        </div>
        <nav className="container p-tabs" aria-label="Portal sections">
          {tabs.map(t => (
            <button key={t.id} className={tab === t.id ? 'on' : ''} onClick={() => setTab(t.id)}>{t.label}{t.badge ? <i>{t.badge}</i> : null}</button>
          ))}
        </nav>
      </header>
      <main className="container p-main">{children}</main>
    </div>
  )
}
