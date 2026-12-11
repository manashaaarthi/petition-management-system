import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../services/AuthContext.jsx'
import { usePetitions } from '../services/usePetitions.js'
import { officerUpdate } from '../services/petitionService.js'
import PortalLayout from '../components/PortalLayout.jsx'
import PetitionDetail from '../components/PetitionDetail.jsx'
import StatusBadge from '../components/StatusBadge.jsx'
import { OFFICER_NEXT, fmt } from '../workflow/statuses.js'
import { deptName } from '../workflow/departments.js'

function OfficerForm({ p, officer }) {
  const next = OFFICER_NEXT[p.status] || []
  const [status, setStatus] = useState(next[0] || ''); const [remarks, setRemarks] = useState(''); const [report, setReport] = useState('')
  const [files, setFiles] = useState([]); const [err, setErr] = useState(''); const [ok, setOk] = useState('')
  if (!next.length) return <p className="muted" style={{ marginTop: '1.2rem' }}>{p.status === 'Submitted for Closure' ? 'Waiting for the administrator to close this petition.' : 'No officer action is available at this stage.'}</p>
  async function submit(e) {
    e.preventDefault(); setErr(''); setOk('')
    try { await officerUpdate(p.id, { status, remarks, evidence: files, actionReport: report }, officer); setOk(`Status updated to “${status}”.`); setRemarks(''); setReport(''); setFiles([]) }
    catch (x) { setErr(x.message) }
  }
  return (
    <form className="actions" onSubmit={submit}>
      <h4>Inspection and status update</h4>
      <div className="field"><label>Inspection remarks</label><textarea value={remarks} onChange={e => setRemarks(e.target.value)} /></div>
      <div className="field"><label>Evidence (photos or PDF)</label><input type="file" multiple accept="image/*,application/pdf" onChange={e => setFiles([...e.target.files].map(f => ({ name: f.name, size: f.size, type: f.type })))} /></div>
      <div className="field"><label>Action taken report {status === 'Action Taken' ? '(required)' : '(optional)'}</label><textarea value={report} onChange={e => setReport(e.target.value)} /></div>
      <div className="field" style={{ maxWidth: 280 }}><label>New status</label><select value={status} onChange={e => setStatus(e.target.value)}>{next.map(s => <option key={s}>{s}</option>)}</select></div>
      {err && <p className="form-error" role="alert">{err}</p>}{ok && <p className="form-ok" role="status">{ok}</p>}
      <button className="btn btn-gold">{status === 'Submitted for Closure' ? 'Submit for closure' : 'Update status'}</button>
    </form>
  )
}

export default function OfficerPortal() {
  const { user, logout } = useAuth(); const nav = useNavigate()
  const mine = usePetitions().filter(p => p.officerId === user.id)
  const active = mine.filter(p => !['Closed', 'Submitted for Closure'].includes(p.status)); const done = mine.filter(p => ['Closed', 'Submitted for Closure'].includes(p.status))
  const [tab, setTab] = useState('assigned'); const [sel, setSel] = useState(null)
  const list = tab === 'assigned' ? active : done; const cur = mine.find(p => p.id === sel)
  const tabs = [{ id: 'assigned', label: 'Assigned petitions', badge: active.length || null }, { id: 'done', label: 'Completed' }]
  return (
    <PortalLayout title="Officer Portal" user={user} tabs={tabs} tab={tab} setTab={(t) => { setTab(t); setSel(null) }} onLogout={() => { logout(); nav('/') }}>
      <h2>{tab === 'assigned' ? 'Your assigned petitions' : 'Completed petitions'}</h2><p className="p-sub">{deptName(user.dept)} · {user.name}</p>
      <div className="split">
        {list.length === 0 ? <p className="empty">{tab === 'assigned' ? 'No petitions are assigned to you right now.' : 'Nothing here yet.'}</p> :
          <div className="plist">{list.map(p => (
            <button key={p.id} className={'pitem' + (sel === p.id ? ' sel' : '')} onClick={() => setSel(p.id)}>
              <small>{p.id} · {p.priority} priority · {fmt(p.updatedAt)}</small><b>{p.subject}</b><div><span style={{ fontSize: '.8rem' }}>{p.location.text}</span><StatusBadge status={p.status} /></div></button>))}</div>}
        {cur ? <PetitionDetail p={cur}><OfficerForm key={cur.id + cur.updatedAt} p={cur} officer={user} /></PetitionDetail> : <p className="empty">Select a petition to inspect it and update its status.</p>}
      </div>
    </PortalLayout>
  )
}
