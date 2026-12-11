import { HERO_CARDS } from './heroCards.js'
import Icon from '../components/Icon.jsx'
const ICON = { doc: 'doc', building: 'building', emblem: 'globe', timeline: 'clock', verified: 'shield' }
// CSS-only carousel used when WebGL is unavailable.
export default function HeroFallback({ index, onIndexChange }) {
  return (
    <div className="fb-stage">
      {HERO_CARDS.map((c, i) => {
        const d = i - index
        return (
          <button key={c.id} className={'fb-card' + (d === 0 ? ' active' : '')} onClick={() => onIndexChange(i)}
            style={{ '--d': d, zIndex: 10 - Math.abs(d), opacity: Math.abs(d) > 2 ? 0 : 1 }} aria-label={c.title}>
            <Icon name={ICON[c.icon]} size={44} />
            <h3>{c.title}</h3><span>{c.subtitle}</span><p>{c.description}</p>
          </button>
        )
      })}
    </div>
  )
}
