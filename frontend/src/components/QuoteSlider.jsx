import { useState } from 'react'

export default function QuoteSlider({ image, items }) {
  const [index, setIndex] = useState(0)

  if (!items.length) return null

  return (
    <section className="bg-color-op-2 no-top no-bottom overflow-hidden">
      <div className="container-fluid position-relative half-fluid">
        <div className="container">
          <div className="row">
            <div className="col-lg-6 position-lg-absolute left-half h-100">
              <div
                className="image"
                style={{
                  backgroundImage: `url(${image})`,
                  backgroundPosition: 'center',
                  backgroundSize: 'cover',
                }}
              />
            </div>
            <div className="col-lg-5 offset-lg-7">
              <div className="py-5 my-5">
                <div className="owl-single-dots">
                  <div className="item">
                    <i className="icofont-quote-left id-color fs-40 mb-4" />
                    <h3 className="mb-4 fs-32">{items[index].text}</h3>
                    <span>{items[index].name}</span>
                  </div>
                  <div className="quote-dots">
                    {items.map((item, i) => (
                      <button
                        key={item.name}
                        type="button"
                        className={i === index ? 'active' : ''}
                        aria-label={`Go to quote ${i + 1}`}
                        onClick={() => setIndex(i)}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
