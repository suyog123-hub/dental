import { useEffect } from 'react'

/**
 * Adds a subtle 3D tilt that follows the pointer to every element
 * matching `selector`. Re-runs when `key` changes (route change).
 */
export default function useTilt(key, selector = '.tilt', max = 7) {
  useEffect(() => {
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return undefined

    const els = Array.from(document.querySelectorAll(selector))
    const cleanups = els.map((el) => {
      el.style.transformStyle = 'preserve-3d'

      const move = (e) => {
        const r = el.getBoundingClientRect()
        const px = (e.clientX - r.left) / r.width - 0.5
        const py = (e.clientY - r.top) / r.height - 0.5
        el.style.transform = `perspective(900px) rotateX(${(-py * max).toFixed(2)}deg) rotateY(${(px * max).toFixed(2)}deg) translateY(-4px)`
      }
      const leave = () => {
        el.style.transform = ''
      }

      el.addEventListener('pointermove', move)
      el.addEventListener('pointerleave', leave)
      return () => {
        el.removeEventListener('pointermove', move)
        el.removeEventListener('pointerleave', leave)
        el.style.transform = ''
      }
    })

    return () => cleanups.forEach((cleanup) => cleanup())
  }, [key, selector, max])
}
