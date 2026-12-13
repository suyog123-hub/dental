import { team } from '../data'
import Counter from './Counter'

export default function TeamSection({ withCounters = false, className = 'bg-color-op-1' }) {
  return (
    <section className={className}>
      <div className="container">
        <div className="row">
          <div className="col-lg-6 offset-lg-3 text-center">
            <div className="subtitle wow fadeInUp mb-3">Meet Our Dental Team</div>
            <h2 className="wow fadeInUp" data-wow-delay=".2s">
              Committed to Your Smile
            </h2>
            <p className="wow fadeInUp">
              Our experienced dental team is here to make every visit positive and personalized.
              With gentle hands and caring hearts.
            </p>
            <div className="spacer-single" />
          </div>
        </div>
        <div className="row g-4">
          {team.map((member) => (
            <div className="col-lg-3" key={member.name}>
              <div className="relative rounded-1 overflow-hidden tilt">
                <div className="rounded-1 overflow-hidden wow fadeIn zoomIn">
                  <img src={member.img} className="w-100 wow scaleIn" alt={member.name} />
                </div>
                <div className="abs w-100 start-0 bottom-0 z-3">
                  <div className="p-2 rounded-10 m-3 text-center bg-white team-caption wow fadeInDown">
                    <h4 className="mb-0">{member.name}</h4>
                    <p className="mb-2">{member.role}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
        {withCounters && (
          <>
            <div className="spacer-double" />
            <div className="spacer-double" />
            <div className="row g-4">
              {[
                { to: 10000, label: 'Happy Patients', speed: 3000 },
                { to: 2500, label: 'Teeth Whitened', speed: 3500 },
                { to: 800, label: 'Dental Implants', speed: 3000 },
                { to: 15, label: 'Years of Experience', speed: 3000 },
              ].map((stat, i) => (
                <div className="col-md-3 col-sm-6 text-center" key={stat.label}>
                  <div className="de_count wow fadeInRight" data-wow-delay={`${i * 0.2}s`}>
                    <h3 className="fs-40 mb-0">
                      <span className="timer">
                        <Counter to={stat.to} speed={stat.speed} />
                      </span>
                      +
                    </h3>
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </section>
  )
}
