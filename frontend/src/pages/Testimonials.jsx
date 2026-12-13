import PageHeader from '../components/PageHeader'

const reviews = [
  { img: '/images/testimonial/1.webp', name: 'Jessica M.', treatment: 'Teeth Whitening', stars: 5, quote: 'Dr. Patel did an amazing job with my teeth whitening. I\u2019ve never felt so confident about my smile!' },
  { img: '/images/testimonial/2.webp', name: 'David R.', treatment: 'Root Canal Therapy', stars: 4, quote: 'After my root canal with Dr. Lin, I had zero pain and quick recovery. Truly a top-notch experience.' },
  { img: '/images/testimonial/3.webp', name: 'Nina T.', treatment: 'Dental Cleaning', stars: 5, quote: 'Dr. Kim\u2019s gentle touch during my cleaning made the whole process so comfortable.' },
  { img: '/images/testimonial/4.webp', name: 'Matthew L.', treatment: 'Porcelain Veneers', stars: 5, quote: 'I was nervous about getting veneers, but Dr. Alvarez and her team walked me through everything. I love my new smile!' },
  { img: '/images/testimonial/5.webp', name: 'Olivia S.', treatment: 'Dental Implant', stars: 4, quote: 'Thanks to Dr. Chen, my dental implant looks and feels just like a real tooth.' },
  { img: '/images/testimonial/6.webp', name: 'Jake H.', treatment: 'Tooth Bonding', stars: 5, quote: 'I chipped a tooth on vacation, but Dr. Nguyen fixed it the same day with bonding that looks perfect.' },
  { img: '/images/testimonial/7.webp', name: 'Melissa A.', treatment: 'Pediatric Dentistry', stars: 5, quote: 'My daughter had her first cavity filled by Dr. Singh. He was so kind and patient with her.' },
  { img: '/images/testimonial/8.webp', name: 'Alex P.', treatment: 'Customer', stars: 5, quote: 'They\u2019re professional, friendly, and genuinely care about your dental health. I trust them completely and recommend them to anyone looking for great care.' },
]

export default function Testimonials() {
  return (
    <>
      <PageHeader title="Testimonials" crumbs={[{ label: 'Testimonials' }]} />
      <section>
        <div className="container">
          <div id="gallery" className="row g-4 justify-content-center wow fadeInUp">
            {reviews.map((review) => (
              <div className="col-md-4 item" key={review.name}>
                <div className="p-40 bg-light rounded-1">
                  <div className="de-rating-ext mb-2">
                    <span className="d-stars">
                      {Array.from({ length: 5 }, (_, i) => (
                        <i key={i} className={`fa fa-star ${i < review.stars ? '' : 'off'}`} />
                      ))}
                    </span>
                  </div>
                  <p>{review.quote}</p>
                  <div className="relative">
                    <img className="circle absolute w-40px" alt="" src={review.img} />
                    <div className="ms-60px">
                      <h4 className="mb-0 fs-16 lh-1">{review.name}</h4>
                      <span className="fs-14">{review.treatment}</span>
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
