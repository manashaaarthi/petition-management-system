import { useEffect, useRef, useState } from 'react'
export const prefersReducedMotion = () => window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
export function useInView(threshold = 0.15) {
  const ref = useRef(null); const [seen, setSeen] = useState(false)
  useEffect(() => {
    const el = ref.current; if (!el) return
    if (!('IntersectionObserver' in window)) { setSeen(true); return }
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setSeen(true); io.disconnect() } }, { threshold })
    io.observe(el); return () => io.disconnect()
  }, [threshold])
  return [ref, seen]
}
export function useCountUp(target, start, ms = 1600) {
  const [v, setV] = useState(0)
  useEffect(() => {
    if (!start) return
    if (prefersReducedMotion()) { setV(target); return }
    let raf, t0
    const f = (t) => { t0 ??= t; const p = Math.min((t - t0) / ms, 1); setV(Math.round(target * (1 - Math.pow(1 - p, 3)))); if (p < 1) raf = requestAnimationFrame(f) }
    raf = requestAnimationFrame(f); return () => cancelAnimationFrame(raf)
  }, [target, start, ms])
  return v
}
