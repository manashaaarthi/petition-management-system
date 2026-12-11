import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../services/AuthContext.jsx'
import { usePetitions } from '../services/usePetitions.js'
import { citizenRespond } from '../services/petitionService.js'
import PortalLayout from '../components/PortalLayout.jsx'
import PetitionDetail from '../components/PetitionDetail.jsx'
import StatusBadge from '../components/StatusBadge.jsx'
import SubmitPetition from './SubmitPetition.jsx'
import { DICT } from './i18n.js'
import { deptName } from '../workflow/departments.js'
import { fmt } from '../workflow/statuses.js'

function PetitionList({ list, sel, setSel, lang, t }) {
  if (!list.length) return <p className="empty">{t('none')}</p>
  return <div className="plist">{list.map(p => (
    <button key={p.id} className={'pitem' + (sel === p.id ? ' sel' : '')} onClick={() => setSel(p.id)}>
      <small>{p.id} · {fmt(p.createdAt)}</small><b>{p.subject}</b><div><span style={{ fontSize: '.8rem' }}>{deptName(p.department, lang)}</span><StatusBadge status={p.status} /></div>
    </button>))}</div>
}

export default function CitizenPortal() {
  const { user, logout } = useAuth(); const nav = useNavigate()
  const [lang, setLang] = useState(() => localStorage.getItem('pms.lang') || 'en')
  const t = (k) => DICT[lang][k] || DICT.en[k]
  const changeLang = (l) => { setLang(l); localStorage.setItem('pms.lang', l) }
  const mine = usePetitions().filter(p => p.citizenId === user.id)
  const [tab, setTab] = useState('dashboard'); const [sel, setSel] = useState(null)
  const [resp, setResp] = useState(''); const [err, setErr] = useState('')
  const seenKey = `pms.seen.${user.id}`; const [seen, setSeen] = useState(() => localStorage.getItem(seenKey) || '')
  const notes = mine.flatMap(p => p.history.map(h => ({ ...h, pid: p.id, subject: p.subject }))).sort((a, b) => b.at.localeCompare(a.at))
  const unread = notes.filter(n => n.at > seen && n.role !== 'citizen').length
  const open = (id) => { setSel(id); setTab('mine') }
  const cur = mine.find(p => p.id === sel)
  async function respond() { setErr(''); try { await citizenRespond(cur.id, resp, user); setResp('') } catch (x) { setErr(x.message) } }
  const goTab = (id) => { setTab(id); if (id === 'notifications') { const n = new Date().toISOString(); localStorage.setItem(seenKey, n); setTimeout(() => setSeen(n), 1500) } }
  const tabs = [{ id: 'dashboard', label: t('dashboard') }, { id: 'submit', label: t('submit') }, { id: 'mine', label: t('mine') }, { id: 'notifications', label: t('notifications'), badge: unread || null }]
  return (
    <PortalLayout title="Citizen Portal" user={user} tabs={tabs} tab={tab} setTab={goTab} onLogout={() => { logout(); nav('/') }}
      extra={<div className="lang" role="group" aria-label="Language"><button className={lang === 'en' ? 'on' : ''} onClick={() => changeLang('en')}>English</button><button className={lang === 'ta' ? 'on' : ''} onClick={() => changeLang('ta')}>தமிழ்</button></div>}>
      {tab === 'dashboard' && <>
        <h2>{t('welcome')}, {user.name}</h2><p className="p-sub">{t('recent')}</p>
        <div className="cards4">
          <div className="kpi"><strong>{mine.length}</strong><span>{t('total')}</span></div>
          <div className="kpi"><strong>{mine.filter(p => !['Closed', 'Rejected', 'Need More Information'].includes(p.status)).length}</strong><span>{t('open')}</span></div>
          <div className="kpi"><strong>{mine.filter(p => p.status === 'Need More Information').length}</strong><span>{t('info')}</span></div>
          <div className="kpi"><strong>{mine.filter(p => p.status === 'Closed').length}</strong><span>{t('closed')}</span></div>
        </div>
        <PetitionList list={mine.slice(0, 4)} sel={null} setSel={open} lang={lang} t={t} />
        <p style={{ marginTop: '1.4rem' }}><button className="btn btn-gold" onClick={() => setTab('submit')}>{t('submit')}</button></p>
      </>}
      {tab === 'submit' && <SubmitPetition user={user} lang={lang} t={t} onDone={(p) => open(p.id)} />}
      {tab === 'mine' && <div className="split">
        <PetitionList list={mine} sel={sel} setSel={setSel} lang={lang} t={t} />
        {cur ? <PetitionDetail p={cur} lang={lang}>
          {cur.status === 'Need More Information' && <div className="actions"><h4>{t('respond')}</h4>
            <div className="field"><textarea value={resp} onChange={e => setResp(e.target.value)} /></div>{err && <p className="form-error">{err}</p>}
            <button className="btn btn-dark" onClick={respond}>{t('sendResp')}</button></div>}
        </PetitionDetail> : <p className="empty">Select a petition to see its timeline.</p>}
      </div>}
      {tab === 'notifications' && <div className="panel"><h3>{t('notifications')}</h3>
        {notes.length === 0 ? <p className="empty">{t('noNotif')}</p> : notes.map((n, i) => (
          <div key={i} className={'notif' + (n.at > seen && n.role !== 'citizen' ? ' new' : '')}><div><StatusBadge status={n.status} /></div>
            <div><b>{n.pid}</b> · {n.subject}<p style={{ fontSize: '.88rem' }}>{n.note}</p><small className="muted">{fmt(n.at)} · {n.by}</small></div></div>))}</div>}
    </PortalLayout>
  )
}
