
import { useEffect, useRef } from 'react'

export default function PageMotion({ children }) {
  const pageRef = useRef(null)

  useEffect(() => {
    const page = pageRef.current
    if (!page) return

    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches

    if (reducedMotion) return

    page.classList.add('motion-ready')

    const sections = page.querySelectorAll('section')

    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('motion-visible')
          }
        })
      },
      {
        threshold: 0.12,
        rootMargin: '0px 0px -50px 0px'
      }
    )

    sections.forEach(section => observer.observe(section))

    const progress = page.querySelector('.motion-progress')

    let ticking = false

    const updateProgress = () => {
      if (ticking) return

      ticking = true

      requestAnimationFrame(() => {
        const scrollable =
          document.documentElement.scrollHeight -
          window.innerHeight

        const percentage = scrollable > 0
          ? window.scrollY / scrollable
          : 0

        if (progress) {
          progress.style.transform =
            `scaleX(${Math.min(1, Math.max(0, percentage))})`
        }

        ticking = false
      })
    }

    window.addEventListener('scroll', updateProgress, {
      passive: true
    })

    updateProgress()

    return () => {
      observer.disconnect()
      window.removeEventListener('scroll', updateProgress)
    }
  }, [])

  return (
    <div className="page-motion" ref={pageRef}>

      <div className="motion-atmosphere" aria-hidden="true">
        <span className="motion-orb orb-one" />
        <span className="motion-orb orb-two" />
        <span className="motion-orb orb-three" />
      </div>

      <div className="motion-progress" />

      <div className="motion-content">
        {children}
      </div>

    </div>
  )
}
