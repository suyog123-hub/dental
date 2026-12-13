import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { navItems } from '../data'

export default function Header({ isMobile, menuOpen, onToggleMenu, onOpenPanel }) {
  const [scrolled, setScrolled] = useState(false)
  const [hidden, setHidden] = useState(false)
  const lastY = useRef(0)

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY
      setScrolled(y > 20)
      if (y > lastY.current && y > 80) setHidden(true)
      else if (y < lastY.current) setHidden(false)
      lastY.current = y
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const classes = [hidden ? 'scroll-down' : 'nav-up', 'transparent', 'header-light']
  if (isMobile) {
    classes.push('header-mobile')
  } else if (scrolled) {
    classes.push('smaller')
  }
  if (menuOpen) classes.push('menu-open')

  return (
    <header
      className={classes.join(' ')}
      style={menuOpen && isMobile ? { height: '100vh' } : undefined}
      data-base-class="transparent header-light nav-up"
    >
      <div className="container">
        <div className="row">
          <div className="col-md-12">
            <div className="de-flex sm-pt10">
              <div className="de-flex-col">
                <div id="logo">
                  <Link to="/">
                    <img className="logo-main logo" src="/images/logo-white.webp" alt="Dentia" />
                    <img className="logo-scroll logo-2" src="/images/logo-black.webp" alt="Dentia" />
                    <img className="logo-mobile" src="/images/logo-black.webp" alt="Dentia" />
                  </Link>
                </div>
              </div>
              <div className="de-flex-col header-col-mid">
                <ul id="mainmenu">
                  {navItems.map((item) => (
                    <li key={item.label}>
                      <Link className="menu-item" to={item.href === '#' ? '#' : item.href}>
                        {item.label}
                      </Link>
                      {item.children && (
                        <ul>
                          {item.children.map((child) => (
                            <li key={child.label}>
                              <Link to={child.href}>{child.label}</Link>
                            </li>
                          ))}
                        </ul>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="de-flex-col">
                <div className="menu_side_area">
                  <Link className="btn-main fx-slide" to="/booking">
                    <span>Book Appointment</span>
                  </Link>
                  <span
                    id="menu-btn"
                    className={menuOpen ? 'menu-open' : ''}
                    onClick={onToggleMenu}
                    role="button"
                    tabIndex={0}
                    aria-label="Toggle menu"
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') onToggleMenu()
                    }}
                  />
                </div>
                <div id="btn-extra" onClick={onOpenPanel} role="button" tabIndex={0} aria-label="Open side panel">
                  <span />
                  <span />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}
