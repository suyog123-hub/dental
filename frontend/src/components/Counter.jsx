import { useEffect, useRef, useState } from 'react'

export default function Counter({ to, speed = 3000 }) {
  const ref = useRef(null)
  const [value, setValue] = useState(0)

  useEffect(() => {
    const el = ref.current
    if (!el) return undefined
    let raf
    let start
    let done = false

    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting || done) return
        done = true
        io.disconnect()
        const step = (t) => {
          if (!start) start = t
          const progress = Math.min((t - start) / speed, 1)
          setValue(Math.floor(progress * to))
          if (progress < 1) raf = requestAnimationFrame(step)
        }
        raf = requestAnimationFrame(step)
      },
      { threshold: 0.3 },
    )

    io.observe(el)
    return () => {
      io.disconnect()
      cancelAnimationFrame(raf)
    }
  }, [to, speed])

  return <span ref={ref}>{value}</span>
}
