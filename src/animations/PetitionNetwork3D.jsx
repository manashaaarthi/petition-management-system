
import { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'

export default function PetitionNetwork3D() {
  const mountRef = useRef(null)
  const [fallback, setFallback] = useState(false)

  useEffect(() => {
    const container = mountRef.current
    if (!container) return

    let renderer
    let animationFrame
    let resizeObserver

    const scene = new THREE.Scene()

    const camera = new THREE.PerspectiveCamera(
      38,
      1,
      0.1,
      100
    )

    camera.position.set(0, 0, 7)

    try {
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: true
      })
    } catch {
      setFallback(true)
      return
    }

    renderer.setPixelRatio(
      Math.min(window.devicePixelRatio, 1.8)
    )

    renderer.outputColorSpace = THREE.SRGBColorSpace
    renderer.toneMapping = THREE.ACESFilmicToneMapping
    renderer.toneMappingExposure = 1.15

    renderer.setClearColor(0x000000, 0)

    renderer.domElement.className = 'petition-3d-canvas'
    container.appendChild(renderer.domElement)

    // LIGHTING

    const ambient = new THREE.AmbientLight(
      0xffffff,
      2
    )
    scene.add(ambient)

    const goldLight = new THREE.PointLight(
      0xd6b779,
      30,
      12
    )
    goldLight.position.set(3, 3, 4)
    scene.add(goldLight)

    const blueLight = new THREE.PointLight(
      0x4e91b8,
      20,
      10
    )
    blueLight.position.set(-3, -2, 3)
    scene.add(blueLight)

    // MAIN FLOATING DOCUMENT

    const documentGroup = new THREE.Group()
    scene.add(documentGroup)

    const navyMaterial = new THREE.MeshPhysicalMaterial({
      color: 0x172a40,
      metalness: 0.35,
      roughness: 0.28,
      clearcoat: 0.8,
      clearcoatRoughness: 0.2
    })

    const documentBody = new THREE.Mesh(
      new THREE.BoxGeometry(2.15, 2.85, 0.13),
      navyMaterial
    )

    documentGroup.add(documentBody)

    // GOLD DOCUMENT FRAME

    const edges = new THREE.EdgesGeometry(
      documentBody.geometry
    )

    const frame = new THREE.LineSegments(
      edges,
      new THREE.LineBasicMaterial({
        color: 0xd7bd88,
        transparent: true,
        opacity: 0.8
      })
    )

    frame.position.z = 0.075
    documentGroup.add(frame)

    // DOCUMENT HEADER

    const goldMaterial = new THREE.MeshStandardMaterial({
      color: 0xcbb17d,
      metalness: 0.65,
      roughness: 0.3
    })

    function addBar(x, y, width, height, color, z = 0.09) {
      const mesh = new THREE.Mesh(
        new THREE.BoxGeometry(width, height, 0.025),
        color
      )

      mesh.position.set(x, y, z)
      documentGroup.add(mesh)

      return mesh
    }

    addBar(0, 1.05, 1.55, 0.055, goldMaterial)

    // DOCUMENT EMBLEM

    const emblem = new THREE.Mesh(
      new THREE.CircleGeometry(0.16, 48),
      goldMaterial
    )

    emblem.position.set(-0.72, 0.72, 0.105)
    documentGroup.add(emblem)

    const emblemInner = new THREE.Mesh(
      new THREE.CircleGeometry(0.085, 32),
      new THREE.MeshBasicMaterial({
        color: 0x172a40
      })
    )

    emblemInner.position.set(-0.72, 0.72, 0.12)
    documentGroup.add(emblemInner)

    // DOCUMENT TITLE LINES

    const textMaterial = new THREE.MeshStandardMaterial({
      color: 0xe5dfd2,
      roughness: 0.6
    })

    addBar(0.12, 0.72, 1.15, 0.045, textMaterial)
    addBar(-0.08, 0.56, 0.75, 0.035, textMaterial)

    // DOCUMENT CONTENT LINES

    const mutedMaterial = new THREE.MeshStandardMaterial({
      color: 0x8090a1
    })

    const lineWidths = [
      1.55, 1.35, 1.48, 0.95,
      1.55, 1.25, 1.45, 1.05
    ]

    lineWidths.forEach((width, index) => {
      addBar(
        -0.05,
        0.12 - index * 0.19,
        width,
        0.025,
        mutedMaterial
      )
    })

    // APPROVAL STATUS

    const statusMaterial = new THREE.MeshStandardMaterial({
      color: 0x345b50,
      metalness: 0.15,
      roughness: 0.5
    })

    const status = new THREE.Mesh(
      new THREE.BoxGeometry(1.05, 0.27, 0.04),
      statusMaterial
    )

    status.position.set(-0.35, -1.12, 0.12)
    documentGroup.add(status)

    const statusDot = new THREE.Mesh(
      new THREE.SphereGeometry(0.055, 20, 20),
      new THREE.MeshBasicMaterial({
        color: 0x9ed6a7
      })
    )

    statusDot.position.set(-0.72, -1.12, 0.16)
    documentGroup.add(statusDot)

    // ORBITAL RINGS

    const orbitGroup = new THREE.Group()
    scene.add(orbitGroup)

    const ringMaterial = new THREE.MeshBasicMaterial({
      color: 0xcbb17d,
      transparent: true,
      opacity: 0.55
    })

    const ring1 = new THREE.Mesh(
      new THREE.TorusGeometry(2.05, 0.009, 8, 160),
      ringMaterial
    )

    ring1.rotation.x = 1.1
    ring1.rotation.y = 0.25

    orbitGroup.add(ring1)

    const ring2 = new THREE.Mesh(
      new THREE.TorusGeometry(2.3, 0.006, 8, 160),
      new THREE.MeshBasicMaterial({
        color: 0x6e91a8,
        transparent: true,
        opacity: 0.4
      })
    )

    ring2.rotation.x = 1.45
    ring2.rotation.y = -0.4

    orbitGroup.add(ring2)

    // CONNECTED DEPARTMENT NODES

    const nodePositions = [
      new THREE.Vector3(-1.8, 1.05, 0.25),
      new THREE.Vector3(1.8, 0.75, 0.25),
      new THREE.Vector3(1.55, -1.25, 0.25)
    ]

    const nodeColors = [
      0xd6bd8b,
      0x78b6c4,
      0x9dc99c
    ]

    const nodes = []

    nodePositions.forEach((position, index) => {
      const nodeGroup = new THREE.Group()
      nodeGroup.position.copy(position)

      const sphere = new THREE.Mesh(
        new THREE.SphereGeometry(0.13, 32, 32),
        new THREE.MeshStandardMaterial({
          color: nodeColors[index],
          emissive: nodeColors[index],
          emissiveIntensity: 0.5,
          metalness: 0.5,
          roughness: 0.25
        })
      )

      nodeGroup.add(sphere)

      const glow = new THREE.Mesh(
        new THREE.SphereGeometry(0.23, 24, 24),
        new THREE.MeshBasicMaterial({
          color: nodeColors[index],
          transparent: true,
          opacity: 0.09
        })
      )

      nodeGroup.add(glow)
      scene.add(nodeGroup)
      nodes.push(nodeGroup)

      const points = [
        new THREE.Vector3(0, 0, 0),
        position.clone().multiplyScalar(0.55)
      ]

      const line = new THREE.Line(
        new THREE.BufferGeometry().setFromPoints(points),
        new THREE.LineBasicMaterial({
          color: nodeColors[index],
          transparent: true,
          opacity: 0.55
        })
      )

      scene.add(line)
    })

    // BACKGROUND PARTICLES

    const particleCount = 180
    const particlePositions = new Float32Array(
      particleCount * 3
    )

    for (let i = 0; i < particleCount; i++) {
      particlePositions[i * 3] = (Math.random() - 0.5) * 8
      particlePositions[i * 3 + 1] = (Math.random() - 0.5) * 7
      particlePositions[i * 3 + 2] = (Math.random() - 0.5) * 2
    }

    const particleGeometry = new THREE.BufferGeometry()

    particleGeometry.setAttribute(
      'position',
      new THREE.BufferAttribute(particlePositions, 3)
    )

    const particles = new THREE.Points(
      particleGeometry,
      new THREE.PointsMaterial({
        color: 0xd7bd88,
        size: 0.025,
        transparent: true,
        opacity: 0.7
      })
    )

    scene.add(particles)

    // RESPONSIVE SIZE

    function resize() {
      const width = container.clientWidth
      const height = container.clientHeight

      if (!width || !height) return

      camera.aspect = width / height
      camera.updateProjectionMatrix()

      renderer.setSize(width, height)
    }

    resizeObserver = new ResizeObserver(resize)
    resizeObserver.observe(container)

    // ANIMATION

    const clock = new THREE.Clock()

    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches

    function animate() {
      const elapsed = clock.getElapsedTime()

      documentGroup.rotation.y =
        -0.16 + Math.sin(elapsed * 0.45) * 0.10

      documentGroup.rotation.x =
        Math.sin(elapsed * 0.35) * 0.045

      documentGroup.position.y =
        Math.sin(elapsed * 0.8) * 0.10

      orbitGroup.rotation.z = elapsed * 0.08
      ring1.rotation.z = elapsed * 0.09
      ring2.rotation.z = -elapsed * 0.06

      nodes.forEach((node, index) => {
        node.position.y =
          nodePositions[index].y +
          Math.sin(elapsed * 1.1 + index) * 0.08
      })

      particles.rotation.y = elapsed * 0.015
      particles.rotation.z = elapsed * 0.008

      renderer.render(scene, camera)

      if (!reducedMotion) {
        animationFrame = requestAnimationFrame(animate)
      }
    }

    animate()

    // CLEANUP

    return () => {
      cancelAnimationFrame(animationFrame)

      if (resizeObserver) {
        resizeObserver.disconnect()
      }

      scene.traverse((object) => {
        if (object.geometry) object.geometry.dispose()

        if (object.material) {
          const materials = Array.isArray(object.material)
            ? object.material
            : [object.material]

          materials.forEach(material => material.dispose())
        }
      })

      renderer.dispose()

      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement)
      }
    }

  }, [])

  return (
    <div className="petition-network-wrapper">

      <div
        ref={mountRef}
        className="petition-3d-scene"
      />

      {fallback && (
        <div className="petition-3d-fallback">
          <span>PUBLIC SERVICE NETWORK</span>
          <h3>Every Petition. Every Step. Accountable.</h3>
        </div>
      )}

      <div className="petition-visual-caption">
        <span>CONNECTED GOVERNANCE</span>
        <h3>One Petition.<br />Every Step Accounted For.</h3>
        <p>Citizen · Department · Officer</p>
      </div>

    </div>
  )
}
