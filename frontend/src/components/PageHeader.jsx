import { Link } from 'react-router-dom'

export default function PageHeader({ title, crumbs = [], heading: Heading = 'h1' }) {
  return (
    <section id="subheader" className="bg-color-op-1 text-center">
      <div className="container relative z-2">
        <div className="row align-items-center">
          <div className="col-lg-12">
            <Heading className="wow fadeInUp">{title}</Heading>
            <div className="border-bottom my-3" />
            <ul className="crumb wow fadeInDown">
              <li>
                <Link to="/">Home</Link>
              </li>
              {crumbs.map((crumb, i) => (
                <li key={crumb.label} className={i === crumbs.length - 1 ? 'active' : ''}>
                  {crumb.href && i !== crumbs.length - 1 ? (
                    <Link to={crumb.href}>{crumb.label}</Link>
                  ) : (
                    crumb.label
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
