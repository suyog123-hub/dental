import { useRef } from 'react'

const chips = [
  { cls: 'chip-1', icon: 'icofont-tooth' },
  { cls: 'chip-2', icon: 'icofont-shield-alt' },
  { cls: 'chip-3', icon: 'icofont-ui-calendar' },
]

/**
 * Decorative 3D scene used in the hero: a parallax-tilting dental chair
 * with a soft glow, an orbit disc, a rotating ring, a shine sweep,
 * twinkles and floating glass badges with dental icons.
 */
export default function ToothScene() {
  const sceneRef = useRef(null)

  const onPointerMove = (e) => {
    const el = sceneRef.current
    if (!el) return
    const r = el.getBoundingClientRect()
    el.style.setProperty('--px', ((e.clientX - r.left) / r.width - 0.5).toFixed(3))
    el.style.setProperty('--py', ((e.clientY - r.top) / r.height - 0.5).toFixed(3))
  }

  const onPointerLeave = () => {
    const el = sceneRef.current
    if (!el) return
    el.style.setProperty('--px', 0)
    el.style.setProperty('--py', 0)
  }

  return (
    <div
      ref={sceneRef}
      className="tooth-scene wow fadeIn"
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
      aria-hidden="true"
    >
      <div className="tooth-glow" />
      <div className="tooth-disc" />
      <div className="tooth-ring" />
      <div className="tooth-float tooth-media">
        <div className="tooth-tilt">
          <div className="tooth-media-frame">
            <img src="/images/3d/dental-chair.jpeg" alt="" loading="lazy" />
            <span className="tooth-media-shine" />
          </div>
        </div>
      </div>
      <span className="tooth-sparkle sp1">&#10022;</span>
      <span className="tooth-sparkle sp2">&#10022;</span>
      <span className="tooth-sparkle sp3">&#10022;</span>
      {chips.map((chip) => (
        <div className={`tooth-chip ${chip.cls}`} key={chip.cls}>
          <div className="tooth-chip-inner">
            <i className={chip.icon} />
          </div>
        </div>
      ))}
    </div>
  )
}
