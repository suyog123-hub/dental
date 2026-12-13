import { useParams } from 'react-router-dom'
import PageHeader from '../components/PageHeader'
import Accordion from '../components/Accordion'
import CtaBar from '../components/CtaBar'
import QuoteSlider from '../components/QuoteSlider'
import NotFound from './NotFound'
import { serviceDetails } from '../content/serviceDetails'
import { faqs } from '../data'

export default function ServiceDetail() {
  const { slug } = useParams()
  const detail = serviceDetails[slug]

  if (!detail) return <NotFound />

  const { why } = detail

  return (
    <>
      <PageHeader
        title={detail.title}
        crumbs={[{ label: 'Services', href: '/services' }, { label: detail.title }]}
      />

      <section>
        <div className="container">
          <div className="row g-4 align-items-center">
            <div className="col-lg-6">
              <div className="relative">
                <div className="w-100 pe-5 pb-5 wow scaleIn">
                  <img src={detail.images[0]} className="w-100 rounded-1" alt="" />
                </div>
                {detail.images[1] && (
                  <img
                    src={detail.images[1]}
                    className="w-40 rounded-1 abs end-0 bottom-0 z-2 soft-shadow wow scaleIn"
                    data-wow-delay=".2s"
                    alt=""
                  />
                )}
              </div>
            </div>
            <div className="col-lg-6">
              <div className="ps-lg-3">
                <div className="subtitle id-color wow fadeInUp" data-wow-delay=".2s">
                  {detail.title}
                </div>
                <h2 className="wow fadeInUp" data-wow-delay=".4s">
                  {detail.introTitle}
                </h2>
                <p className="mb-0 wow fadeInUp" data-wow-delay=".6s">
                  {detail.introText}
                </p>
              </div>
            </div>
          </div>
          <div className="spacer-double" />
          {detail.featuresTitle && (
            <div className="row">
              <div className="col-lg-8 offset-lg-2 text-center">
                <h2 className="wow fadeInUp">{detail.featuresTitle}</h2>
                <div className="spacer-half" />
              </div>
            </div>
          )}
          <div className="row g-4">
            {detail.features.map((feature) => (
              <div className="col-lg-4 col-md-6" key={feature.title}>
                <div className="border-gray p-40 h-100 rounded-1 tilt">
                  <div className="relative wow fadeInUp">
                    <h4>{feature.title}</h4>
                    <p className="mb-0">{feature.text}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {why.variant === 'dark' ? (
        <section className="text-light bg-dark no-top no-bottom overflow-hidden">
          <div className="container-fluid position-relative half-fluid">
            <div className="container">
              <div className="row">
                <div className="col-lg-6 position-lg-absolute right-half h-100">
                  <div className="triangle-bottomright-dark" />
                  <div
                    className="image"
                    style={{
                      backgroundImage: why.image ? `url(${why.image})` : undefined,
                      backgroundPosition: 'center',
                      backgroundSize: 'cover',
                    }}
                  />
                </div>
                <div className="col-lg-6">
                  <div className="me-lg-3">
                    <div className="py-5 my-5 me-lg-3">
                      <div className="subtitle s2 mb-3 wow fadeInUp" data-wow-delay=".0s">
                        Top Reasons
                      </div>
                      <h2 className="wow fadeInUp" data-wow-delay=".2s">
                        {why.title}
                      </h2>
                      <div className="row g-4">
                        <div className="col-lg-8 col-md-8 col-sm-6">
                          <ul className="ul-check fw-600 text-white mb-4 wow fadeInUp" data-wow-delay=".6s">
                            {why.items.map((item) => (
                              <li key={item.title}>{item.title}</li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      ) : (
        <section className="bg-color-op-1">
          <div className="container">
            <div className="row g-4 mb-2 justify-content-center">
              <div className="col-lg-5 text-center">
                <div className="subtitle s2 wow fadeInUp mb-2">Top Reasons</div>
                <h2 className="wow fadeInUp" data-wow-delay=".2s">
                  {why.title}
                </h2>
              </div>
            </div>
            <div className="row g-4">
              {why.items.map((item) => (
                <div className="col-lg-4 col-md-6 wow fadeInUp" key={item.title}>
                  <div className="relative">
                    <i className="abs fs-40 p-4 bg-color text-light icon_check rounded-1" />
                    <div className="ps-100 ms-4">
                      <h4>{item.title}</h4>
                      <p>{item.text}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {detail.quotes.items.length > 0 && (
        <QuoteSlider
          image={detail.quotes.image || detail.images[0]}
          items={detail.quotes.items}
        />
      )}

      <section className="bg-light">
        <div className="container">
          <div className="row g-4">
            <div className="col-lg-5">
              <div className="subtitle id-color wow fadeInUp" data-wow-delay=".0s">
                Everything You Need to Know
              </div>
              <h2 className="wow fadeInUp" data-wow-delay=".2s">
                Frequently Asked Questions
              </h2>
            </div>
            <div className="col-lg-7">
              <div className="wow fadeInUp">
                <Accordion items={faqs} idPrefix={`${slug}-faq`} />
              </div>
            </div>
          </div>
        </div>
      </section>

      <CtaBar
        title="Ready to Book Your Appointment?"
        text="Contact us today to schedule your visit and take the first step toward a healthier smile."
      />
    </>
  )
}
