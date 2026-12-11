// Temporary localStorage "database". Replace the internals of petitionService / authService
// with Firebase or Flask calls later; the rest of the app only talks to those two services.
import { OFFICERS } from '../workflow/departments.js'
const KEY = 'pms.db.v1'
const iso = (d = 0) => new Date(Date.now() - d * 36e5).toISOString()

function seed() {
  const h = (d, status, by, role, note) => ({ at: iso(d), status, by, role, note })
  return {
    seq: 1,
    admins: [{ id: 'admin-1', name: 'District Administrator', email: 'admin@gov.demo', password: 'admin123' }],
    citizens: [{ id: 'cit-demo', name: 'Demo Citizen', email: 'citizen@demo.in', phone: '9876543210', password: 'citizen123' }],
    petitions: [{
      id: 'PET-2026-0001', citizenId: 'cit-demo', citizenName: 'Demo Citizen', department: 'water',
      subject: 'Irregular drinking water supply on Gandhi Street',
      description: 'Water has not been supplied to our street for four days. Several families, including elderly residents, are affected.',
      location: { text: 'Gandhi Street, Anna Nagar, Chennai', lat: null, lng: null }, attachments: [],
      status: 'Under Enquiry', priority: 'High', officerId: OFFICERS.find(o => o.dept === 'water').id,
      officerName: OFFICERS.find(o => o.dept === 'water').name, verificationRemarks: 'Genuine complaint with address details.',
      inspection: { remarks: 'Valve found partially blocked near the junction. Repair crew requested.', evidence: [], actionReport: '' },
      createdAt: iso(52), updatedAt: iso(3),
      history: [
        h(52, 'Submitted', 'Demo Citizen', 'citizen', 'Petition submitted.'),
        h(40, 'Under Verification', 'District Administrator', 'admin', 'Verification started.'),
        h(34, 'Verified', 'District Administrator', 'admin', 'Genuine complaint with address details.'),
        h(30, 'Assigned', 'District Administrator', 'admin', 'Assigned to Water Supply, priority High.'),
        h(3, 'Under Enquiry', OFFICERS.find(o => o.dept === 'water').name, 'officer', 'Valve found partially blocked near the junction. Repair crew requested.'),
      ],
    }],
  }
}
export function read() {
  try { const raw = localStorage.getItem(KEY); if (raw) return JSON.parse(raw) } catch { /* fall through */ }
  const db = seed(); write(db); return db
}
export function write(db) {
  try { localStorage.setItem(KEY, JSON.stringify(db)) } catch { /* storage full or blocked */ }
  window.dispatchEvent(new Event('pms:change'))
}
export function resetDemoData() { localStorage.removeItem(KEY); read() }
