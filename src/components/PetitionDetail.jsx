import StatusBadge from './StatusBadge.jsx'
import Timeline, { Stepper } from './Timeline.jsx'
import Icon from './Icon.jsx'
import { deptName } from '../workflow/departments.js'
import { fmt } from '../workflow/statuses.js'
export default function PetitionDetail({ p, lang = 'en', children }) {
  const { lat, lng, text } = p.location || {}
  return (
    <article className="detail">
      <div className="detail-top"><div><small>{p.id}</small><h3>{p.subject}</h3></div><StatusBadge status={p.status} /></div>
      <Stepper status={p.status} />
      <dl className="meta">
        <div><dt>Department</dt><dd>{deptName(p.department, lang)}</dd></div>
        <div><dt>Priority</dt><dd>{p.priority}</dd></div>
        <div><dt>Citizen</dt><dd>{p.citizenName}</dd></div>
        <div><dt>Submitted</dt><dd>{fmt(p.createdAt)}</dd></div>
        <div><dt>Officer</dt><dd>{p.officerName || 'Not assigned yet'}</dd></div>
        <div><dt>Location</dt><dd><Icon name="pin" size={14} /> {text || '—'}
          {lat != null && <> · <a href={`https://www.openstreetmap.org/?mlat=${lat}&mlon=${lng}#map=17/${lat}/${lng}`} target="_blank" rel="noreferrer">View map</a></>}</dd></div>
      </dl>
      <h4>Description</h4><p className="desc">{p.description}</p>
      {p.attachments.length > 0 && <><h4>Attachments</h4><ul className="files">{p.attachments.map((f, i) => <li key={i}><Icon name="doc" size={14} /> {f.name} <small>({Math.max(1, Math.round(f.size / 1024))} KB)</small></li>)}</ul></>}
      {p.verificationRemarks && <><h4>Verification remarks</h4><p className="desc">{p.verificationRemarks}</p></>}
      {(p.inspection.remarks || p.inspection.actionReport || p.inspection.evidence.length > 0) && <>
        <h4>Inspection and action</h4>
        {p.inspection.remarks && <p className="desc"><b>Remarks:</b> {p.inspection.remarks}</p>}
        {p.inspection.actionReport && <p className="desc"><b>Action taken:</b> {p.inspection.actionReport}</p>}
        {p.inspection.evidence.length > 0 && <ul className="files">{p.inspection.evidence.map((f, i) => <li key={i}><Icon name="upload" size={14} /> {f.name}</li>)}</ul>}</>}
      {children}
      <h4>History</h4><Timeline history={p.history} />
    </article>
  )
}
