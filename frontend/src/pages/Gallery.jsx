import { useState } from 'react'
import PageHeader from '../components/PageHeader'

const images = [
  ...['l1', 'l2', 'l3', 'l4', 'l5'].map((n) => ({ src: `/images/gallery/${n}.webp`, cat: 'facilities' })),
  ...['l6', 'l7', 'l8'].map((n) => ({ src: `/images/gallery/${n}.webp`, cat: 'dentists' })),
  ...['l9', 'l10', 'l11', 'l12'].map((n) => ({ src: `/images/gallery/${n}.webp`, cat: 'services' })),
]

const filters = [
  { key: 'all', label: 'View All' },
  { key: 'dentists', label: 'dentists' },
  { key: 'facilities', label: 'facilities' },
  { key: 'services', label: 'services' },
]

export default function Gallery() {
  const [filter, setFilter] = useState('all')
  const [lightbox, setLightbox] = useState(null)

  const shown = images.filter((image) => filter === 'all' || image.cat === filter)

  return (
    <>
      <PageHeader title="Gallery" crumbs={[{ label: 'Gallery' }]} />
      <section id="section-gallery" className="bg-light">
        <div className="container">
          <div className="row">
            <div className="col-md-12 text-center">
              <ul id="filters" className="wow fadeInUp" data-wow-delay="0s">
                {filters.map((f) => (
                  <li key={f.key}>
                    <a
                      href="#"
                      className={filter === f.key ? 'selected' : ''}
                      onClick={(e) => {
                        e.preventDefault()
                        setFilter(f.key)
                      }}
                    >
                      {f.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div id="gallery" className="row g-3 wow fadeIn" data-wow-delay=".3s">
            {shown.map((image) => (
              <div className={`col-md-3 col-sm-6 col-12 item ${image.cat}`} key={image.src}>
                <a
                  href={image.src}
                  className="image-popup d-block hover tilt"
                  onClick={(e) => {
                    e.preventDefault()
                    setLightbox(image.src)
                  }}
                >
                  <div className="relative overflow-hidden rounded-1">
                    <div className="absolute start-0 w-100 hover-op-1 p-5 abs-middle z-2 text-center text-white z-3">
                      View
                    </div>
                    <div className="absolute start-0 w-100 h-100 overlay-black-5 hover-op-1 z-2" />
                    <img src={image.src} className="w-100 hover-scale-1-2" alt="" />
                  </div>
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>
      {lightbox && (
        <div className="image-lightbox" onClick={() => setLightbox(null)}>
          <button className="image-lightbox-close" aria-label="Close image" onClick={() => setLightbox(null)}>
            &times;
          </button>
          <img src={lightbox} alt="" onClick={(e) => e.stopPropagation()} />
        </div>
      )}
    </>
  )
}
