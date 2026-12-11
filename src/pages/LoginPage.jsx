import { useState } from 'react'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import { useAuth } from '../services/AuthContext.jsx'
import Icon from '../components/Icon.jsx'
import '../portal.css'
const CFG = {
  citizen: { title: 'Citizen Portal', demo: ['citizen@demo.in', 'citizen123'] },
  admin: { title: 'Admin Portal', demo: ['admin@gov.demo', 'admin123'] },
  officer: { title: 'Officer Portal', demo: ['water1@officer.demo', 'officer123'] },
}
export default function LoginPage({ role }) {
  const { user, login } = useAuth(); const nav = useNavigate(); const c = CFG[role]
  const [email, setEmail] = useState(''); const [pw, setPw] = useState(''); const [err, setErr] = useState(''); const [busy, setBusy] = useState(false)
  if (user?.role === role) return <Navigate to={`/${role}`} replace />
  async function submit(e) {
    e.preventDefault(); setErr(''); setBusy(true)
    try { await login(role, email, pw); nav(`/${role}`) } catch (x) { setErr(x.message) } finally { setBusy(false) }
  }
  return (
    <div className="auth">
      <form className="auth-card" onSubmit={submit}>
        <Link to="/" className="auth-brand"><Icon name="building" size={26} stroke={1.4} /> Petition Management</Link>
        <h1>{c.title}</h1><p className="muted">Log in to continue.</p>
        <div className="field"><label htmlFor="em">Email</label><input id="em" type="email" value={email} onChange={e => setEmail(e.target.value)} required autoComplete="username" /></div>
        <div className="field"><label htmlFor="pw">Password</label><input id="pw" type="password" value={pw} onChange={e => setPw(e.target.value)} required autoComplete="current-password" /></div>
        {err && <p className="form-error" role="alert">{err}</p>}
        <button className="btn btn-gold" disabled={busy} style={{ width: '100%', justifyContent: 'center' }}>Log in</button>
        <button type="button" className="btn btn-line btn-sm" style={{ marginTop: '.7rem' }} onClick={() => { setEmail(c.demo[0]); setPw(c.demo[1]) }}>Fill demo credentials</button>
        {role === 'citizen' && <p className="muted" style={{ marginTop: '1rem' }}>New here? <Link to="/citizen/register">Create a citizen account</Link></p>}
        <p className="muted demo">Demo: {c.demo[0]} / {c.demo[1]}</p>
      </form>
    </div>
  )
}
