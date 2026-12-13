import { Link } from 'react-router-dom'
import { services } from '../data'

export default function SidePanel({ open, onClose }) {
  return (
    <div id="extra-wrap" className={`text-light ${open ? 'open' : ''}`}>
      <div id="btn-close" onClick={onClose} role="button" tabIndex={0} aria-label="Close panel">
        <span />
        <span />
      </div>
      <div id="extra-content">
        <img src="/images/logo-white.webp" className="w-150px" alt="Dentia" />
        <div className="spacer-30-line" />
        <h5>Our Services</h5>
        <ul className="ul-check">
          {services.map((service) => (
            <li key={service.slug}>
              <Link to={`/services/${service.slug}`}>{service.title}</Link>
            </li>
          ))}
        </ul>
        <div className="spacer-30-line" />
        <h5>Contact Us</h5>
        <div>
          <i className="icofont-clock-time me-2 op-5" />
          Monday - Friday 08.00 - 18.00
        </div>
        <div>
          <i className="icofont-location-pin me-2 op-5" />
          100 S Main St, New York,
        </div>
        <div>
          <i className="icofont-envelope me-2 op-5" />
          contact@dentiacare.com
        </div>
        <div className="spacer-30-line" />
        <h5>About Us</h5>
        <p>
          At Dentia, we&rsquo;re dedicated to providing high-quality, personalized dental care for
          patients of all ages. Our skilled team uses the latest technology to ensure comfortable,
          efficient treatments and beautiful, healthy smiles for life.
        </p>
        <div className="social-icons">
          <a href="#" aria-label="Facebook">
            <i className="fa-brands fa-facebook-f" />
          </a>
          <a href="#" aria-label="X">
            <i className="fa-brands fa-x-twitter" />
          </a>
          <a href="#" aria-label="Instagram">
            <i className="fa-brands fa-instagram" />
          </a>
          <a href="#" aria-label="YouTube">
            <i className="fa-brands fa-youtube" />
          </a>
          <a href="#" aria-label="WhatsApp">
            <i className="fa-brands fa-whatsapp" />
          </a>
        </div>
      </div>
    </div>
  )
}
