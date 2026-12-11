import { useState } from 'react'
import { startVerification, verifyPetition, allocatePetition, closePetition, setPriority } from '../services/petitionService.js'
import { DEPARTMENTS, OFFICERS } from '../workflow/departments.js'
import { PRIORITIES } from '../workflow/statuses.js'

export default function AdminActions({ p, admin }) {
  const [remarks, setRemarks] = useState(''); const [dept, setDept] = useState(p.department); const [off, setOff] = useState(p.officerId || '')
  const [prio, setPrio] = useState(p.priority); const [err, setErr] = useState(''); const [ok, setOk] = useState('')
  const run = async (fn, msg) => { setErr(''); setOk(''); try { await fn(); setOk(msg); setRemarks('') } catch (x) { setErr(x.message) } }
  const officers = OFFICERS.filter(o => o.dept === dept)
  const canAllocate = ['Verified', 'Assigned', 'Under Enquiry', 'Need More Information'].includes(p.status)
  return (
    <div className="actions">
      <h4>Administrator actions</h4>
      {p.status === 'Submitted' && <button className="btn btn-dark" onClick={() => run(() => startVerification(p.id, admin), 'Verification started.')}>Start verification</button>}
      {p.status === 'Under Verification' && <>
        <div className="field"><label>Verification remarks</label><textarea value={remarks} onChange={e => setRemarks(e.target.value)} placeholder="Record what you checked and your decision" /></div>
        <div className="btn-row">
          <button className="btn btn-dark" onClick={() => run(() => verifyPetition(p.id, 'Verified', remarks, admin), 'Petition verified.')}>Approve</button>
          <button className="btn btn-danger" onClick={() => run(() => verifyPetition(p.id, 'Rejected', remarks, admin), 'Petition rejected.')}>Reject</button>
          <button className="btn btn-line" onClick={() => run(() => verifyPetition(p.id, 'Need More Information', remarks, admin), 'Citizen asked for more information.')}>Request more information</button>
        </div></>}
      {canAllocate && <>
        <div className="row2" style={{ marginTop: p.status === 'Under Verification' ? '1rem' : 0 }}>
          <div className="field"><label>Department</label><select value={dept} onChange={e => { setDept(e.target.value); setOff('') }}>{DEPARTMENTS.map(d => <option key={d.id} value={d.id}>{d.name}</option>)}</select></div>
          <div className="field"><label>Officer</label><select value={off} onChange={e => setOff(e.target.value)}><option value="">Select officer</option>{officers.map(o => <option key={o.id} value={o.id}>{o.name}</option>)}</select></div>
        </div>
        <div className="field" style={{ maxWidth: 220 }}><label>Priority</label><select value={prio} onChange={e => setPrio(e.target.value)}>{PRIORITIES.map(x => <option key={x}>{x}</option>)}</select></div>
        <button className="btn btn-gold" onClick={() => run(() => allocatePetition(p.id, { department: dept, officerId: off, priority: prio }, admin), p.officerId ? 'Petition reassigned.' : 'Petition assigned.')}>{p.officerId ? 'Reassign petition' : 'Assign petition'}</button>
        {p.officerId && prio !== p.priority && <button className="btn btn-line" style={{ marginLeft: '.6rem' }} onClick={() => run(() => setPriority(p.id, prio, admin), 'Priority updated.')}>Update priority only</button>}
      </>}
      {p.status === 'Submitted for Closure' && <>
        <div className="field"><label>Closure remarks</label><textarea value={remarks} onChange={e => setRemarks(e.target.value)} /></div>
        <div className="btn-row"><button className="btn btn-dark" onClick={() => run(() => closePetition(p.id, 'Closed', remarks, admin), 'Petition closed.')}>Close petition</button>
          <button className="btn btn-line" onClick={() => run(() => closePetition(p.id, 'Under Enquiry', remarks, admin), 'Sent back to officer.')}>Send back for enquiry</button></div></>}
      {['Closed', 'Rejected'].includes(p.status) && <p className="muted" style={{ margin: 0 }}>This petition is {p.status.toLowerCase()}. No further actions.</p>}
      {err && <p className="form-error" role="alert">{err}</p>}{ok && <p className="form-ok" role="status">{ok}</p>}
    </div>
  )
}
