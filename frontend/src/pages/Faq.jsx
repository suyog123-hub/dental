import { useState } from 'react'
import PageHeader from '../components/PageHeader'
import Accordion from '../components/Accordion'
import { faqs } from '../data'

const tabs = ['General Care', 'Cosmetic Dentistry', 'Restorative Dentistry', 'Insurance & Appointments']

export default function Faq() {
  const [activeTab, setActiveTab] = useState(0)

  return (
    <>
      <PageHeader title="FAQ" crumbs={[{ label: 'FAQ' }]} />
      <section>
        <div className="container">
          <div className="row g-4 gx-5 justify-content-center wow fadeInUp">
            <div className="col-lg-12">
              <div className="de-tab plain">
                <ul className="d-tab-nav mb-4 border-bottom pb-4 d-flex justify-content-between">
                  {tabs.map((tab, i) => (
                    <li
                      key={tab}
                      className={i === activeTab ? 'active-tab' : ''}
                      onClick={() => setActiveTab(i)}
                    >
                      {tab}
                    </li>
                  ))}
                </ul>
                <div className="d-tab-content text-start py-4">
                  <Accordion key={activeTab} items={faqs} idPrefix={`faq-tab-${activeTab}`} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
