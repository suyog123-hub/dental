import { useEffect, useRef } from 'react'

const MIN_ZOOM = 0.6
const MAX_ZOOM = 2.6
const MAX_PITCH = 80
const HOME = { x: -6, y: 26, zoom: 1 }

const clamp = (v, min, max) => Math.min(max, Math.max(min, v))

/**
 * Decorative 3D scene used in the hero. The dental chair cutout behaves
 * like a 3D viewer: drag to orbit it freely (with inertia), scroll to zoom,
 * right-drag / shift-drag to pan and double-click to reset.
 */
export default function ToothScene() {
  const sceneRef = useRef(null)
  const tiltRef = useRef(null)

  useEffect(() => {
    const scene = sceneRef.current
    const tilt = tiltRef.current
    if (!scene || !tilt) return undefined

    const state = {
      x: HOME.x,
      y: HOME.y,
      tx: HOME.x,
      ty: HOME.y,
      zoom: HOME.zoom,
      tZoom: HOME.zoom,
      px: 0,
      py: 0,
      tpx: 0,
      tpy: 0,
      vx: 0,
      vy: 0,
      drag: null,
      idle: 0,
      raf: 0,
    }

    const render = () => {
      // inertia keeps the chair spinning after the drag is released
      if (!state.drag && (Math.abs(state.vx) > 0.01 || Math.abs(state.vy) > 0.01)) {
        state.ty += state.vy
        state.tx = clamp(state.tx + state.vx, -MAX_PITCH, MAX_PITCH)
        state.vx *= 0.94
        state.vy *= 0.94
      }
      // slow auto-rotate when nobody is interacting, like the viewer's autospin
      if (!state.drag && state.idle > 120) state.ty += 0.08
      state.idle += 1

      state.x += (state.tx - state.x) * 0.16
      state.y += (state.ty - state.y) * 0.16
      state.zoom += (state.tZoom - state.zoom) * 0.16
      state.px += (state.tpx - state.px) * 0.16
      state.py += (state.tpy - state.py) * 0.16

      tilt.style.transform =
        `translate3d(${state.px.toFixed(1)}px, ${state.py.toFixed(1)}px, 0) ` +
        `rotateX(${state.x.toFixed(2)}deg) rotateY(${state.y.toFixed(2)}deg) ` +
        `scale(${state.zoom.toFixed(3)})`

      state.raf = requestAnimationFrame(render)
    }
    state.raf = requestAnimationFrame(render)

    const onPointerDown = (e) => {
      if (e.pointerType === 'mouse' && e.button !== 0 && e.button !== 2) return
      state.drag = { x: e.clientX, y: e.clientY, pan: e.button === 2 || e.shiftKey }
      state.vx = 0
      state.vy = 0
      state.idle = 0
      scene.classList.add('is-dragging')
      scene.setPointerCapture?.(e.pointerId)
    }

    const onPointerMove = (e) => {
      if (!state.drag) return
      const dx = e.clientX - state.drag.x
      const dy = e.clientY - state.drag.y
      state.drag.x = e.clientX
      state.drag.y = e.clientY
      state.idle = 0
      if (state.drag.pan) {
        state.tpx += dx
        state.tpy += dy
      } else {
        state.ty += dx * 0.55
        state.tx = clamp(state.tx - dy * 0.45, -MAX_PITCH, MAX_PITCH)
        state.vy = dx * 0.55
        state.vx = -dy * 0.45
      }
    }

    const endDrag = () => {
      if (!state.drag) return
      state.drag = null
      scene.classList.remove('is-dragging')
    }

    const onWheel = (e) => {
      e.preventDefault()
      state.idle = 0
      const factor = Math.exp(-e.deltaY * 0.0015)
      state.tZoom = clamp(state.tZoom * factor, MIN_ZOOM, MAX_ZOOM)
    }

    const onDoubleClick = () => {
      state.tx = HOME.x
      state.ty = HOME.y
      state.tZoom = HOME.zoom
      state.tpx = 0
      state.tpy = 0
      state.vx = 0
      state.vy = 0
    }

    const onContextMenu = (e) => e.preventDefault()

    scene.addEventListener('pointerdown', onPointerDown)
    scene.addEventListener('pointermove', onPointerMove)
    scene.addEventListener('pointerup', endDrag)
    scene.addEventListener('pointercancel', endDrag)
    scene.addEventListener('wheel', onWheel, { passive: false })
    scene.addEventListener('dblclick', onDoubleClick)
    scene.addEventListener('contextmenu', onContextMenu)

    return () => {
      cancelAnimationFrame(state.raf)
      scene.removeEventListener('pointerdown', onPointerDown)
      scene.removeEventListener('pointermove', onPointerMove)
      scene.removeEventListener('pointerup', endDrag)
      scene.removeEventListener('pointercancel', endDrag)
      scene.removeEventListener('wheel', onWheel)
      scene.removeEventListener('dblclick', onDoubleClick)
      scene.removeEventListener('contextmenu', onContextMenu)
    }
  }, [])

  return (
    <div ref={sceneRef} className="tooth-scene wow fadeIn" aria-hidden="true">
      <div className="tooth-glow" />
      <div className="tooth-float tooth-media">
        <div ref={tiltRef} className="tooth-tilt">
          <div className="tooth-media-frame">
            <img
              src="/images/3d/dental-chair.png"
              alt=""
              loading="lazy"
              draggable={false}
              onDragStart={(e) => e.preventDefault()}
            />
          </div>
        </div>
      </div>
      <span className="tooth-sparkle sp1">&#10022;</span>
      <span className="tooth-sparkle sp2">&#10022;</span>
      <span className="tooth-sparkle sp3">&#10022;</span>
    </div>
  )
}
