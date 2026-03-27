import { useState } from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { CheckCircle, ArrowRight, Star, Zap, Building2, Users } from 'lucide-react'
import './Pricing.css'

const plans = [
  {
    name: 'Solo', icon: Star, iconColor: '#2250e8', iconBg: '#e8effe',
    desc: 'For salaried individuals and simple tax needs.',
    price: '499', period: 'one-time', highlight: false,
    features: ['ITR-1 / ITR-2 Filing', 'Up to 2 Form 16s', 'Deduction optimization', 'Acknowledgement in 24h', 'Email support', 'CA-reviewed'],
    excluded: ['Capital gains', 'Business income', 'Priority support'],
    cta: 'Get Started', ctaColor: null,
  },
  {
    name: 'Professional', icon: Zap, iconColor: '#fff', iconBg: 'rgba(255,255,255,.18)',
    desc: 'For freelancers, professionals, and investors.',
    price: '1,999', period: 'one-time', highlight: true, badge: 'Most Popular',
    features: ['ITR-1 to ITR-4', 'Capital gains (equity, MF, property)', 'Advance tax planning', 'Foreign income & DTAA relief', '80C/D full optimization', '4-hour priority filing', 'Phone + chat + email support', 'TDS challan verification'],
    excluded: ['Balance sheet prep', 'Audit representation'],
    cta: 'Get Started', ctaColor: null,
  },
  {
    name: 'Business', icon: Building2, iconColor: '#059669', iconBg: '#d1fae5',
    desc: 'Complete compliance package for companies.',
    price: '7,999', period: 'per year', highlight: false,
    features: ['ITR-5 / ITR-6 filing', 'GST returns (12 months)', 'TDS filing (4 quarters)', 'Annual ROC compliance', 'Balance sheet review', 'Dedicated CA manager', 'Audit support', 'Monthly CA calls'],
    excluded: [],
    cta: 'Contact Sales', ctaColor: '#059669',
  },
]

const addons = [
  { name: 'GST Registration',           price: '1,499' },
  { name: 'Pvt Ltd Incorporation',       price: '6,999' },
  { name: 'LLP Registration',            price: '5,499' },
  { name: 'CA Consultation (60 min)',    price: '1,999' },
  { name: 'IT Notice Reply & Response',  price: '3,999' },
  { name: 'Advance Tax Planning',        price: '2,999' },
  { name: 'MSME / Udyam Registration',   price: '999' },
  { name: 'FSSAI Basic License',         price: '2,499' },
]

const faqs = [
  { q: 'Are there any hidden charges?', a: 'No hidden charges whatsoever. The price you see is the final price (+ 18% GST). No surprises ever.' },
  { q: 'Can I upgrade my plan later?', a: 'Yes. You can upgrade at any time and we will adjust billing proportionally.' },
  { q: 'Is the Business plan billed monthly or annually?', a: 'The Business plan is an annual plan that covers all compliance for one full financial year.' },
  { q: 'Do you offer discounts for CA or CA-firm referrals?', a: 'Yes! We have a CA partner program with special pricing. Contact us at partners@cimplytax.in.' },
]

export default function Pricing() {
  const [openFaq, setOpenFaq] = useState(null)

  return (
    <div className="pricing-page">
      <section className="page-hero">
        <div className="container">
          <motion.div className="page-hero__inner" style={{ maxWidth: '100%', textAlign: 'center' }} initial={{ opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .6 }}>
            <span className="section-eyebrow">Transparent Pricing</span>
            <h1 className="page-hero__title">Simple, Honest Pricing.<br /><span>No Surprises.</span></h1>
            <p className="page-hero__subtitle" style={{ margin: '0 auto' }}>Choose the plan that fits your needs. All plans include CA-reviewed filing and acknowledgement guarantee.</p>
          </motion.div>
        </div>
      </section>

      {/* Plans */}
      <section className="section">
        <div className="container">
          <div className="pricing-grid">
            {plans.map((p, i) => (
              <motion.div key={p.name} className={`pricing-card ${p.highlight ? 'pricing-card--highlight' : ''}`}
                initial={{ opacity: 0, y: 36 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }} transition={{ delay: i * .1 }}>
                {p.badge && <div className="pricing-popular">{p.badge}</div>}
                <div className="pricing-card__icon" style={{ background: p.iconBg, color: p.iconColor }}>
                  <p.icon size={22} />
                </div>
                <div className="pricing-card__name">{p.name}</div>
                <p className="pricing-card__desc">{p.desc}</p>
                <div className="pricing-price">
                  <span className="price-currency">₹</span>
                  <span className="price-amount">{p.price}</span>
                  <span className="price-period">/{p.period}</span>
                </div>
                <Link to="/contact" className={`btn pricing-card__cta ${p.highlight ? 'btn-white' : 'btn-primary'}`}
                  style={p.ctaColor ? { background: p.ctaColor } : {}}>
                  {p.cta} <ArrowRight size={15} />
                </Link>
                <div className="pricing-features">
                  <div className="pricing-features-label">What's included</div>
                  {p.features.map(f => (
                    <div key={f} className="pf-item included">
                      <CheckCircle size={14} color={p.highlight ? '#34d399' : '#10b981'} />
                      <span>{f}</span>
                    </div>
                  ))}
                  {p.excluded.map(f => (
                    <div key={f} className="pf-item excluded">
                      <div className="pf-x">✕</div>
                      <span>{f}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Add-ons */}
      <section className="section bg-surface">
        <div className="container">
          <div className="text-center" style={{ marginBottom: 40 }}>
            <span className="section-eyebrow">À La Carte</span>
            <h2 className="section-title">Additional <span>Services</span></h2>
            <p className="section-subtitle" style={{ margin: '0 auto' }}>Only pay for what you need — no bundles required.</p>
          </div>
          <div className="addons-grid">
            {addons.map((a, i) => (
              <motion.div key={a.name} className="addon-row"
                initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }} transition={{ delay: i * .06 }}>
                <span className="addon-row__name">{a.name}</span>
                <div className="addon-row__right">
                  <span className="addon-row__price">₹{a.price}</span>
                  <Link to="/contact" className="btn btn-outline btn-sm">Add</Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section">
        <div className="container" style={{ maxWidth: 720 }}>
          <div className="text-center" style={{ marginBottom: 36 }}>
            <h2 className="section-title">Pricing <span>FAQs</span></h2>
          </div>
          <div className="pfaq-list">
            {faqs.map((f, i) => (
              <motion.div key={i} className={`pfaq-item ${openFaq === i ? 'open' : ''}`}
                initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }} transition={{ delay: i * .07 }}>
                <button className="pfaq-q" onClick={() => setOpenFaq(openFaq === i ? null : i)}>
                  <span>{f.q}</span><span>{openFaq === i ? '−' : '+'}</span>
                </button>
                {openFaq === i && (
                  <div className="pfaq-a"><p>{f.a}</p></div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Enterprise CTA */}
      <section className="section bg-navy text-center">
        <div className="container">
          <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <Users size={40} color="#93b4fc" style={{ margin: '0 auto 20px' }} />
            <h2 style={{ fontSize: 'clamp(1.5rem,3vw,2.25rem)', fontWeight: 900, color: 'white', marginBottom: 12, letterSpacing: '-.03em' }}>
              Need a Custom <span style={{ color: '#93b4fc' }}>Enterprise Plan?</span>
            </h2>
            <p style={{ color: 'rgba(255,255,255,.6)', marginBottom: 32, fontSize: '1.0625rem' }}>We serve large enterprises with custom SLAs, dedicated CA teams, and ERP integrations.</p>
            <Link to="/contact" className="btn btn-primary btn-xl">Talk to Sales <ArrowRight size={18} /></Link>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
