import { useEffect, useState } from 'react'
import PageHeader from '../components/PageHeader'
import { api } from '../api'

const timeSlots = ['10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00', '17:00', '18:00', '19:00', '20:00']

const fallbackServices = [
  'General Dentistry',
  'Cosmetic Dentistry',
  'Pediatric Dentistry',
  'Restorative Dentistry',
  'Preventive Dentistry',
  'Orthodontics',
]

export default function Booking() {
  const [services, setServices] = useState(fallbackServices)
  const [status, setStatus] = useState('idle')
  const [error, setError] = useState('')
  const today = new Date().toISOString().split('T')[0]

  useEffect(() => {
    let cancelled = false
    api
      .getServices()
      .then((data) => {
        if (!cancelled && data.length) setServices(data.map((service) => service.name))
      })
      .catch(() => {
        // keep the fallback list when the API is unreachable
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
      await api.createAppointment(payload)
      form.reset()
      setStatus('success')
    } catch (err) {
      setError(err.message)
      setStatus('error')
    }
  }

  return (
    <>
      <PageHeader title="Book Appointment" crumbs={[{ label: 'Book Appointment' }]} />
      <section>
        <div className="container relative z-2">
          <div className="row g-4 gx-5 justify-content-between">
            <div className="col-lg-6">
              <div className="relative">
                <form name="bookingForm" id="booking_form" onSubmit={onSubmit}>
                  <div className="row g-4">
                    <div className="col-lg-12">
                      <h3 className="mb-3">
                        <i className="fa fa-envelope-o id-color me-2" /> Book Your Appointment
                      </h3>
                      <p>
                        Book your appointment today for expert dental care tailored to your needs.
                        Healthy, beautiful smiles start with a simple step, schedule now!
                      </p>
                      <div className="relative">
                        <select name="service" id="service" className="form-control" required defaultValue="">
                          <option disabled value="">
                            Select Service
                          </option>
                          {services.map((service) => (
                            <option value={service} key={service}>
                              {service}
                            </option>
                          ))}
                        </select>
                        <i className="absolute top-0 end-0 id-color pt-3 pe-3 icofont-simple-down" />
                      </div>
                    </div>
                    <div className="col-lg-6">
                      <div id="date" className="relative input-group date">
                        <i className="absolute top-0 end-0 id-color pt-3 pe-3 icofont-calendar" />
                        <input className="form-control" type="date" min={today} required name="date" />
                      </div>
                    </div>
                    <div className="col-lg-6">
                      <div className="relative">
                        <select name="time" id="time" className="form-control" required defaultValue="">
                          <option disabled value="">
                            Select Time
                          </option>
                          {timeSlots.map((slot) => (
                            <option value={slot} key={slot}>
                              {slot}
                            </option>
                          ))}
                        </select>
                        <i className="absolute top-0 end-0 id-color pt-3 pe-3 icofont-simple-down" />
                      </div>
                    </div>
                    <div className="col-lg-4">
                      <input type="text" id="name" placeholder="Name" className="form-control" required name="name" />
                    </div>
                    <div className="col-lg-4">
                      <input type="email" id="email" placeholder="Email" className="form-control" required name="email" />
                    </div>
                    <div className="col-lg-4">
                      <input type="text" id="phone" placeholder="Phone" className="form-control" required name="phone" />
                    </div>
                    <div className="col-lg-12">
                      <textarea name="message" id="message" className="form-control" placeholder="Message" />
                    </div>
                    <div className="col-lg-12">
                      <div id="submit">
                        <input
                          type="submit"
                          id="send_message"
                          className="btn-main"
                          value={status === 'sending' ? 'Sending...' : 'Send Appointment'}
                          disabled={status === 'sending'}
                        />
                      </div>
                      {status === 'success' && (
                        <div className="mt-3 fw-600 text-dark">
                          Thank you! Your appointment request has been received. We&rsquo;ll confirm
                          it shortly.
                        </div>
                      )}
                      {status === 'error' && <div className="mt-3 fw-600 text-danger">{error}</div>}
                    </div>
                  </div>
                </form>
              </div>
            </div>
            <div className="col-lg-6">
              <div
                className="h-100 rounded-1 relative"
                style={{
                  backgroundImage: 'url(/images/misc/s4.webp)',
                  backgroundPosition: 'center',
                  backgroundSize: 'cover',
                  minHeight: '420px',
                }}
              >
                <div className="bg-blur text-light shadow-1 abs start-10 bottom-10 p-4 rounded-1 overflow-hidden z-2">
                  <div className="d-flex justify-content-center">
                    <i className="fs-60 text-white icon_clock" />
                    <div className="ms-3">
                      <h4 className="mb-0">Opening Hours</h4>
                      Mon to Sat 08:00 - 20:00
                    </div>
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
