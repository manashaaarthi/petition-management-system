import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../services/AuthContext.jsx'
import { usePetitions } from '../services/usePetitions.js'
import PortalLayout from '../components/PortalLayout.jsx'
import PetitionDetail from '../components/PetitionDetail.jsx'
import StatusBadge from '../components/StatusBadge.jsx'
import AdminActions from './AdminActions.jsx'
import { DEPARTMENTS, deptName } from '../workflow/departments.js'
import { STATUSES, fmt } from '../workflow/statuses.js'
import { resetDemoData } from '../services/mockStore.js'

export default function AdminPortal() {
  const { user, logout } = useAuth(); const nav = useNavigate()
  const all = usePetitions(); const [tab, setTab] = useState('overview'); const [filter, setFilter] = useState('All'); const [sel, setSel] = useState(null)
  const count = (s) => all.filter(p => p.status === s).length
  const newCount = count('Submitted')
  const list = filter === 'All' ? all : all.filter(p => p.status === filter); const cur = all.find(p => p.id === sel)
  const tabs = [{ id: 'overview', label: 'Dashboard' }, { id: 'petitions', label: 'Petitions', badge: newCount || null }, { id: 'reports', label: 'Department reports' }]
  const rows = DEPARTMENTS.map(d => { const l = all.filter(p => p.department === d.id); const closed = l.filter(p => p.status === 'Closed').length
    return { d, total: l.length, open: l.filter(p => !['Closed', 'Rejected'].includes(p.status)).length, closed, rejected: l.filter(p => p.status === 'Rejected').length, rate: l.length ? Math.round(closed / l.length * 100) : 0 } })
  function csv() {
    const head = ['Department', 'Total', 'Open', 'Closed', 'Rejected', 'Closure rate %']
    const body = [head, ...rows.map(r => [r.d.name, r.total, r.open, r.closed, r.rejected, r.rate])].map(r => r.join(',')).join('\n')
    const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([body], { type: 'text/csv' })); a.download = 'department-report.csv'; a.click(); URL.revokeObjectURL(a.href)
  }
  return (
    <PortalLayout title="Admin Portal" user={user} tabs={tabs} tab={tab} setTab={setTab} onLogout={() => { logout(); nav('/') }}>
      {tab === 'overview' && <>
        <h2>Administration overview</h2><p className="p-sub">Live view of all petitions across departments.</p>
        <div className="cards4">
          <div className="kpi"><strong>{all.length}</strong><span>Total petitions</span></div>
          <div className="kpi"><strong>{newCount}</strong><span>New, awaiting review</span></div>
          <div className="kpi"><strong>{count('Under Verification')}</strong><span>Under verification</span></div>
          <div className="kpi"><strong>{count('Assigned') + count('Under Enquiry') + count('Action Taken')}</strong><span>With officers</span></div>
          <div className="kpi"><strong>{count('Submitted for Closure')}</strong><span>Awaiting closure</span></div>
          <div className="kpi"><strong>{count('Closed')}</strong><span>Closed</span></div>
        </div>
        <div className="panel"><h3>Status breakdown</h3>
          {STATUSES.map(s => <div key={s} style={{ marginBottom: '.7rem' }}><div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '.85rem' }}><span>{s}</span><b>{count(s)}</b></div><div className="bar"><i style={{ width: `${all.length ? count(s) / all.length * 100 : 0}%` }} /></div></div>)}</div>
        <button className="btn btn-line btn-sm" onClick={() => { if (window.confirm('Reset all demo data? This removes petitions you created.')) { resetDemoData() } }}>Reset demo data</button>
      </>}
      {tab === 'petitions' && <div className="split">
        <div>
          <div className="filters"><select value={filter} onChange={e => setFilter(e.target.value)} aria-label="Filter by status"><option>All</option>{STATUSES.map(s => <option key={s}>{s}</option>)}</select></div>
          {list.length === 0 ? <p className="empty">No petitions with this status.</p> : <div className="plist">{list.map(p => (
            <button key={p.id} className={'pitem' + (sel === p.id ? ' sel' : '')} onClick={() => setSel(p.id)}>
              <small>{p.id} · {fmt(p.createdAt)} · {p.priority}</small><b>{p.subject}</b><div><span style={{ fontSize: '.8rem' }}>{deptName(p.department)}</span><StatusBadge status={p.status} /></div></button>))}</div>}
        </div>
        {cur ? <PetitionDetail p={cur}><AdminActions key={cur.id + cur.updatedAt} p={cur} admin={user} /></PetitionDetail> : <p className="empty">Select a petition to verify, allocate or review it.</p>}
      </div>}
      {tab === 'reports' && <>
        <h2>Department reports</h2><p className="p-sub">Workload and closure rate by department.</p>
        <div className="tbl"><table><thead><tr><th>Department</th><th>Total</th><th>Open</th><th>Closed</th><th>Rejected</th><th>Closure rate</th></tr></thead>
          <tbody>{rows.map(r => <tr key={r.d.id}><td>{r.d.name}</td><td>{r.total}</td><td>{r.open}</td><td>{r.closed}</td><td>{r.rejected}</td><td>{r.rate}%</td></tr>)}</tbody></table></div>
        <p style={{ marginTop: '1rem' }}><button className="btn btn-dark btn-sm" onClick={csv}>Download CSV</button></p>
      </>}
    </PortalLayout>
  )
}
