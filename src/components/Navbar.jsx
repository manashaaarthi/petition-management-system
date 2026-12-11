import { useState } from 'react'
import { Link } from 'react-router-dom'
import Icon from './Icon.jsx'
export default function Navbar() {
  const [open, setOpen] = useState(false)
  const close = () => setOpen(false)
  return (
    <header className="nav">
      <div className="container nav-in">
        <Link to="/" className="brand" onClick={close}><Icon name="building" size={26} stroke={1.4} /><span>Petition<b>Management</b></span></Link>
        <button className="nav-toggle" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}><Icon name={open ? 'close' : 'menu'} /></button>
        <nav className={open ? 'open' : ''}>
          <a href="/#process" onClick={close}>How it works</a>
          <a href="/#services" onClick={close}>Departments</a>
          <a href="/#track" onClick={close}>Track</a>
          <Link to="/officer/login" onClick={close}>Officer</Link>
          <Link to="/admin/login" onClick={close}>Admin</Link>
          <Link to="/citizen" className="btn btn-gold btn-sm" onClick={close}>Citizen Portal</Link>
        </nav>
      </div>
    </header>
  )
}
