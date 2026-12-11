import { read, write } from './mockStore.js'
import { OFFICERS } from '../workflow/departments.js'
const SESSION = 'pms.session.v1'
const strip = ({ password, ...rest }) => rest // eslint-disable-line no-unused-vars

export function currentUser() { try { return JSON.parse(localStorage.getItem(SESSION)) } catch { return null } }
function start(role, u) { const s = { ...strip(u), role }; localStorage.setItem(SESSION, JSON.stringify(s)); return s }
export async function login(role, email, password) {
  const db = read(); const e = email.trim().toLowerCase()
  const pool = role === 'admin' ? db.admins : role === 'officer' ? OFFICERS : db.citizens
  const u = pool.find(x => x.email.toLowerCase() === e && x.password === password)
  if (!u) throw new Error('Email or password is incorrect.')
  return start(role, u)
}
export async function registerCitizen({ name, email, phone, password }) {
  const db = read(); const e = email.trim().toLowerCase()
  if (db.citizens.some(c => c.email.toLowerCase() === e)) throw new Error('An account with this email already exists. Please log in.')
  const u = { id: 'cit-' + Date.now().toString(36), name: name.trim(), email: e, phone: phone.trim(), password }
  db.citizens.push(u); write(db); return start('citizen', u)
}
export function logout() { localStorage.removeItem(SESSION) }
