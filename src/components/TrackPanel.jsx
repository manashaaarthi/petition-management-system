
import { useState } from 'react'
import { getPetition } from '../services/petitionService.js'
import { Stepper } from './Timeline.jsx'
import Timeline from './Timeline.jsx'
import StatusBadge from './StatusBadge.jsx'
import { deptName } from '../workflow/departments.js'
import Icon from './Icon.jsx'

export default function TrackPanel({ dark }) {
  const [id, setId] = useState('')
  const [petition, setPetition] = useState(null)
  const [err, setErr] = useState('')
  const [loading, setLoading] = useState(false)

  async function go(e) {
    e.preventDefault()
    setErr('')
    setPetition(null)

    if (!id.trim()) {
      setErr('Please enter your petition ID.')
      return
    }

    setLoading(true)

    try {
      const found = await getPetition(id.trim())

      if (found) {
        setPetition(found)
      } else {
        setErr('No petition found. Please check your petition ID.')
      }
    } catch {
      setErr('Unable to retrieve petition details. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className={'track' + (dark ? ' dark' : '')}>

      <form className="track-form" onSubmit={go}>
        <label className="sr" htmlFor="pid">
          Petition ID
        </label>

        <input
          id="pid"
          value={id}
          onChange={e => setId(e.target.value)}
          placeholder="Enter your petition ID"
        />

        <button
          className="btn btn-gold"
          type="submit"
          disabled={loading}
        >
          <Icon name="search" size={18} />
          {loading ? 'Searching...' : 'Track Petition'}
        </button>
      </form>

      {err && (
        <p className="form-error" role="alert">
          {err}
        </p>
      )}

      {petition ? (
        <div className="track-result">

          <div className="track-meta">
            <div>
              <small>Petition {petition.id}</small>
              <h3>{petition.subject}</h3>
              <p>{deptName(petition.department)}</p>
            </div>

            <StatusBadge status={petition.status} />
          </div>

          <Stepper status={petition.status} />

          <Timeline history={petition.history} />

        </div>
      ) : (
        !err && (
          <div className="track-empty">
            <Icon name="search" size={34} />
            <h3>Track your petition</h3>
            <p>
              Enter the petition ID you received after
              submitting your petition to view its latest status.
            </p>
          </div>
        )
      )}

    </div>
  )
}
