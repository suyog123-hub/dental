import { useEffect, useState } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import Header from './Header'
import Footer from './Footer'
import SidePanel from './SidePanel'
import BackToTop from './BackToTop'
import Loader from './Loader'
import ScrollProgress from './ScrollProgress'
import useWow from '../hooks/useWow'
import useTilt from '../hooks/useTilt'

export default function Layout() {
  const [isMobile, setIsMobile] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [panelOpen, setPanelOpen] = useState(false)
  const location = useLocation()

  useWow(location.pathname)
  useTilt(location.pathname)

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 992px)')
    const onChange = () => {
      setIsMobile(mq.matches)
      if (!mq.matches) setMenuOpen(false)
    }
    onChange()
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  useEffect(() => {
    document.body.classList.toggle('no-scroll', panelOpen)
    return () => document.body.classList.remove('no-scroll')
  }, [panelOpen])

  // Close overlays and jump to the top whenever a new page is opened.
  useEffect(() => {
    setMenuOpen(false)
    setPanelOpen(false)
    const root = document.documentElement
    const previous = root.style.scrollBehavior
    root.style.scrollBehavior = 'auto'
    window.scrollTo(0, 0)
    root.style.scrollBehavior = previous
  }, [location.pathname])

  return (
    <>
      <Loader />
      <ScrollProgress />
      <div id="wrapper">
        <BackToTop />
        <Header
          isMobile={isMobile}
          menuOpen={menuOpen}
          onToggleMenu={() => setMenuOpen((v) => !v)}
          onOpenPanel={() => setPanelOpen(true)}
        />
        <div className="no-bottom no-top" id="content">
          <div id="top" />
          <Outlet />
        </div>
        <Footer />
      </div>
      <SidePanel open={panelOpen} onClose={() => setPanelOpen(false)} />
    </>
  )
}
