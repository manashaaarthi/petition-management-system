
import { usePetitions } from '../../services/usePetitions.js'
import { DEPARTMENTS } from '../../workflow/departments.js'
import { useInView, useCountUp } from '../../animations/useInView.js'
import Icon from '../../components/Icon.jsx'
import Reveal from '../../components/Reveal.jsx'

function Stat({ icon, value, suffix = '', label, on }) {
  const count = useCountUp(value, on)

  return (
    <div className="stat">
      <Icon name={icon} size={30} stroke={1.3} />

      <div>
        <strong>
          {count.toLocaleString('en-IN')}{suffix}
        </strong>

        <span>{label}</span>
      </div>
    </div>
  )
}

export default function StatsStrip() {
  const petitions = usePetitions()
  const [ref, on] = useInView(0.4)

  const totalPetitions = petitions.length

  const closedPetitions = petitions.filter(
    petition => petition.status === 'Closed'
  ).length

  const resolutionRate = totalPetitions > 0
    ? Math.round((closedPetitions / totalPetitions) * 100)
    : 0

  const stats = [
    {
      icon: 'doc',
      value: totalPetitions,
      label: 'Petitions Received'
    },
    {
      icon: 'check',
      value: closedPetitions,
      label: 'Petitions Resolved'
    },
    {
      icon: 'building',
      value: DEPARTMENTS.length,
      label: 'Available Departments'
    },
    {
      icon: 'award',
      value: resolutionRate,
      suffix: '%',
      label: 'Resolution Rate'
    }
  ]

  return (
    <section
      className="stats"
      ref={ref}
      aria-label="Live platform statistics"
    >
      <div className="container">

        <div className="stats-in">
          {stats.map((stat, index) => (
            <Reveal key={stat.label} delay={index * 120}>
              <Stat {...stat} on={on} />
            </Reveal>
          ))}
        </div>

        <p className="stats-note">
          Statistics are calculated from the petition records
          currently available in the system.
        </p>

      </div>
    </section>
  )
}
