import { useState } from 'react'
import { DEPARTMENTS } from '../workflow/departments.js'
import { createPetition } from '../services/petitionService.js'
import Icon from '../components/Icon.jsx'
const MAX = 5 * 1024 * 1024
export default function SubmitPetition({ user, lang, t, onDone }) {
  const [f, setF] = useState({ department: '', subject: '', description: '', locText: '' })
  const [geo, setGeo] = useState({ lat: null, lng: null }); const [files, setFiles] = useState([]); const [err, setErr] = useState(''); const [busy, setBusy] = useState(false)
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value })
  function pickFiles(e) {
    const picked = [...e.target.files]; const bad = picked.find(x => !(x.type.startsWith('image/') || x.type === 'application/pdf') || x.size > MAX)
    if (bad) { setErr(`“${bad.name}” is not allowed. Upload images or PDF files up to 5 MB each.`); return }
    setErr(''); setFiles(picked.slice(0, 5).map(x => ({ name: x.name, size: x.size, type: x.type })))
  }
  function locate() {
    if (!navigator.geolocation) return setErr('Location is not available in this browser. Type the address instead.')
    navigator.geolocation.getCurrentPosition(
      p => { setGeo({ lat: +p.coords.latitude.toFixed(5), lng: +p.coords.longitude.toFixed(5) }); setErr('') },
      () => setErr('Could not get your location. Allow location access or type the address instead.'))
  }
  async function submit(e) {
    e.preventDefault(); setErr('')
    if (!f.department) return setErr('Select a department.')
    if (f.subject.trim().length < 5) return setErr('Enter a subject of at least 5 characters.')
    if (f.description.trim().length < 20) return setErr('Describe the problem in at least 20 characters.')
    if (!f.locText.trim() && geo.lat == null) return setErr('Add the complaint location.')
    setBusy(true)
    try { const p = await createPetition({ department: f.department, subject: f.subject, description: f.description, location: { text: f.locText.trim() || 'Pinned location', ...geo }, attachments: files }, user); onDone(p) }
    catch (x) { setErr(x.message) } finally { setBusy(false) }
  }
  return (
    <form className="panel" onSubmit={submit} style={{ maxWidth: 760 }}>
      <h3>{t('submit')}</h3>
      <div className="field"><label htmlFor="d">{t('department')}</label>
        <select id="d" value={f.department} onChange={set('department')}><option value="">{t('select')}</option>{DEPARTMENTS.map(d => <option key={d.id} value={d.id}>{lang === 'ta' ? d.ta : d.name}</option>)}</select></div>
      <div className="field"><label htmlFor="s">{t('subject')}</label><input id="s" value={f.subject} onChange={set('subject')} /></div>
      <div className="field"><label htmlFor="ds">{t('description')}</label><textarea id="ds" value={f.description} onChange={set('description')} /></div>
      <div className="field"><label htmlFor="l">{t('location')}</label><input id="l" value={f.locText} onChange={set('locText')} placeholder="Street, area, landmark" />
        <div className="btn-row" style={{ marginTop: '.4rem', alignItems: 'center' }}><button type="button" className="btn btn-line btn-sm" onClick={locate}><Icon name="pin" size={14} /> {t('useLoc')}</button>
          {geo.lat != null && <small>Pinned: {geo.lat}, {geo.lng}</small>}</div></div>
      <div className="field"><label htmlFor="f">{t('attachments')}</label><input id="f" type="file" multiple accept="image/*,application/pdf" onChange={pickFiles} />
        {files.length > 0 && <small>{files.map(x => x.name).join(', ')}</small>}</div>
      {err && <p className="form-error" role="alert">{err}</p>}
      <button className="btn btn-gold" disabled={busy}>{t('send')}</button>
    </form>
  )
}
