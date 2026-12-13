import { Link } from 'react-router-dom'

const perks = [
  'Personalized Treatment Plans',
  'Gentle Care for Kids and Adults',
  'State-of-the-Art Technology',
  'Flexible Appointment Scheduling',
]

export default function AboutBlock({ className = 'pt-0' }) {
  return (
    <section className={className}>
      <div className="container">
        <div className="row g-4 gx-5 align-items-center">
          <div className="col-lg-6">
            <div className="row g-4">
              <div className="col-6">
                <div className="row g-4">
                  <div className="col-lg-12">
                    <div className="rounded-1 overflow-hidden wow zoomIn">
                      <img src="/images/misc/p1.webp" className="w-100 wow scaleIn" alt="" />
                    </div>
                  </div>
                </div>
              </div>
              <div className="col-6">
                <div className="row g-4">
                  <div className="spacer-single sm-hide" />
                  <div className="col-lg-12">
                    <div className="rounded-1 overflow-hidden wow zoomIn" data-wow-delay=".3s">
                      <img
                        src="/images/misc/p2.webp"
                        className="w-100 wow scaleIn"
                        alt=""
                        data-wow-delay=".3s"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="col-lg-6">
            <div className="me-lg-3">
              <div className="subtitle s2 mb-3 wow fadeInUp" data-wow-delay=".0s">
                About Us
              </div>
              <h2 className="wow fadeInUp" data-wow-delay=".2s">
                Professionals and Personalized Dental Excellence
              </h2>
              <p className="wow fadeInUp" data-wow-delay=".4s">
                We offer high-quality dental care tailored for the whole family. From routine
                checkups to advanced treatments, our compassionate team ensures your smile stays
                healthy and confident.
              </p>
              <ul className="ul-check text-dark cols-2 fw-600 mb-4 wow fadeInUp" data-wow-delay=".6s">
                {perks.map((perk) => (
                  <li key={perk}>{perk}</li>
                ))}
              </ul>
              <Link className="btn-main fx-slide wow fadeInUp" data-wow-delay=".8s" to="/contact">
                <span>Book Appointment</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
