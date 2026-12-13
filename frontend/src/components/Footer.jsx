import { Link } from 'react-router-dom'
import { services } from '../data'

const companyLinks = [
  { label: 'Home', href: '/' },
  { label: 'Our Services', href: '/services' },
  { label: 'Gallery', href: '/gallery' },
  { label: 'About Us', href: '/about' },
  { label: 'Blog', href: '/blog' },
  { label: 'Contact', href: '/contact' },
]

const socials = [
  { icon: 'fa-brands fa-facebook-f', label: 'Facebook' },
  { icon: 'fa-brands fa-x-twitter', label: 'X' },
  { icon: 'fa-brands fa-whatsapp', label: 'WhatsApp' },
  { icon: 'fa-brands fa-instagram', label: 'Instagram' },
  { icon: 'fa-brands fa-youtube', label: 'YouTube' },
]

export default function Footer() {
  return (
    <footer className="section-dark">
      <div className="container">
        <div className="row gx-5">
          <div className="col-lg-4 col-sm-6">
            <img src="/images/logo-white.webp" className="logo-footer" alt="Dentia" />
            <div className="spacer-20" />
            <p>
              At Dentia, we&rsquo;re dedicated to providing high-quality, personalized dental care
              for patients of all ages. Our skilled team uses the latest technology to ensure
              comfortable, efficient treatments and beautiful, healthy smiles for life.
            </p>
            <div className="social-icons mb-sm-30">
              {socials.map((social) => (
                <a href="#" key={social.label} aria-label={social.label}>
                  <i className={social.icon} />
                </a>
              ))}
            </div>
          </div>
          <div className="col-lg-4 col-sm-12 order-lg-1 order-sm-2">
            <div className="row">
              <div className="col-lg-6 col-sm-6">
                <div className="widget">
                  <h5>Company</h5>
                  <ul>
                    {companyLinks.map((link) => (
                      <li key={link.label}>
                        <Link to={link.href}>{link.label}</Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              <div className="col-lg-6 col-sm-6">
                <div className="widget">
                  <h5>Our Services</h5>
                  <ul>
                    {services.map((service) => (
                      <li key={service.slug}>
                        <Link to={`/services/${service.slug}`}>{service.title}</Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
          <div className="col-lg-4 col-sm-6 order-lg-2 order-sm-1">
            <div className="widget">
              <h5>Contact Us</h5>
              <div className="fw-bold text-white">
                <i className="icofont-location-pin me-2 id-color" />
                Clinic Location
              </div>
              100 S Main St, New York, NY
              <div className="spacer-20" />
              <div className="fw-bold text-white">
                <i className="icofont-phone me-2 id-color" />
                Call Us
              </div>
              +1 123 456 789
              <div className="spacer-20" />
              <div className="fw-bold text-white">
                <i className="icofont-envelope me-2 id-color" />
                Send a Message
              </div>
              contact@dentiacare.com
            </div>
          </div>
        </div>
      </div>
      <div className="subfooter">
        <div className="container">
          <div className="row">
            <div className="col-md-12">
              <div className="de-flex">
                <div className="de-flex-col">Copyright {new Date().getFullYear()} - Dentia by on3step</div>
                <ul className="menu-simple">
                  <li>
                    <a href="#">Terms &amp; Conditions</a>
                  </li>
                  <li>
                    <a href="#">Privacy Policy</a>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
