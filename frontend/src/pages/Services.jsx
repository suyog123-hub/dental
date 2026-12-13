import { Link } from 'react-router-dom'
import PageHeader from '../components/PageHeader'
import { services } from '../data'

const tilesBefore = {
  2: '/images/misc/s3.webp',
  4: '/images/misc/s2.webp',
}

export default function Services() {
  return (
    <>
      <PageHeader title="Our Services" crumbs={[{ label: 'Our Services' }]} />
      <section>
        <div className="container">
          <div className="row g-4">
            {services.map((service, i) => (
              <FragmentRow key={service.slug} tile={tilesBefore[i]}>
                <div className="col-lg-3 col-md-6">
                  <div className="hover">
                    <div className="bg-color-op-1 h-100 p-40 rounded-1 tilt">
                      <img src={service.icon} className="w-70px mb-3 wow scaleIn" alt="" />
                      <div className="relative mt-4 wow fadeInUp">
                        <h4>{service.title}</h4>
                        <p>{service.text}</p>
                        <Link className="btn-plus" to={`/services/${service.slug}`}>
                          <i className="fa fa-plus"></i>
                          <span>Read more</span>
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              </FragmentRow>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}

function FragmentRow({ tile, children }) {
  return (
    <>
      {tile && (
        <div className="col-lg-3 col-md-6">
          <div
            className="h-100 rounded-1"
            style={{
              backgroundImage: `url(${tile})`,
              backgroundPosition: 'center',
              backgroundSize: 'cover',
            }}
          />
        </div>
      )}
      {children}
    </>
  )
}
