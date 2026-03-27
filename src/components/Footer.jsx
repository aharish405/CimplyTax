import { Link } from 'react-router-dom'
import { Mail, Phone, MapPin, Shield, Award, Lock } from 'lucide-react'
import LogoMark from './LogoMark'
import './Footer.css'

const SocialIcons = {
  LinkedIn: () => <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z"/><circle cx="4" cy="4" r="2"/></svg>,
  Twitter:  () => <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"/></svg>,
  Facebook: () => <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>,
  Instagram:() => <svg width="16" height="16" viewBox="0 0 24 24" stroke="currentColor" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>,
}

const cols = [
  { title: 'Services', links: [
    { label: 'Income Tax Filing', path: '/services' },
    { label: 'GST Registration', path: '/services' },
    { label: 'GST Returns', path: '/services' },
    { label: 'Startup Registration', path: '/services' },
    { label: 'ROC Compliance', path: '/services' },
    { label: 'TDS Filing', path: '/services' },
  ]},
  { title: 'Company', links: [
    { label: 'About Us', path: '/about' },
    { label: 'Careers', path: '#' },
    { label: 'Blog', path: '#' },
    { label: 'Press', path: '#' },
    { label: 'Pricing', path: '/pricing' },
    { label: 'Contact', path: '/contact' },
  ]},
  { title: 'Legal', links: [
    { label: 'Privacy Policy', path: '#' },
    { label: 'Terms of Service', path: '#' },
    { label: 'Refund Policy', path: '#' },
    { label: 'Security', path: '#' },
  ]},
]

const trustBadges = [
  { icon: Shield, label: 'ISO 27001 Certified' },
  { icon: Lock,   label: 'SOC 2 Compliant' },
  { icon: Award,  label: 'NASSCOM Member' },
]

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__upper">
        <div className="container footer__upper-inner">
          {/* Brand */}
          <div className="footer__brand">
            <Link to="/" className="footer__logo">
              <LogoMark variant="dark" size={38} />
              <span className="footer__logo-name">Cimply<strong>Tax</strong></span>
            </Link>
            <p className="footer__tagline">
              India's most trusted platform for ITR filing, GST, startup registration, and company compliance. Serving 50,000+ clients since 2018.
            </p>
            <div className="footer__trust-badges">
              {trustBadges.map(b => (
                <div key={b.label} className="footer__trust-badge">
                  <b.icon size={13} /> {b.label}
                </div>
              ))}
            </div>
            <div className="footer__socials">
              {Object.entries(SocialIcons).map(([name, Icon]) => (
                <a key={name} href="#" aria-label={name} className="footer__social-link">
                  <Icon />
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          {cols.map(col => (
            <div key={col.title} className="footer__col">
              <h4 className="footer__col-title">{col.title}</h4>
              <ul className="footer__col-links">
                {col.links.map(l => (
                  <li key={l.label}>
                    <Link to={l.path} className="footer__col-link">{l.label}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Contact */}
          <div className="footer__col">
            <h4 className="footer__col-title">Contact</h4>
            <ul className="footer__contact-list">
              <li><Phone size={13} /><a href="tel:+918800000000">+91 88000 00000</a></li>
              <li><Mail size={13} /><a href="mailto:hello@cimplytax.in">hello@cimplytax.in</a></li>
              <li><MapPin size={13} /><span>Prestige Tower, MG Road,<br />Bengaluru - 560001</span></li>
            </ul>
            <div className="footer__newsletter">
              <p>Tax updates to your inbox</p>
              <div className="footer__newsletter-form">
                <input type="email" placeholder="Enter email" id="footer-newsletter-email" />
                <button className="btn btn-primary btn-sm">Go</button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="footer__lower">
        <div className="container footer__lower-inner">
          <p>© {new Date().getFullYear()} CimplyTax Technologies Pvt. Ltd. All rights reserved. | CIN: U74999KA2018PTC123456</p>
          <div className="footer__lower-links">
            <a href="#">Privacy</a><a href="#">Terms</a><a href="#">Sitemap</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
