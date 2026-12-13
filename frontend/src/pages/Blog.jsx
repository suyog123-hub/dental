import { Link } from 'react-router-dom'
import PageHeader from '../components/PageHeader'

const posts = [
  { img: '/images/blog/l1.webp', day: '20', month: 'Jun', title: 'Discover 10 Easy Tips to Maintain a Healthier and Brighter Smile Today' },
  { img: '/images/blog/l2.webp', day: '20', month: 'Jun', title: 'Is Teeth Whitening Safe and Effective? Here\u2019s What You Need to Know' },
  { img: '/images/blog/l3.webp', day: '20', month: 'Jun', title: 'Braces vs. Clear Aligners: Which Orthodontic Option Fits You Best?' },
  { img: '/images/blog/l4.webp', day: '20', month: 'Jun', title: 'What to Expect During Your First Visit to the Dentist\u2019s Office' },
  { img: '/images/blog/l5.webp', day: '20', month: 'Jun', title: '5 Warning Signs You May Need a Root Canal and Why It\u2019s Not So Bad' },
  { img: '/images/blog/l6.webp', day: '20', month: 'Jun', title: 'How to Protect Your Child\u2019s Teeth and Prevent Cavities Early On' },
]

export default function Blog() {
  return (
    <>
      <PageHeader title="Our Blog" crumbs={[{ label: 'Blog' }]} />
      <section>
        <div className="container">
          <div className="row g-4 gy-5">
            {posts.map((post) => (
              <div className="col-lg-4" key={post.title}>
                <div className="overflow-hidden">
                  <div className="relative">
                    <div className="abs z-2 bg-color rounded-2 text-white p-3 pb-2 m-4 text-center fw-600">
                      <h4 className="fs-36 mb-0 lh-1">{post.day}</h4>
                      <span>{post.month}</span>
                    </div>
                    <img src={post.img} className="rounded-1 w-100" alt="" />
                  </div>
                  <div className="pt-4">
                    <Link to="/blog/single">
                      <h4 className="mb-3">{post.title}</h4>
                    </Link>
                    <div>
                      <img src="/images/testimonial/1.webp" className="w-20px me-2 circle" alt="" />
                      <div className="d-inline fs-14 me-3">Brunilda Doniger</div>
                      <div className="d-inline fs-14">
                        <i className="icofont-tags id-color me-2" />
                        Health Care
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
