
import Icon from '../../components/Icon.jsx'
import Reveal from '../../components/Reveal.jsx'
import PetitionNetwork3D from '../../animations/PetitionNetwork3D.jsx'

const POINTS = [
  'Digital petition tracking',
  'Accountable department allocation',
  'Transparent status updates',
  'Documented action history'
]

export default function WhyPlatform() {
  return (
    <section className="why">

      {/* LEFT - THREE.JS VISUAL */}

      <Reveal className="why-img why-visual">
        <PetitionNetwork3D />
      </Reveal>

      {/* CENTRE - PLATFORM BENEFITS */}

      <div className="why-copy">

        <Reveal>
          <p className="eyebrow">
            WHY THIS PLATFORM
          </p>

          <h2>
            A More Transparent
            <br />
            Way to Govern.
          </h2>
        </Reveal>

        <ul>
          {POINTS.map((point, index) => (
            <Reveal
              as="li"
              key={point}
              delay={index * 120}
            >
              <Icon
                name="check"
                size={19}
                stroke={2}
              />
              <span>{point}</span>
            </Reveal>
          ))}
        </ul>

      </div>

      {/* RIGHT - COMMITMENT */}

      <Reveal className="why-quote">

        <span className="why-quote-mark">“</span>

        <p>
          Every petition deserves attention.
          Every citizen deserves an answer.
        </p>

        <footer>
          <span />
          OUR COMMITMENT TO CITIZENS
        </footer>

      </Reveal>

    </section>
  )
}
