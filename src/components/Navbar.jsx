import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, Phone, ChevronDown, ArrowRight, FileText, Building2, Calculator, TrendingUp, Briefcase } from 'lucide-react'
import LogoMark from './LogoMark'
import './Navbar.css'

const serviceLinks = [
  { icon: FileText,   label: 'ITR Filing',         sub: 'For salaried & self-employed',    path: '/services' },
  { icon: Calculator, label: 'GST Returns',         sub: 'GSTR-1, 3B, 9 filing',           path: '/services' },
  { icon: Building2,  label: 'GST Registration',   sub: 'Get GSTIN in 3-5 days',          path: '/services' },
  { icon: TrendingUp, label: 'Startup Registration',sub: 'Pvt Ltd, LLP, OPC',              path: '/services' },
  { icon: Briefcase,  label: 'ROC Compliance',     sub: 'Annual filings & audit support',  path: '/services' },
  { icon: Calculator, label: 'TDS Filing',          sub: 'Quarterly returns 24Q/26Q',      path: '/services' },
]

const navLinks = [
  { label: 'Home',     path: '/',        hasMenu: false },
  { label: 'Services', path: '/services',hasMenu: true  },
  { label: 'About',    path: '/about',   hasMenu: false },
  { label: 'Pricing',  path: '/pricing', hasMenu: false },
  { label: 'Contact',  path: '/contact', hasMenu: false },
]

export default function Navbar() {
  const [scrolled,   setScrolled]   = useState(false)
  const [menuOpen,   setMenuOpen]   = useState(false)
  const [activeMenu, setActiveMenu] = useState(null)
  const location = useLocation()

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', fn, { passive: true })
    return () => window.removeEventListener('scroll', fn)
  }, [])

  useEffect(() => {
    setMenuOpen(false)
    setActiveMenu(null)
  }, [location])

  return (
    <header className={`navbar ${scrolled ? 'navbar--solid' : ''}`}>
      {/* Top Bar */}
      <div className="navbar__topbar">
        <div className="container navbar__topbar-inner">
          <span>🇮🇳 Trusted by 50,000+ Indians for Tax Filing &amp; Compliance</span>
          <div className="navbar__topbar-links">
            <a href="tel:+918800000000"><Phone size={12} /> +91 88000 00000</a>
            <span className="divider-v" />
            <a href="mailto:hello@cimplytax.in">hello@cimplytax.in</a>
          </div>
        </div>
      </div>

      {/* Main Nav */}
      <div className="navbar__main">
        <div className="container navbar__inner">
          {/* Logo */}
          <Link to="/" className="navbar__logo">
            <LogoMark variant="light" size={38} />
            <span className="logo-wordmark">Cimply<strong>Tax</strong></span>
          </Link>

          {/* Desktop Nav */}
          <nav className="navbar__links">
            {navLinks.map(link => (
              <div
                key={link.path}
                className="navbar__item"
                onMouseEnter={() => link.hasMenu && setActiveMenu(link.label)}
                onMouseLeave={() => setActiveMenu(null)}
              >
                <Link
                  to={link.path}
                  className={`navbar__link ${location.pathname === link.path ? 'active' : ''}`}
                >
                  {link.label}
                  {link.hasMenu && <ChevronDown size={14} className={`chevron ${activeMenu === link.label ? 'open' : ''}`} />}
                </Link>

                {/* Mega dropdown */}
                <AnimatePresence>
                  {link.hasMenu && activeMenu === link.label && (
                    <motion.div
                      className="navbar__dropdown"
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 8 }}
                      transition={{ duration: .18 }}
                    >
                      <div className="dropdown__header">
                        <p>Our Services</p>
                        <Link to="/services" className="dropdown__all">View all <ArrowRight size={13} /></Link>
                      </div>
                      <div className="dropdown__grid">
                        {serviceLinks.map(s => (
                          <Link key={s.label} to={s.path} className="dropdown__item">
                            <div className="dropdown__item-icon">
                              <s.icon size={16} />
                            </div>
                            <div>
                              <div className="dropdown__item-label">{s.label}</div>
                              <div className="dropdown__item-sub">{s.sub}</div>
                            </div>
                          </Link>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </nav>

          {/* Actions */}
          <div className="navbar__actions">
            <Link to="/contact" className="btn btn-outline btn-sm">Login</Link>
            <Link to="/contact" className="btn btn-primary btn-sm" id="nav-file-now">
              File Now <ArrowRight size={14} />
            </Link>
          </div>

          {/* Hamburger */}
          <button className="navbar__hamburger" onClick={() => setMenuOpen(p => !p)} id="nav-hamburger">
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div className="navbar__mobile"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: .25 }}>
            <div className="navbar__mobile-inner">
              {navLinks.map((link, i) => (
                <motion.div key={link.path}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * .05 }}>
                  <Link to={link.path} className={`navbar__mobile-link ${location.pathname === link.path ? 'active' : ''}`}>
                    {link.label}
                  </Link>
                </motion.div>
              ))}
              <div className="navbar__mobile-ctas">
                <Link to="/contact" className="btn btn-outline" style={{ flex: 1, justifyContent: 'center' }}>Login</Link>
                <Link to="/contact" className="btn btn-primary" style={{ flex: 1, justifyContent: 'center' }}>File Now</Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
