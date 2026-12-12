
import TrackPanel from '../../components/TrackPanel.jsx'
import Reveal from '../../components/Reveal.jsx'

export default function TrackPreview() {
  return (
    <section className="section light" id="track">
      <div className="container">

        <Reveal className="sec-head">
          <h2>Know where your petition stands.</h2>
          <p>
            Follow your petition through every stage
            of the resolution process.
          </p>
        </Reveal>

        <Reveal delay={150}>
          <TrackPanel />
        </Reveal>

      </div>
    </section>
  )
}
