// Draws each hero card onto a canvas, used as a Three.js texture.
const W = 512, H = 704, GOLD = '#C5A66A', CHAMP = '#D6BD8B', IVORY = '#F5F1E8'
const SERIF = '"Cormorant Garamond", Georgia, serif', SANS = 'Inter, system-ui, sans-serif'

function rr(x, px, py, w, h, r) {
  x.beginPath(); x.moveTo(px + r, py); x.arcTo(px + w, py, px + w, py + h, r); x.arcTo(px + w, py + h, px, py + h, r)
  x.arcTo(px, py + h, px, py, r); x.arcTo(px, py, px + w, py, r); x.closePath()
}
function wrap(x, text, cx, y, maxW, lh) {
  const words = text.split(' '); let line = ''
  for (const w of words) {
    const t = line ? line + ' ' + w : w
    if (x.measureText(t).width > maxW && line) { x.fillText(line, cx, y); y += lh; line = w } else line = t
  }
  x.fillText(line, cx, y); return y + lh
}
const ICONS = {
  doc(x, cx, cy) { x.beginPath(); x.moveTo(cx - 34, cy - 50); x.lineTo(cx + 14, cy - 50); x.lineTo(cx + 36, cy - 28); x.lineTo(cx + 36, cy + 50); x.lineTo(cx - 34, cy + 50); x.closePath(); x.moveTo(cx + 14, cy - 50); x.lineTo(cx + 14, cy - 28); x.lineTo(cx + 36, cy - 28)
    for (const dy of [-6, 12, 30]) { x.moveTo(cx - 18, cy + dy); x.lineTo(cx + 20, cy + dy) } x.stroke() },
  building(x, cx, cy) { x.beginPath(); x.moveTo(cx - 52, cy - 14); x.lineTo(cx, cy - 50); x.lineTo(cx + 52, cy - 14); x.closePath()
    for (const dx of [-36, -12, 12, 36]) { x.moveTo(cx + dx, cy - 6); x.lineTo(cx + dx, cy + 34) }
    x.moveTo(cx - 54, cy + 44); x.lineTo(cx + 54, cy + 44); x.moveTo(cx - 48, cy + 36); x.lineTo(cx + 48, cy + 36); x.stroke() },
  emblem(x, cx, cy) { x.beginPath(); x.arc(cx, cy, 56, 0, 7); x.stroke(); x.beginPath(); x.arc(cx, cy, 44, 0, 7); x.stroke()
    x.beginPath(); for (let i = 0; i < 24; i++) { const a = i * Math.PI / 12; x.moveTo(cx + Math.cos(a) * 8, cy + Math.sin(a) * 8); x.lineTo(cx + Math.cos(a) * 44, cy + Math.sin(a) * 44) }
    x.lineWidth = 2; x.stroke(); x.beginPath(); x.arc(cx, cy, 8, 0, 7); x.stroke() },
  timeline(x, cx, cy) { x.beginPath(); x.moveTo(cx - 30, cy - 44); x.lineTo(cx - 30, cy + 44); x.stroke()
    for (const [dy, f] of [[-40, 1], [0, 1], [40, 0]]) { x.beginPath(); x.arc(cx - 30, cy + dy, 9, 0, 7); x.fillStyle = f ? GOLD : '#17283B'; x.fill(); x.stroke()
      x.beginPath(); x.moveTo(cx - 8, cy + dy); x.lineTo(cx + 40, cy + dy); x.stroke() } },
  verified(x, cx, cy) { ICONS.doc(x, cx - 8, cy - 4); x.beginPath(); x.arc(cx + 34, cy + 34, 22, 0, 7); x.fillStyle = '#17283B'; x.fill(); x.stroke()
    x.beginPath(); x.moveTo(cx + 24, cy + 34); x.lineTo(cx + 31, cy + 41); x.lineTo(cx + 44, cy + 26); x.stroke() },
}

export function drawCardTexture(card, featured) {
  const c = document.createElement('canvas'); c.width = W; c.height = H; const x = c.getContext('2d')
  rr(x, 4, 4, W - 8, H - 8, 16)
  const g = x.createLinearGradient(0, 0, 0, H); g.addColorStop(0, 'rgba(36,56,79,.95)'); g.addColorStop(1, 'rgba(16,29,44,.97)')
  x.fillStyle = g; x.fill(); x.lineWidth = 2; x.strokeStyle = featured ? 'rgba(214,189,139,.6)' : 'rgba(214,189,139,.28)'; x.stroke()
  const sheen = x.createLinearGradient(0, 0, W, H * .5); sheen.addColorStop(0, 'rgba(255,255,255,.07)'); sheen.addColorStop(.5, 'rgba(255,255,255,0)')
  rr(x, 4, 4, W - 8, H - 8, 16); x.fillStyle = sheen; x.fill()
  // icon medallion
  x.strokeStyle = 'rgba(214,189,139,.35)'; x.lineWidth = 1.5; x.beginPath(); x.arc(W / 2, 200, 104, 0, 7); x.stroke()
  x.strokeStyle = CHAMP; x.lineWidth = 4; x.lineJoin = 'round'; x.lineCap = 'round'; ICONS[card.icon](x, W / 2, 200)
  x.textAlign = 'center'; x.fillStyle = IVORY; x.font = `600 ${featured ? 50 : 46}px ${SERIF}`
  let y = wrap(x, card.title, W / 2, 392, W - 90, 50)
  x.fillStyle = CHAMP; x.font = `600 ${featured ? 21 : 19}px ${SANS}`; y = wrap(x, card.subtitle, W / 2, y + 6, W - 80, 28)
  x.strokeStyle = GOLD; x.lineWidth = 1.5; x.beginPath(); x.moveTo(W / 2 - 28, y + 6); x.lineTo(W / 2 + 28, y + 6); x.stroke()
  x.fillStyle = 'rgba(245,241,232,.78)'; x.font = `400 22px ${SANS}`; wrap(x, card.description, W / 2, y + 48, W - 100, 32)
  return c
}
export function drawEdgeTexture() {
  const c = document.createElement('canvas'); c.width = W; c.height = H; const x = c.getContext('2d')
  x.shadowColor = 'rgba(214,189,139,.95)'; x.shadowBlur = 22; x.strokeStyle = CHAMP; x.lineWidth = 4
  rr(x, 14, 14, W - 28, H - 28, 16); x.stroke(); x.stroke(); return c
}
export function drawGlowTexture() {
  const c = document.createElement('canvas'); c.width = c.height = 256; const x = c.getContext('2d')
  const g = x.createRadialGradient(128, 128, 0, 128, 128, 128); g.addColorStop(0, 'rgba(0,0,0,.55)'); g.addColorStop(1, 'rgba(0,0,0,0)')
  x.fillStyle = g; x.fillRect(0, 0, 256, 256); return c
}
