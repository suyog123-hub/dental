import { useEffect, useRef } from 'react'

const MIN_ZOOM = 1
const MAX_ZOOM = 2.2
const MAX_ROT_X = 32
const MAX_ROT_Y = 45

const clamp = (v, min, max) => Math.min(max, Math.max(min, v))

/**
 * Decorative 3D scene used in the hero. The dental chair cutout behaves
 * like a 3D viewer: drag to orbit it, scroll to zoom (double-click resets).
 * A soft glow, a floating motion and twinkles complete the scene.
 */
export default function ToothScene() {
  const sceneRef = useRef(null)
  const tiltRef = useRef(null)

  useEffect(() => {
    const scene = sceneRef.current
    const tilt = tiltRef.current
    if (!scene || !tilt) return undefined

    const state = {
      rotX: 0,
      rotY: 0,
      targetX: 0,
      targetY: 0,
      zoom: 1,
      targetZoom: 1,
      drag: null,
      raf: 0,
    }

    const render = () => {
      state.rotX += (state.targetX - state.rotX) * 0.14
      state.rotY += (state.targetY - state.rotY) * 0.14
      state.zoom += (state.targetZoom - state.zoom) * 0.14
      tilt.style.transform =
        `rotateX(${state.rotX.toFixed(2)}deg) ` +
        `rotateY(${state.rotY.toFixed(2)}deg) ` +
        `scale(${state.zoom.toFixed(3)})`
      state.raf = requestAnimationFrame(render)
    }
    state.raf = requestAnimationFrame(render)

    const onPointerDown = (e) => {
      if (e.pointerType === 'mouse' && e.button !== 0) return
      state.drag = { x: e.clientX, y: e.clientY }
      scene.classList.add('is-dragging')
      scene.setPointerCapture?.(e.pointerId)
    }

    const onPointerMove = (e) => {
      if (!state.drag) return
      const dx = e.clientX - state.drag.x
      const dy = e.clientY - state.drag.y
      state.drag = { x: e.clientX, y: e.clientY }
      state.targetY = clamp(state.targetY + dx * 0.45, -MAX_ROT_Y, MAX_ROT_Y)
      state.targetX = clamp(state.targetX - dy * 0.45, -MAX_ROT_X, MAX_ROT_X)
    }

    const endDrag = () => {
      if (!state.drag) return
      state.drag = null
      scene.classList.remove('is-dragging')
    }

    const onWheel = (e) => {
      e.preventDefault()
      const factor = Math.exp(-e.deltaY * 0.0012)
      state.targetZoom = clamp(state.targetZoom * factor, MIN_ZOOM, MAX_ZOOM)
    }

    const onDoubleClick = () => {
      state.targetX = 0
      state.targetY = 0
      state.targetZoom = 1
    }

    scene.addEventListener('pointerdown', onPointerDown)
    scene.addEventListener('pointermove', onPointerMove)
    scene.addEventListener('pointerup', endDrag)
    scene.addEventListener('pointercancel', endDrag)
    scene.addEventListener('wheel', onWheel, { passive: false })
    scene.addEventListener('dblclick', onDoubleClick)

    return () => {
      cancelAnimationFrame(state.raf)
      scene.removeEventListener('pointerdown', onPointerDown)
      scene.removeEventListener('pointermove', onPointerMove)
      scene.removeEventListener('pointerup', endDrag)
      scene.removeEventListener('pointercancel', endDrag)
      scene.removeEventListener('wheel', onWheel)
      scene.removeEventListener('dblclick', onDoubleClick)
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
