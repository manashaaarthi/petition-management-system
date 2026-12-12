import { fmt, STAGES } from '../workflow/statuses.js'
import StatusBadge from './StatusBadge.jsx'
export function Stepper({ status, sample }) {
  const idx = STAGES.indexOf(status)
  return (
    <ol className={'stepper' + (sample ? ' sample' : '')} aria-label="Petition stages">
      {STAGES.map((s, i) => (
        <li key={s} className={i < idx ? 'done' : i === idx ? 'current' : ''}><i />{s}</li>
      ))}
    </ol>
  )
}
export default function Timeline({ history }) {
  return (
    <ul className="timeline">
      {[...history].reverse().map((h, i) => (
        <li key={i}>
          <div className="tl-head"><StatusBadge status={h.status} /><time>{fmt(h.at)}</time></div>
          <p>{h.note}</p><small>{h.by} · {h.role}</small>
        </li>
      ))}
    </ul>
  )
}
