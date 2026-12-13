import { Link } from 'react-router-dom'

export default function CtaBar({
  title = 'Ready to book your dental care session?',
  text,
  button = 'Book Appointment',
}) {
  return (
    <section className="bg-color text-light pt-40 pb-40">
      <div className="container">
        <div className="row g-4 align-items-center">
          <div className="col-md-9">
            <h3 className="mb-0 fs-32">{title}</h3>
            {text && <p className="mb-0">{text}</p>}
          </div>
          <div className="col-lg-3 text-lg-end">
            <Link className="btn-main btn-line fx-slide" to="/booking">
              <span>{button}</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
