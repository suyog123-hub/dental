import PageHeader from '../components/PageHeader'
import AboutBlock from '../components/AboutBlock'
import TeamSection from '../components/TeamSection'

const reasons = [
  { title: 'Experienced Dental', text: 'Skilled care backed by years of trusted dental experience.' },
  { title: 'Advanced Technology', text: 'Modern tools ensure accurate and efficient treatments.' },
  { title: 'Personalized Treatment', text: 'Custom care plans made to fit your smile and lifestyle.' },
  { title: 'Family-Friendly', text: 'Welcoming space for kids, teens, adults, and seniors.' },
]

export default function About() {
  return (
    <>
      <PageHeader title="About Us" crumbs={[{ label: 'About Us' }]} />
      <AboutBlock className="" />
      <TeamSection />
      <section>
        <div className="container">
          <div className="row gy-4 gx-5 align-items-center">
            <div className="col-lg-6">
              <div className="subtitle id-color wow fadeInUp" data-wow-delay=".0s">
                Why Choose Our Dental Care
              </div>
              <h2 className="wow fadeInUp" data-wow-delay=".2s">
                Exceptional Service With a Personal Touch
              </h2>
              <p className="wow fadeInUp" data-wow-delay=".4s">
                Choosing the right dental provider matters. We combine expert care, advanced
                technology, and a warm atmosphere to ensure every visit is comfortable, efficient,
                and tailored to your unique needs.
              </p>
              <div className="border-bottom mb-4" />
              <div className="row g-4">
                {reasons.map((reason) => (
                  <div className="col-sm-6" key={reason.title}>
                    <div className="h-100">
                      <div className="relative wow fadeInUp">
                        <h5>{reason.title}</h5>
                        <p className="mb-0">{reason.text}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="col-lg-6">
              <div className="row g-4 align-items-center">
                <div className="col-6 text-end">
                  <div className="w-80 rounded-1 overflow-hidden mb-25 wow zoomIn d-inline-block">
                    <img src="/images/misc/s2.webp" className="w-100 wow scaleIn" alt="" />
                  </div>
                  <div className="w-100 rounded-1 overflow-hidden mb-25 wow zoomIn d-inline-block">
                    <img src="/images/misc/s3.webp" className="w-100 wow scaleIn" alt="" />
                  </div>
                </div>
                <div className="col-6">
                  <div className="w-100 rounded-1 overflow-hidden mb-25 wow zoomIn d-inline-block">
                    <img src="/images/misc/p3.webp" className="w-100 wow scaleIn" alt="" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
