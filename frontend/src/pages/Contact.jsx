import PageHeader from '../components/PageHeader'
import ContactSection from '../components/ContactSection'

export default function Contact() {
  return (
    <>
      <PageHeader title="Contact Us" crumbs={[{ label: 'Contact' }]} />
      <ContactSection />
    </>
  )
}
