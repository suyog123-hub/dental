import { Link } from 'react-router-dom'
import PageHeader from '../components/PageHeader'

export default function NotFound() {
  return (
    <>
      <PageHeader title="404" crumbs={[{ label: 'Page Not Found' }]} />
      <section>
        <div className="container text-center">
          <div className="row justify-content-center">
            <div className="col-lg-8">
              <h2 className="wow fadeInUp">Oops! This page could not be found.</h2>
              <p className="wow fadeInUp" data-wow-delay=".2s">
                The page you are looking for may have been moved, renamed, or is temporarily
                unavailable. Let&rsquo;s get you back to a healthy smile.
              </p>
              <Link className="btn-main fx-slide wow fadeInUp" data-wow-delay=".4s" to="/">
                <span>Back to Home</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
