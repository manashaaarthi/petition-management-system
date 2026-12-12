
import { Link } from 'react-router-dom'
import Reveal from '../../components/Reveal.jsx'

export default function CallToAction() {
  return (
    <section className="cta">
      <div className="container">

        <Reveal>
          <p className="eyebrow">Your voice matters</p>

          <h2>Your Concern Deserves to Be Heard.</h2>

          <p>
            Submit your petition and stay informed throughout
            the resolution process.
          </p>

          <Link to="/citizen" className="btn btn-gold">
            Submit Your Petition
          </Link>
        </Reveal>

      </div>
    </section>
  )
}
