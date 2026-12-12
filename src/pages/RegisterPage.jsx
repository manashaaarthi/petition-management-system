import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../services/AuthContext.jsx'
import Icon from '../components/Icon.jsx'
import '../portal.css'
export default function RegisterPage() {
  const { register } = useAuth(); const nav = useNavigate()
  const [f, setF] = useState({ name: '', email: '', phone: '', password: '' }); const [err, setErr] = useState('')
  const [busy, setBusy] = useState(false)
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value })
  async function submit(e) {
    e.preventDefault(); setErr('')
    if (!/^[0-9]{10}$/.test(f.phone)) return setErr('Enter a 10-digit mobile number.')
    if (f.password.length < 6) return setErr('Password must be at least 6 characters.')
    setBusy(true)
    try { await register(f); nav('/citizen') } catch (x) { setErr(x.message) } finally { setBusy(false) }
  }
  return (
    <div className="auth">
      <form className="auth-card" onSubmit={submit}>
        <Link to="/" className="auth-brand"><Icon name="building" size={26} stroke={1.4} /> Petition Management</Link>
        <h1>Citizen registration</h1><p className="muted">Create an account to submit and track petitions.</p>
        <div className="field"><label htmlFor="n">Full name</label><input id="n" value={f.name} onChange={set('name')} required /></div>
        <div className="field"><label htmlFor="e">Email</label><input id="e" type="email" value={f.email} onChange={set('email')} required /></div>
        <div className="field"><label htmlFor="p">Mobile number</label><input id="p" inputMode="numeric" value={f.phone} onChange={set('phone')} required /></div>
        <p className="muted">Your phone number is saved only in this browser, not in Firebase.</p>
        <div className="field"><label htmlFor="w">Password</label><input id="w" type="password" value={f.password} onChange={set('password')} required /></div>
        {err && <p className="form-error" role="alert">{err}</p>}
        <button className="btn btn-gold" disabled={busy} style={{ width: '100%', justifyContent: 'center' }}>{busy ? 'Creating account…' : 'Create account'}</button>
        <p className="muted" style={{ marginTop: '1rem' }}>Already registered? <Link to="/citizen/login">Log in</Link></p>
      </form>
    </div>
  )
}
