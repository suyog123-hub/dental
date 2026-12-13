import { useEffect, useState } from 'react'
import { api } from '../api'

const fallbackInfo = {
  opening_hours: 'Monday - Friday 08.00 - 18.00',
  address: '100 S Main St, New York, NY',
  phone: '+1 123 456 789',
  email: 'contact@dentiacare.com',
}

export default function ContactSection() {
  const [info, setInfo] = useState(fallbackInfo)
  const [status, setStatus] = useState('idle')
  const [error, setError] = useState('')

  useEffect(() => {
    let cancelled = false
    api
      .getContactInfo()
      .then((data) => {
        if (!cancelled) setInfo(data)
      })
      .catch(() => {
        // keep the fallback details when the API is unreachable
      })
    return () => {
      cancelled = true
    }
  }, [])

  const onSubmit = async (e) => {
    e.preventDefault()
    const form = e.target
    const payload = Object.fromEntries(new FormData(form).entries())
    setStatus('sending')
    setError('')
    try {
      await api.createContactMessage(payload)
      form.reset()
      setStatus('success')
    } catch (err) {
      setError(err.message)
      setStatus('error')
    }
  }

  const details = [
    { icon: 'icofont-clock-time', label: "We're Open", value: info.opening_hours },
    { icon: 'icofont-location-pin', label: 'Clinic Location', value: info.address },
    { icon: 'icofont-phone', label: 'Call Us Directly', value: info.phone },
    { icon: 'icofont-envelope', label: 'Send a Message', value: info.email },
  ]

  return (
    <section id="contact">
      <div className="container">
        <div className="row g-4">
          <div className="col-lg-6">
            <div className="subtitle">Get In Touch</div>
            <h2 className="wow fadeInUp">
              We are always ready to help you and answer your questions
            </h2>
            <p>
              Whether you have a question, a suggestion, or just want to say hello, this is the
              place to do it. Please fill out the form below with your details and message, and
              we&rsquo;ll get back to you as soon as possible.
            </p>
            <div className="row g-4 gx-5">
              {details.map((item) => (
                <div className="col-lg-6" key={item.label}>
                  <div className="fw-bold text-dark">
                    <i className={`${item.icon} me-2 id-color-2`} />
                    {item.label}
                  </div>
                  {item.value}
                </div>
              ))}
            </div>
          </div>
          <div className="col-lg-6">
            <div className="p-40 bg-color-op-1 rounded-1 contact-card">
              <h3>Get In Touch</h3>
              <form name="contactForm" id="contact_form" className="form-border" onSubmit={onSubmit}>
                <div className="mb-4">
                  <input
                    type="text"
                    id="name"
                    className="form-control"
                    placeholder="Your Name"
                    required
                    name="name"
                  />
                </div>
                <div className="mb-4">
                  <input
                    type="email"
                    id="email"
                    className="form-control"
                    placeholder="Your Email"
                    required
                    name="email"
                  />
                </div>
                <div className="mb-4">
                  <input
                    type="text"
                    id="phone"
                    className="form-control"
                    placeholder="Your Phone"
                    name="phone"
                  />
                </div>
                <div className="mb-4 mb20">
                  <textarea
                    name="message"
                    id="message"
                    className="form-control"
                    placeholder="Your Message"
                    required
                  ></textarea>
                </div>
                <div id="submit" className="mt20">
                  <input
                    type="submit"
                    id="send_message"
                    className="btn-main"
                    value={status === 'sending' ? 'Sending...' : 'Send Message'}
                    disabled={status === 'sending'}
                  />
                </div>
                {status === 'success' && (
                  <div className="mt-3 fw-600 text-dark">
                    Thank you! We&rsquo;ll get back to you soon.
                  </div>
                )}
                {status === 'error' && <div className="mt-3 fw-600 text-danger">{error}</div>}
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
