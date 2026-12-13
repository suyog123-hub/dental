import Accordion from '../components/Accordion'
import { faqs } from '../data'

export default function HomeFaq() {
  return (
    <section>
      <div className="container">
        <div className="row g-4">
          <div className="col-lg-5">
            <div className="subtitle id-color wow fadeInUp" data-wow-delay=".0s">
              Everything You Need to Know
            </div>
            <h2 className="wow fadeInUp" data-wow-delay=".2s">
              Frequently Asked Questions
            </h2>
          </div>
          <div className="col-lg-7">
            <div className="wow fadeInUp">
              <Accordion items={faqs} idPrefix="home-faq" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
