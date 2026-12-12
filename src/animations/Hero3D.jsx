import { useEffect, useRef } from 'react'
import * as THREE from 'three'
import { HERO_CARDS } from './heroCards.js'
import { drawCardTexture, drawEdgeTexture, drawGlowTexture } from './cardTextures.js'
import './Hero3D.css'

const CW = 2.4, CH = 3.3
const clamp = (v, a, b) => Math.min(b, Math.max(a, v))
const easeOut = (t) => 1 - Math.pow(1 - t, 3)

export default function Hero3D({ index, onIndexChange, onFail }) {
  const mountRef = useRef(null)
  const api = useRef({ target: index, cb: onIndexChange, wake: () => {} })
  api.current.cb = onIndexChange
  useEffect(() => { api.current.target = index; api.current.wake() }, [index])

  useEffect(() => {
    const mount = mountRef.current
    const A = api.current
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let renderer
    try { renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' }) }
    catch { onFail?.(); return }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75))
    const canvas = renderer.domElement
    canvas.tabIndex = 0; canvas.setAttribute('role', 'img')
    canvas.setAttribute('aria-label', 'Interactive carousel of petition services. Use arrow keys, swipe or drag to browse.')
    mount.appendChild(canvas)

    const scene = new THREE.Scene()
    scene.fog = new THREE.Fog(0x101d2c, 10, 26)
    const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 60)
    const disposables = []
    const track = (o) => { disposables.push(o); return o }

    // Atmosphere: warm light, faint colonnade, floor shadow, drifting gold dust
    scene.add(new THREE.AmbientLight(0x8fa3bd, 0.7))
    const warm = new THREE.PointLight(0xd6bd8b, 90, 40); warm.position.set(0, 3.5, -2); scene.add(warm)
    const colGeo = track(new THREE.BoxGeometry(0.55, 11, 0.55)), colMat = track(new THREE.MeshStandardMaterial({ color: 0x1b2e44, roughness: 0.85 }))
    for (let i = -4; i <= 4; i++) { const m = new THREE.Mesh(colGeo, colMat); m.position.set(i * 3.4, 0.5, -9); scene.add(m) }
    const floorTex = track(new THREE.CanvasTexture(drawGlowTexture()))
    const shadow = new THREE.Mesh(track(new THREE.PlaneGeometry(9, 2.2)), track(new THREE.MeshBasicMaterial({ map: floorTex, transparent: true, depthWrite: false })))
    shadow.rotation.x = -Math.PI / 2; shadow.position.set(0, -2.15, -0.5); scene.add(shadow)
    const N = 110, pArr = new Float32Array(N * 3)
    for (let i = 0; i < N; i++) { pArr[i * 3] = (Math.random() - .5) * 20; pArr[i * 3 + 1] = (Math.random() - .5) * 9; pArr[i * 3 + 2] = -7 + Math.random() * 8 }
    const pGeo = track(new THREE.BufferGeometry()); pGeo.setAttribute('position', new THREE.BufferAttribute(pArr, 3))
    const dust = new THREE.Points(pGeo, track(new THREE.PointsMaterial({ color: 0xd6bd8b, size: 0.045, transparent: true, opacity: 0.5, depthWrite: false })))
    scene.add(dust)

    // Cards (textures are drawn once fonts are ready)
    const planeGeo = track(new THREE.PlaneGeometry(CW, CH))
    const cards = HERO_CARDS.map(() => {
      const group = new THREE.Group(); group.visible = false
      const face = new THREE.Mesh(planeGeo, track(new THREE.MeshBasicMaterial({ transparent: true })))
      const edge = new THREE.Mesh(planeGeo, track(new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending })))
      edge.scale.setScalar(1.03); edge.position.z = -0.01
      group.add(edge, face); scene.add(group); return { group, face, edge }
    })
    let disposed = false, texturesReady = false
    const maxAniso = Math.min(renderer.capabilities.getMaxAnisotropy(), 8)
    Promise.all([document.fonts?.load('600 40px "Cormorant Garamond"'), document.fonts?.load('500 20px Inter')].filter(Boolean))
      .catch(() => {}).then(() => {
        if (disposed) return
        const edgeTex = track(new THREE.CanvasTexture(drawEdgeTexture())); edgeTex.colorSpace = THREE.SRGBColorSpace
        cards.forEach((c, i) => {
          const t = track(new THREE.CanvasTexture(drawCardTexture(HERO_CARDS[i], i === 2))); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = maxAniso
          c.face.material.map = t; c.face.material.needsUpdate = true
          c.edge.material.map = edgeTex; c.edge.material.needsUpdate = true; c.group.visible = true
        })
        texturesReady = true; T0 = performance.now(); wake()
      })

    // State
    let pos = A.target, prog = reduce ? 1 : 0, spread = 1, T0 = performance.now(), last = T0
    const mouse = { x: 0, y: 0 }, cam = { x: 0, y: 0 }
    let raf = 0, inView = true, tabVisible = !document.hidden

    function layout(t) {
      cards.forEach((c, i) => {
        const d = i - pos, de = d * prog, ad = Math.abs(de), s = Math.sign(de)
        const x = (ad <= 1 ? de * 2.05 : s * (2.05 + (ad - 1) * 1.4)) * spread
        c.group.position.set(x, (reduce ? 0 : Math.sin(t * 0.0009 + i * 1.3) * 0.07) - (1 - prog) * 0.7, -ad * 1.05 - (1 - prog) * 3)
        c.group.rotation.y = -clamp(de, -2, 2) * 0.4
        c.group.scale.setScalar(1.12 - Math.min(ad, 2) * 0.14)
        const b = 1 - Math.min(ad, 2) * 0.3
        c.face.material.color.setScalar(b)
        c.face.material.opacity = prog * (1 - Math.max(0, ad - 2) * 0.6)
        c.edge.material.opacity = clamp(1 - ad * 1.6, 0, 1) * prog * (reduce ? 0.8 : 0.65 + 0.2 * Math.sin(t * 0.002))
      })
    }
    function frame(now) {
      raf = 0
      const dt = Math.min(now - last, 50); last = now
      if (prog < 1) prog = Math.min(1, easeOut(Math.min(1, (now - T0) / 1500)))
      pos = reduce ? A.target : pos + (A.target - pos) * (1 - Math.pow(0.001, dt / 1000))
      if (Math.abs(A.target - pos) < 0.001) pos = A.target
      cam.x += (mouse.x * 0.55 - cam.x) * 0.05; cam.y += (mouse.y * 0.25 - cam.y) * 0.05
      camera.position.x = cam.x; camera.position.y = 0.25 + cam.y; camera.lookAt(0, 0, 0)
      dust.rotation.y = now * 0.00003
      layout(now); renderer.render(scene, camera)
      if (alive()) raf = requestAnimationFrame(frame)
    }
    // Idle rule: with reduced motion, only render while something is changing.
    const animating = () => prog < 1 || Math.abs(A.target - pos) > 0.001 || Math.abs(mouse.x * 0.55 - cam.x) > 0.002 || Math.abs(mouse.y * 0.25 - cam.y) > 0.002
    const alive = () => texturesReady && inView && tabVisible && (!reduce || animating())
    function wake() { if (!raf && alive()) { last = performance.now(); raf = requestAnimationFrame(frame) } }
    A.wake = wake

    function resize() {
      const w = mount.clientWidth, h = mount.clientHeight; if (!w || !h) return
      renderer.setSize(w, h, false); canvas.style.width = '100%'; canvas.style.height = '100%'
      const a = w / h; camera.aspect = a; camera.position.z = a < 0.75 ? 12.5 : a < 1.2 ? 10.5 : 9
      spread = a < 0.75 ? 0.5 : a < 1.2 ? 0.72 : 1; camera.updateProjectionMatrix()
      if (texturesReady) { layout(performance.now()); renderer.render(scene, camera) }
      wake()
    }
    const ro = new ResizeObserver(resize); ro.observe(mount); resize()
    const io = new IntersectionObserver(([e]) => { inView = e.isIntersecting; wake() }); io.observe(mount)
    const onVis = () => { tabVisible = !document.hidden; wake() }; document.addEventListener('visibilitychange', onVis)

    // Interaction: drag / swipe, tap a card, mouse parallax, arrow keys
    const ray = new THREE.Raycaster(), ndc = new THREE.Vector2(); let drag = null
    const setIdx = (v) => { const i = clamp(Math.round(v), 0, HERO_CARDS.length - 1); A.target = i; A.cb?.(i); wake() }
    const onDown = (e) => { drag = { x: e.clientX, start: A.target, moved: 0 }; canvas.setPointerCapture?.(e.pointerId) }
    const onMove = (e) => {
      const r = canvas.getBoundingClientRect()
      if (drag) { const dx = e.clientX - drag.x; drag.moved = Math.max(drag.moved, Math.abs(dx))
        A.target = clamp(drag.start - dx / (r.width / 4.5), 0, HERO_CARDS.length - 1) }
      else if (!reduce && e.pointerType === 'mouse') { mouse.x = ((e.clientX - r.left) / r.width - .5) * 2; mouse.y = -((e.clientY - r.top) / r.height - .5) * 2 }
      wake()
    }
    const onUp = (e) => {
      if (!drag) return
      if (drag.moved < 6) { const r = canvas.getBoundingClientRect(); ndc.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1)
        ray.setFromCamera(ndc, camera); const hit = ray.intersectObjects(cards.map(c => c.face))[0]
        if (hit) { setIdx(cards.findIndex(c => c.face === hit.object)); drag = null; return } }
      drag = null; setIdx(A.target)
    }
    const onLeave = () => { mouse.x = 0; mouse.y = 0; wake() }
    const onKey = (e) => { if (e.key === 'ArrowRight') { setIdx(A.target + 1); e.preventDefault() } if (e.key === 'ArrowLeft') { setIdx(A.target - 1); e.preventDefault() } }
    canvas.addEventListener('pointerdown', onDown); canvas.addEventListener('pointermove', onMove); canvas.addEventListener('pointerup', onUp)
    canvas.addEventListener('pointercancel', onUp); canvas.addEventListener('pointerleave', onLeave); canvas.addEventListener('keydown', onKey)

    return () => {
      disposed = true; cancelAnimationFrame(raf); raf = 0; A.wake = () => {}
      ro.disconnect(); io.disconnect(); document.removeEventListener('visibilitychange', onVis)
      canvas.removeEventListener('pointerdown', onDown); canvas.removeEventListener('pointermove', onMove); canvas.removeEventListener('pointerup', onUp)
      canvas.removeEventListener('pointercancel', onUp); canvas.removeEventListener('pointerleave', onLeave); canvas.removeEventListener('keydown', onKey)
      disposables.forEach(d => d.dispose()); renderer.dispose(); renderer.forceContextLoss(); canvas.remove()
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return <div className="hero3d" ref={mountRef} />
}
