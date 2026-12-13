import { useEffect, useRef, useState } from 'react'
import { testimonials } from '../data'

function perViewForWidth(width) {
  if (width >= 1200) return 4
  if (width >= 1000) return 3
  if (width >= 600) return 2
  return 1
}

export default function Testimonials() {
  const [perView, setPerView] = useState(4)
  const [index, setIndex] = useState(0)
  const dragStart = useRef(null)

  useEffect(() => {
    const update = () => setPerView(perViewForWidth(window.innerWidth))
    update()
    window.addEventListener('resize', update)
    return () => window.removeEventListener('resize', update)
  }, [])

  const count = testimonials.length
  const slides = [...testimonials, ...testimonials]

  const onPointerDown = (e) => {
    dragStart.current = e.clientX
  }

  const onPointerUp = (e) => {
    if (dragStart.current === null) return
    const dx = e.clientX - dragStart.current
    dragStart.current = null
    if (Math.abs(dx) < 40) return
    setIndex((i) => (dx < 0 ? (i + 1) % count : (i - 1 + count) % count))
  }

  return (
    <section className="bg-color-op-1">
      <div className="container">
        <div className="row">
          <div className="col-lg-6 offset-lg-3 text-center">
            <div className="spacer-double" />
            <div className="subtitle wow fadeInUp mb-3">Testimonials</div>
            <h2 className="wow fadeInUp" data-wow-delay=".2s">
              Our Happy Customers
            </h2>
            <p className="wow fadeInUp">
              Join thousands of happy patients who trust us for gentle, expert care and beautiful
              smiles. Your perfect dental experience starts here!
            </p>
            <div className="spacer-single" />
          </div>
        </div>
      </div>
      <div className="container-fluid">
        <div className="row">
          <div className="testi-carousel text-center wow fadeInUp">
            <div
              className="testi-track"
              style={{ transform: `translateX(-${index * (100 / perView)}%)` }}
              onPointerDown={onPointerDown}
              onPointerUp={onPointerUp}
              onPointerLeave={() => (dragStart.current = null)}
            >
              {slides.map((item, i) => (
                <div
                  className="testi-item"
                  key={`${item.name}-${i}`}
                  style={{ flexBasis: `${100 / perView}%` }}
                >
                  <div className="gradient-white-top p-40 py-4 rounded-1 tilt">
                    <blockquote>
                      <i className="fs-32 icofont-quote-left absolute start-0 mt-2 p-0 id-color" />
                      <div className="de_testi_by">
                        <img className="circle" alt="" src={item.img} />
                        <div>
                          {item.name}
                          <span>Customer</span>
                        </div>
                      </div>
                      <p className="mt-4 mb-0 text-dark op-6">&quot;{item.quote}&quot;</p>
                    </blockquote>
                  </div>
                </div>
              ))}
            </div>
            <div className="testi-dots">
              {testimonials.map((item, i) => (
                <button
                  key={item.name}
                  type="button"
                  className={i === index ? 'active' : ''}
                  aria-label={`Go to testimonial ${i + 1}`}
                  onClick={() => setIndex(i % count)}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
