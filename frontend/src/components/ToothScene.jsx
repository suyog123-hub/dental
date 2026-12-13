import { useRef } from 'react'

const TOOTH_PATH =
  'M100 18 C64 18 34 40 30 78 C27 104 38 122 46 144 C52 161 54 182 64 186 C76 190 82 170 90 152 C94 144 106 144 110 152 C118 170 124 190 136 186 C146 182 148 161 154 144 C162 122 173 104 170 78 C166 40 136 18 100 18 Z'

const chips = [
  { cls: 'chip-1', icon: 'icofont-tooth' },
  { cls: 'chip-2', icon: 'icofont-shield-alt' },
  { cls: 'chip-3', icon: 'icofont-ui-calendar' },
]

/**
 * Decorative 3D tooth scene used in the hero: a parallax-tilting tooth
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
      <div className="tooth-float">
        <div className="tooth-tilt">
          <svg className="tooth-svg" viewBox="0 0 200 210" fill="none">
            <defs>
              <linearGradient
                id="toothBody"
                x1="60"
                y1="20"
                x2="150"
                y2="200"
                gradientUnits="userSpaceOnUse"
              >
                <stop offset="0" stopColor="#ffffff" />
                <stop offset="0.55" stopColor="#f2f9ff" />
                <stop offset="1" stopColor="#d9ecff" />
              </linearGradient>
              <linearGradient
                id="toothShine"
                x1="0"
                y1="0"
                x2="70"
                y2="0"
                gradientUnits="userSpaceOnUse"
              >
                <stop offset="0" stopColor="#ffffff" stopOpacity="0" />
                <stop offset="0.5" stopColor="#ffffff" stopOpacity="0.95" />
                <stop offset="1" stopColor="#ffffff" stopOpacity="0" />
              </linearGradient>
              <radialGradient id="toothShadow" cx="0.5" cy="0.5" r="0.5">
                <stop offset="0" stopColor="#4a7cd2" stopOpacity="0.28" />
                <stop offset="1" stopColor="#4a7cd2" stopOpacity="0" />
              </radialGradient>
              <clipPath id="toothClip">
                <path d={TOOTH_PATH} />
              </clipPath>
            </defs>

            <ellipse cx="100" cy="199" rx="58" ry="9" fill="url(#toothShadow)" />

            <path d={TOOTH_PATH} fill="url(#toothBody)" stroke="#cfe4fb" strokeWidth="2" />

            <g clipPath="url(#toothClip)">
              <g transform="rotate(18 100 100)">
                <rect
                  className="tooth-shine"
                  x="-60"
                  y="-60"
                  width="46"
                  height="330"
                  fill="url(#toothShine)"
                />
              </g>
            </g>

            <path
              d="M62 52 C52 68 50 84 54 100"
              stroke="#ffffff"
              strokeWidth="8"
              strokeLinecap="round"
              opacity="0.9"
            />
          </svg>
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
