
import { lazy, Suspense, useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import HeroFallback from '../../animations/HeroFallback.jsx'
import { HERO_CARDS, HERO_START } from '../../animations/heroCards.js'
import { prefersReducedMotion } from '../../animations/useInView.js'
import Icon from '../../components/Icon.jsx'

const Hero3D = lazy(() => import('../../animations/Hero3D.jsx'))

function hasWebGL() {
  try {
    const canvas = document.createElement('canvas')
    return !!(
      canvas.getContext('webgl2') ||
      canvas.getContext('webgl')
    )
  } catch {
    return false
  }
}

export default function HeroSection() {
  const [index, setIndex] = useState(HERO_START)
  const [fallback, setFallback] = useState(() => !hasWebGL())

  // Automatically change the active card every 4.5 seconds
  useEffect(() => {
    if (prefersReducedMotion()) return

    const timer = setInterval(() => {
      setIndex(current => (current + 1) % HERO_CARDS.length)
    }, 4500)

    return () => clearInterval(timer)
  }, [])

  const go = (n) => {
    setIndex((n + HERO_CARDS.length) % HERO_CARDS.length)
  }

  return (
    <section className="hero hero-split">

      <div className="hero-photo" />

      <div className="hero-glow hero-glow-one" />
      <div className="hero-glow hero-glow-two" />

      <div className="container hero-layout">

        {/* LEFT SIDE - FIXED TEXT */}

        <div className="hero-text">

          <p className="eyebrow">
            DIGITAL GOVERNANCE | PUBLIC GRIEVANCE REDRESSAL
          </p>

          <h1>
            Your Voice.
            <br />
            <em>Our Responsibility.</em>
          </h1>

          <p className="lede">
            A transparent digital platform that connects citizens,
            government departments and authorised officers to ensure
            every petition is tracked, reviewed and addressed.
          </p>

          <div className="hero-cta">

            <Link to="/citizen" className="btn btn-gold">
              Submit a Petition
              <Icon name="arrow" size={18} />
            </Link>

            <a href="#track" className="btn btn-ghost">
              Track Your Petition
            </a>

          </div>

          <p className="support">
            A smarter approach to public grievance management.
          </p>

          <div className="hero-trust">
            <span></span>
            Transparent. Accountable. Accessible.
          </div>

        </div>

        {/* RIGHT SIDE - AUTOMATIC 3D CAROUSEL */}

        <div className="hero-visual">

          <div className="hero-stage">

            {fallback ? (
              <HeroFallback
                index={index}
                onIndexChange={go}
              />
            ) : (
              <Suspense
                fallback={
                  <HeroFallback
                    index={index}
                    onIndexChange={go}
                  />
                }
              >
                <Hero3D
                  index={index}
                  onIndexChange={go}
                  onFail={() => setFallback(true)}
                />
              </Suspense>
            )}

          </div>

          {/* CAROUSEL CONTROLS */}

          <div className="hero-controls">

            <button
              onClick={() => go(index - 1)}
              aria-label="Previous card"
            >
              <Icon name="left" size={18} />
            </button>

            <span className="hc-label">
              <b>
                {String(index + 1).padStart(2, '0')} /
                {' '}{String(HERO_CARDS.length).padStart(2, '0')}
              </b>

              {HERO_CARDS[index].title}
            </span>

            <button
              onClick={() => go(index + 1)}
              aria-label="Next card"
            >
              <Icon name="right" size={18} />
            </button>

            <span className="dots">
              {HERO_CARDS.map((card, i) => (
                <button
                  key={card.id}
                  className={i === index ? 'on' : ''}
                  onClick={() => go(i)}
                  aria-label={`Show ${card.title}`}
                />
              ))}
            </span>

          </div>

          <p className="hero-visual-caption">
            A better way to connect citizens and governance.
          </p>

        </div>

      </div>

    </section>
  )
}
