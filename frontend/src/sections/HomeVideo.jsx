import { useEffect, useState } from 'react'

const VIDEO_ID = 'C6rf51uHWJg'

export default function VideoSection() {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (!open) return undefined
    document.body.classList.add('no-scroll')
    const onKey = (e) => {
      if (e.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.classList.remove('no-scroll')
      window.removeEventListener('keydown', onKey)
    }
  }, [open])

  return (
    <section aria-label="section" className="p-0">
      <div className="container">
        <div className="row">
          <div className="col-lg-12">
            <a
              className="d-block hover popup-youtube mb-min-100"
              href={`https://www.youtube.com/watch?v=${VIDEO_ID}`}
              onClick={(e) => {
                e.preventDefault()
                setOpen(true)
              }}
            >
              <div className="relative overflow-hidden rounded-1">
                <div className="absolute start-0 w-100 abs-middle fs-36 text-white text-center z-2">
                  <div className="player circle wow scaleIn">
                    <span />
                  </div>
                </div>
                <div className="absolute w-100 h-100 top-0 bg-dark hover-op-05" />
                <img
                  src="/images/background/1.webp"
                  className="w-100 hover-scale-1-1"
                  alt="Watch our clinic tour"
                />
              </div>
            </a>
          </div>
        </div>
      </div>
      {open && (
        <div
          className="video-modal"
          role="dialog"
          aria-modal="true"
          aria-label="Video player"
          onClick={() => setOpen(false)}
        >
          <button className="video-modal-close" onClick={() => setOpen(false)} aria-label="Close video">
            &times;
          </button>
          <iframe
            src={`https://www.youtube.com/embed/${VIDEO_ID}?autoplay=1&rel=0`}
            title="YouTube video player"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </section>
  )
}
