import { Link } from 'react-router-dom'
import { services } from '../data'

export default function HomeServices() {
  return (
    <section className="pt-0">
      <div className="container">
        <div className="row g-4">
          {services.slice(0, 4).map((service) => (
            <div className="col-lg-3 col-sm-6" key={service.slug}>
              <div className="hover">
                <div className="h-100 service-card tilt">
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
          ))}
        </div>
      </div>
    </section>
  )
}
