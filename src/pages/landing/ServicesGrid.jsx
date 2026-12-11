
import { Link } from 'react-router-dom'
import { DEPARTMENTS } from '../../workflow/departments.js'
import Icon from '../../components/Icon.jsx'
import Reveal from '../../components/Reveal.jsx'

export default function ServicesGrid() {
  return (
    <section className="section cream" id="services">
      <div className="container">

        <Reveal className="sec-head">
          <p className="eyebrow">OUR DEPARTMENTS</p>
          <h2>Focused Expertise. Real-World Impact.</h2>
          <p>
            Choose the department closest to your concern.
            Your petition will be reviewed and assigned through
            the appropriate workflow.
          </p>
        </Reveal>

        <div className="svc-grid">
          {DEPARTMENTS.map((department, index) => (
            <Reveal
              key={department.id}
              delay={index * 100}
            >
              <Link
                to="/citizen"
                className={`svc svc-${department.id}`}
              >
                <Icon
                  name={department.icon}
                  size={30}
                  stroke={1.4}
                />

                <div>
                  <h3>{department.name}</h3>
                  <p>{department.blurb}</p>
                </div>

                <span className="svc-go">
                  <Icon name="arrow" size={17} />
                </span>
              </Link>
            </Reveal>
          ))}
        </div>

      </div>
    </section>
  )
}
