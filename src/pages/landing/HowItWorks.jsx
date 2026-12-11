import Reveal from '../../components/Reveal.jsx'
import Icon from '../../components/Icon.jsx'
const STEPS = [
  ['doc', 'Submit Your Petition', 'Describe the issue, choose a department, add photos or documents and mark the location.'],
  ['search', 'Verification and Review', 'An administrator checks the petition and records remarks before it moves forward.'],
  ['users', 'Department Allocation', 'The petition is assigned to the right department and a named officer.'],
  ['shield', 'Action and Resolution', 'The officer inspects, acts and reports. You see every update on your timeline.'],
]
export default function HowItWorks() {
  return (
    <section className="section light" id="process">
      <div className="container">
        <div className="sec-head"><h2>From complaint to resolution, in four clear steps.</h2><p>Every petition follows the same documented path, so nothing is lost between a citizen and a department.</p></div>
        <ol className="steps">
          {STEPS.map(([icon, t, d], i) => (
            <Reveal as="li" key={t} delay={i * 110} className="step"><span className="step-ic"><Icon name={icon} size={26} stroke={1.4} /></span><h3>{t}</h3><p>{d}</p></Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}
