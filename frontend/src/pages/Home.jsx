import HomeHero from '../sections/HomeHero'
import Ticker from '../sections/Ticker'
import AboutBlock from '../components/AboutBlock'
import HomeServices from '../sections/HomeServices'
import HomeTeam from '../sections/HomeTeam'
import HomeFaq from '../sections/HomeFaq'
import HomeVideo from '../sections/HomeVideo'
import Home3DChair from '../sections/Home3DChair'
import HomeTestimonials from '../sections/HomeTestimonials'
import ContactSection from '../components/ContactSection'

export default function Home() {
  return (
    <>
      <HomeHero />
      <Ticker />
      <AboutBlock />
      <HomeServices />
      <HomeTeam />
      <HomeFaq />
      <HomeVideo />
      <Home3DChair />
      <HomeTestimonials />
      <ContactSection />
    </>
  )
}
