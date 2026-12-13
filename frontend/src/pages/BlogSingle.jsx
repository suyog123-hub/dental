import { useState } from 'react'
import { Link } from 'react-router-dom'
import PageHeader from '../components/PageHeader'

const postTitle = 'Discover 10 Easy Tips to Maintain a Healthier and Brighter Smile Today'

const tips = [
  { title: 'Brush Twice a Day\u2014Properly', text: 'Brushing your teeth in the morning and before bed is essential. Use a soft-bristled toothbrush and fluoride toothpaste. Take at least two minutes, making sure to clean all surfaces of your teeth gently but thoroughly.' },
  { title: 'Don\u2019t Forget to Floss', text: 'Flossing removes plaque and food particles between teeth that brushing alone can\u2019t reach. Daily flossing helps prevent gum disease and cavities, especially in those hard-to-reach spots.' },
  { title: 'Use Mouthwash for Extra Protection', text: 'An antimicrobial or fluoride mouthwash can help reduce plaque, fight bad breath, and strengthen enamel. Use it as a finishing touch to your brushing and flossing routine.' },
  { title: 'Limit Sugary and Acidic Foods', text: 'Sugar feeds harmful bacteria in your mouth, while acidic foods and drinks can erode enamel. Reduce consumption of soda, candy, and citrus fruits, and rinse your mouth with water afterward if you do indulge.' },
  { title: 'Stay Hydrated', text: 'Drinking plenty of water helps wash away food debris and bacteria. It also promotes saliva production, which naturally protects your teeth and gums.' },
  { title: 'Eat a Tooth-Friendly Diet', text: 'Include crunchy fruits and vegetables like apples and carrots, which naturally clean your teeth. Dairy products are rich in calcium and phosphates that help strengthen enamel.' },
  { title: 'Avoid Tobacco Products', text: 'Smoking and chewing tobacco stain teeth and increase the risk of gum disease and oral cancer. Quitting is one of the best things you can do for your overall and oral health.' },
  { title: 'Visit Your Dentist Regularly', text: 'Don\u2019t skip your biannual dental check-ups. Professional cleanings remove tartar buildup and your dentist can spot early signs of decay or gum disease before they become serious problems.' },
  { title: 'Whiten Safely', text: 'If you\u2019re looking for a brighter smile, consult your dentist before using whitening products. Some over-the-counter options can cause sensitivity or damage enamel if not used correctly.' },
  { title: 'Protect Your Teeth', text: 'If you grind your teeth at night or play contact sports, use a mouthguard. This protects against unnecessary wear or injury that can affect the look and health of your smile.' },
]

const commentText =
  'Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo.'

const comments = [
  { img: '/images/testimonial/1.webp', name: 'Merrill Rayos', text: commentText },
  { img: '/images/testimonial/2.webp', name: 'Jackqueline Sprang', text: commentText, nested: true },
  { img: '/images/testimonial/3.webp', name: 'Sanford Crowley', text: commentText },
  { img: '/images/testimonial/4.webp', name: 'Lyndon Pocekay', text: commentText, nested: true },
  { img: '/images/testimonial/5.webp', name: 'Aleen Crigger', text: commentText },
]

const popularPosts = [
  { img: '/images/blog-thumbnail/1.webp', title: 'Sustainable Waste Management Strategies for a Cleaner, Greener, and Healthier Planet' },
  { img: '/images/blog-thumbnail/2.webp', title: 'Innovative Waste Management Solutions to Reduce Pollution and Promote Sustainability' },
  { img: '/images/blog-thumbnail/3.webp', title: 'Community Engagement in Waste Management: Empowering Citizens for a Cleaner Future' },
  { img: '/images/blog-thumbnail/4.webp', title: 'The Role of Technology in Modern Waste Management Systems and Operations' },
]

const tags = ['Art', 'Application', 'Design', 'Entertainment', 'Internet', 'Marketing', 'Multipurpose', 'Music', 'Print', 'Programming', 'Responsive', 'Website']

export default function BlogSingle() {
  const [sent, setSent] = useState(false)

  return (
    <>
      <PageHeader title={postTitle} heading="h2" crumbs={[{ label: 'Blog' }]} />
      <section>
        <div className="container">
          <div className="row gx-5">
            <div className="col-lg-8">
              <div className="blog-read">
                <div className="post-text">
                  <p>
                    A bright, confident smile isn&rsquo;t just about looks&mdash;it&rsquo;s a sign of
                    good oral health and self-care. Whether you&rsquo;re trying to maintain pearly
                    whites or improve your dental routine, small daily habits can make a big
                    difference. Here are 10 easy tips to help you keep your smile healthy and
                    radiant.
                  </p>
                  <img src="/images/misc/l6.webp" className="w-100 mb-4 rounded-1" alt="" />
                  <ol className="ol-style-1">
                    {tips.map((tip) => (
                      <li key={tip.title}>
                        <h5>{tip.title}</h5>
                        {tip.text}
                      </li>
                    ))}
                  </ol>
                </div>
              </div>
              <div className="spacer-single" />
              <div id="blog-comment">
                <h4>Comments (5)</h4>
                <div className="spacer-half" />
                <ol>
                  {comments.map((comment) => (
                    <li key={comment.name}>
                      <div className="avatar">
                        <img src={comment.img} alt="" />
                      </div>
                      <div className="comment-info">
                        <span className="c_name">{comment.name}</span>
                        <span className="c_date id-color">2 days ago</span>
                        <span className="c_reply">
                          <a href="#">Reply</a>
                        </span>
                        <div className="clearfix" />
                      </div>
                      <div className="comment">{comment.text}</div>
                    </li>
                  ))}
                </ol>
                <div className="spacer-single" />
                <div id="comment-form-wrapper">
                  <h4>Leave a Comment</h4>
                  <div className="comment_form_holder">
                    <form
                      id="comment_form"
                      name="form1"
                      className="form-border"
                      onSubmit={(e) => {
                        e.preventDefault()
                        e.target.reset()
                        setSent(true)
                      }}
                    >
                      <label>Name</label>
                      <input type="text" id="name" className="form-control" name="name" required />
                      <label>
                        Email <span className="req">*</span>
                      </label>
                      <input type="email" id="email" className="form-control" name="email" required />
                      <label>
                        Message <span className="req">*</span>
                      </label>
                      <textarea cols="10" rows="10" name="message" id="message" className="form-control" required></textarea>
                      {sent && <div className="success">Thank you. Your message has been sent.</div>}
                      <p id="btnsubmit">
                        <input type="submit" id="send" className="btn-main" value="Send" />
                      </p>
                    </form>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-lg-4">
              <div className="widget widget-post">
                <h4>Popular Posts</h4>
                <ul className="de-bloglist-type-1">
                  {popularPosts.map((post) => (
                    <li key={post.img}>
                      <div className="d-image">
                        <img src={post.img} alt="" />
                      </div>
                      <div className="d-content">
                        <Link to="/blog/single">
                          <h4>{post.title}</h4>
                        </Link>
                        <div className="d-date">January 15, 2023</div>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="widget widget-text">
                <h4>About Us</h4>
                <p>
                  Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium
                  doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore
                  veritatis et quasi architecto beatae vitae dicta sunt explicabo.
                </p>
              </div>
              <div className="widget widget_tags">
                <h4>Tags</h4>
                <ul>
                  {tags.map((tag) => (
                    <li key={tag}>
                      <a href="#">{tag}</a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
