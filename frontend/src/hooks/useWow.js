import { useEffect } from 'react'

const ANIMATIONS = [
  'fadeInUp',
  'fadeInDown',
  'fadeInRight',
  'fadeInLeft',
  'fadeIn',
  'zoomIn',
  'scaleIn',
]

/**
 * Small React replacement for wow.js: reveals elements with the `wow`
 * class (using animate.css animations already bundled with the template)
 * as they enter the viewport. Re-runs when `key` changes (route change).
 */
export default function useWow(key) {
  useEffect(() => {
    const els = Array.from(document.querySelectorAll('.wow:not(.animated)'))

    if (!('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('animated'))
      return
    }

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return
          const el = entry.target
          const anim = ANIMATIONS.find((a) => el.classList.contains(a)) || 'fadeInUp'
          el.style.animationDelay = el.dataset.wowDelay || '0s'
          el.classList.add('animated', anim)
          io.unobserve(el)
        })
      },
      { threshold: 0.12 },
    )

    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [key])
}
