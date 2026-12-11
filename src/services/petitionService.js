// Single data interface for all three portals. All functions are async so the
// internals can be swapped for Firebase / Flask without touching components.
import { read, write } from './mockStore.js'
import { OFFICERS, deptName } from '../workflow/departments.js'

const now = () => new Date().toISOString()
const clone = (x) => JSON.parse(JSON.stringify(x))
const entry = (status, user, note) => ({ at: now(), status, by: user.name, role: user.role, note: note || '' })

function mutate(id, fn) {
  const db = read(); const p = db.petitions.find(x => x.id === id)
  if (!p) throw new Error('Petition not found.')
  fn(p, db); p.updatedAt = now(); write(db); return clone(p)
}
function setStatus(p, status, user, note) { p.status = status; p.history.push(entry(status, user, note)) }

export async function listPetitions() { return clone(read().petitions).sort((a, b) => b.createdAt.localeCompare(a.createdAt)) }
export async function getPetition(id) {
  const p = read().petitions.find(x => x.id.toLowerCase() === String(id).trim().toLowerCase())
  return p ? clone(p) : null
}
export async function createPetition(data, user) {
  const db = read(); const id = `PET-${new Date().getFullYear()}-${String(++db.seq).padStart(4, '0')}`
  // seed uses 0001, so first new petition becomes 0002
  const p = {
    id, citizenId: user.id, citizenName: user.name, department: data.department, subject: data.subject.trim(),
    description: data.description.trim(), location: data.location, attachments: data.attachments || [],
    status: 'Submitted', priority: 'Normal', officerId: null, officerName: null, verificationRemarks: '',
    inspection: { remarks: '', evidence: [], actionReport: '' }, createdAt: now(), updatedAt: now(),
    history: [entry('Submitted', user, 'Petition submitted.')],
  }
  db.petitions.push(p); write(db); return clone(p)
}
export async function startVerification(id, admin) {
  return mutate(id, p => setStatus(p, 'Under Verification', admin, 'Verification started.'))
}
export async function verifyPetition(id, decision, remarks, admin) {
  if (!remarks?.trim()) throw new Error('Please add verification remarks.')
  return mutate(id, p => { p.verificationRemarks = remarks.trim(); setStatus(p, decision, admin, remarks.trim()) })
}
export async function allocatePetition(id, { department, officerId, priority }, admin) {
  const o = OFFICERS.find(x => x.id === officerId)
  if (!department || !o) throw new Error('Select a department and an officer.')
  return mutate(id, p => {
    const re = !!p.officerId
    p.department = department; p.officerId = o.id; p.officerName = o.name; p.priority = priority
    setStatus(p, 'Assigned', admin, `${re ? 'Reassigned' : 'Assigned'} to ${o.name}, ${deptName(department)}. Priority: ${priority}.`)
  })
}
export async function setPriority(id, priority, admin) {
  return mutate(id, p => { p.priority = priority; p.history.push(entry(p.status, admin, `Priority changed to ${priority}.`)) })
}
export async function officerUpdate(id, { status, remarks, evidence, actionReport }, officer) {
  if (!remarks?.trim()) throw new Error('Please add inspection remarks.')
  if (status === 'Action Taken' && !actionReport?.trim()) throw new Error('Action taken report is required for this status.')
  return mutate(id, p => {
    p.inspection.remarks = remarks.trim()
    p.inspection.evidence = [...p.inspection.evidence, ...(evidence || [])]
    if (actionReport?.trim()) p.inspection.actionReport = actionReport.trim()
    setStatus(p, status, officer, [remarks.trim(), actionReport?.trim() && `Action report: ${actionReport.trim()}`].filter(Boolean).join(' | '))
  })
}
export async function closePetition(id, decision, remarks, admin) {
  return mutate(id, p => setStatus(p, decision, admin, remarks?.trim() || (decision === 'Closed' ? 'Petition closed.' : 'Sent back for further enquiry.')))
}
export async function citizenRespond(id, text, user) {
  if (!text?.trim()) throw new Error('Please enter the information requested.')
  return mutate(id, p => setStatus(p, p.officerId ? 'Under Enquiry' : 'Under Verification', user, `Citizen response: ${text.trim()}`))
}
