import { STATUS_COLORS } from '../workflow/statuses.js'
export default function StatusBadge({ status }) {
  const [bg, fg] = STATUS_COLORS[status] || ['#eee', '#333']
  return <span className="badge" style={{ background: bg, color: fg }}>{status}</span>
}
