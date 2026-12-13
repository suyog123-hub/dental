import PageHeader from '../components/PageHeader'
import { dentists } from '../data'

const socials = [
  { icon: 'fa-brands fa-facebook-f', label: 'Facebook' },
  { icon: 'fa-brands fa-x-twitter', label: 'X' },
  { icon: 'fa-brands fa-youtube', label: 'YouTube' },
]

export default function Dentists() {
  return (
    <>
      <PageHeader title="Our Dentists" crumbs={[{ label: 'Our Dentists' }]} />
      <section>
        <div className="container">
          <div className="row g-4 gy-5">
            {dentists.map((dentist, i) => (
              <div className="col-md-12" key={dentist.name}>
                <div className="bg-light rounded-1 relative overflow-hidden">
                  <div className="abs end-0 bottom-0 p-5 fs-150 fw-bold op-1 lh-1 id-color">
                    {i + 1}
                  </div>
                  <div className="row g-0 align-items-center">
                    <div className="col-md-4">
                      <img src={dentist.img} className="w-100 rounded" alt={dentist.name} />
                    </div>
                    <div className="col-md-8">
                      <div className="h-100 p-40">
                        <h3 className="mb-0">{dentist.name}</h3>
                        <p className="id-color">{dentist.role}</p>
                        <h4>Qualification</h4>
                        <p>{dentist.qualification}</p>
                        <h4>Certifications</h4>
                        <ul className="ul-check">
                          {dentist.certifications.map((c) => (
                            <li key={c}>{c}</li>
                          ))}
                        </ul>
                        <h4>Awards</h4>
                        <ul className="ul-check">
                          {dentist.awards.map((a) => (
                            <li key={a}>{a}</li>
                          ))}
                        </ul>
                        <div className="sc-icons mt-4">
                          {socials.map((social) => (
                            <a href="#" key={social.label} aria-label={social.label}>
                              <i className={social.icon} />
                            </a>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
