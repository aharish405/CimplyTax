import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import {
  ArrowRight, CheckCircle, Star, FileText, Building2, Calculator,
  TrendingUp, Shield, Users, Award, ChevronDown, ChevronUp,
  Briefcase, BarChart3, Globe, Zap, Lock, HeadphonesIcon, ArrowUpRight
} from 'lucide-react'
import './Home.css'

/* ─── Data ─────────────────────────────────────────────────────────────── */
const services = [
  { color: '#2250e8', bg: '#e8effe', title: 'Income Tax Filing',   sub: 'ITR-1 to ITR-7',            price: 'from ₹499', icon: FileText,      popular: true },
  { color: '#059669', bg: '#d1fae5', title: 'GST Returns',         sub: 'GSTR-1, 3B, 9, 9C',         price: 'from ₹999', icon: Calculator },
  { color: '#7c3aed', bg: '#ede9fe', title: 'GST Registration',    sub: 'GSTIN in 3-7 days',          price: 'from ₹1,499',icon: Building2 },
  { color: '#f97316', bg: '#ffedd5', title: 'Startup Registration',sub: 'Pvt Ltd, LLP, OPC',          price: 'from ₹5,499',icon: TrendingUp },
  { color: '#0891b2', bg: '#cffafe', title: 'ROC Compliance',      sub: 'Annual filings & audit',     price: 'from ₹8,999',icon: Briefcase },
  { color: '#2250e8', bg: '#e8effe', title: 'TDS Filing',          sub: '24Q, 26Q quarterly',         price: 'from ₹1,499',icon: BarChart3 },
  { color: '#059669', bg: '#d1fae5', title: 'Business Licenses',   sub: 'FSSAI, IEC, MSME',           price: 'from ₹999', icon: Globe },
  { color: '#7c3aed', bg: '#ede9fe', title: 'CA Consultation',     sub: '1-on-1, 60 min session',     price: '₹1,999',   icon: HeadphonesIcon },
]

const faqs = [
  { q: 'What documents are needed to file ITR?', a: "PAN, Form-16 (if salaried), bank statements, and investment proofs. Our system auto-populates most fields from your 26AS — you'll be surprised how little you need to type." },
  { q: 'How fast can you file my return?', a: 'Salaried returns with Form-16 are filed within 4 hours. Complex returns (capital gains, foreign income) take 1 business day — with a CA signature on every one.' },
  { q: 'Is my financial data safe here?', a: "We hold ISO 27001 certification and are SOC 2 compliant. 256-bit SSL, Indian servers, and a strict no-third-party-sharing policy. Yes, safer than your email." },
  { q: 'Can you handle IT notices?', a: 'Absolutely. We respond to 143(1), 148, and 142(1) notices. Our CAs can also represent you before the Assessing Officer when needed.' },
  { q: "Do you offer plans for businesses, not just individuals?", a: "Yes — we have plans covering GST, TDS, ROC and payroll for businesses of every size. Check our Pricing page or just chat with us." },
]

function FaqLine({ q, a, i }) {
  const [open, setOpen] = useState(false)
  return (
    <div className={`faqline ${open ? 'open' : ''}`}>
      <button onClick={() => setOpen(p => !p)} id={`faq-q-${i}`}>
        <span>{q}</span>
        {open ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
      </button>
      <AnimatePresence>
        {open && (
          <motion.p initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }} transition={{ duration: .2 }}>
            {a}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  )
}

export default function Home() {
  const [activeSeg, setActiveSeg] = useState(0)
  const segs = [
    { id: 'ind',  label: '👤 Individuals',       color: '#2250e8' },
    { id: 'sme',  label: '🏢 Small Businesses',  color: '#059669' },
    { id: 'ent',  label: '🏛 Enterprise',         color: '#7c3aed' },
  ]

  const segContent = [
    {
      headline: 'File your taxes in the time it takes to drink a coffee.',
      sub: 'Upload Form-16, let our AI pull your 26AS, have a CA review it — done. Most salaried returns filed in under 4 hours.',
      items: ['Auto-fill from 26AS & Form-16', 'Deductions you might have missed', 'CA review before every submission', 'Maximum refund, always'],
      cta: 'File My ITR', link: '/contact',
    },
    {
      headline: 'GST, TDS, payroll — your full compliance stack in one place.',
      sub: 'Monthly filings, quarterly TDS, annual ROC — we handle the calendar so you can handle your business.',
      items: ['GSTR-1, 3B, 9 every month', 'TDS computation & quarterly filing', 'Payroll + PF/ESI compliance', 'Dedicated CA point of contact'],
      cta: 'See SME Plans', link: '/pricing',
    },
    {
      headline: 'Compliance that scales as fast as your business does.',
      sub: 'Multi-entity dashboards, custom SLAs, ERP integrations, and a team of CAs dedicated to your account.',
      items: ['Multi-entity management', 'Custom SLA & audit timelines', 'ERP/API integration', 'Board-ready compliance reports'],
      cta: 'Talk to Sales', link: '/contact',
    },
  ]
  const seg = segContent[activeSeg]

  return (
    <div className="home">

      {/* ─── HERO ──────────────────────────────────────────────────────── */}
      <section className="hero2">
        <div className="hero2__noise" />

        <div className="container">
          <div className="hero2__top">
            <div className="hero2__badge">
              <span className="hero2__badge-live" /> FY 2025-26 filing is open
            </div>

            <motion.h1 className="hero2__h1"
              initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }}
              transition={{ duration: .65 }}>
              Taxes sorted.<br />
              <span>Business compliant.</span><br />
              <em>You, stress-free.</em>
            </motion.h1>

            <motion.p className="hero2__lead"
              initial={{ opacity: 0 }} animate={{ opacity: 1 }}
              transition={{ duration: .7, delay: .2 }}>
              CimplyTax is the CA-backed platform where individuals, freelancers and businesses across India get their taxes filed — fast, right, and without the anxiety.
            </motion.p>
          </div>

          {/* Segment selector */}
          <motion.div className="hero2__tabs"
            initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
            transition={{ delay: .35 }}>
            {segs.map((s, i) => (
              <button key={s.id} className={`hero2__tab ${activeSeg === i ? 'active' : ''}`}
                style={activeSeg === i ? { borderColor: s.color, color: s.color, background: `${s.color}10` } : {}}
                onClick={() => setActiveSeg(i)} id={`seg-${s.id}`}>
                {s.label}
              </button>
            ))}
          </motion.div>

          <AnimatePresence mode="wait">
            <motion.div className="hero2__panel"
              key={activeSeg}
              initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }} transition={{ duration: .2 }}>
              <div className="hero2__panel-left">
                <p className="hero2__panel-headline" style={{ color: segs[activeSeg].color }}>
                  {seg.headline}
                </p>
                <p className="hero2__panel-sub">{seg.sub}</p>
                <ul className="hero2__panel-list">
                  {seg.items.map(item => (
                    <li key={item}>
                      <CheckCircle size={14} style={{ color: segs[activeSeg].color }} />
                      {item}
                    </li>
                  ))}
                </ul>
                <Link to={seg.link} className="btn btn-primary btn-lg"
                  style={{ background: segs[activeSeg].color, boxShadow: `0 6px 24px ${segs[activeSeg].color}35` }}>
                  {seg.cta} <ArrowRight size={15} />
                </Link>
              </div>

              {/* Stats column */}
              <div className="hero2__panel-right">
                <div className="hero2__stat-card">
                  <div className="hero2__refund-label">Avg. refund secured</div>
                  <div className="hero2__refund-val">₹42,000 <span>+</span></div>
                  <div className="hero2__refund-note">Per client who switched to CimplyTax</div>
                </div>
                <div className="hero2__mini-stats">
                  {[
                    { v: '50K+', l: 'Clients' },
                    { v: '2L+',  l: 'Returns filed' },
                    { v: '98%',  l: 'Satisfaction' },
                    { v: '4 hr', l: 'Avg turnaround' },
                  ].map(s => (
                    <div key={s.l} className="hero2__mini-stat">
                      <strong>{s.v}</strong>
                      <span>{s.l}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Trust logos bar */}
        <div className="hero2__trust-bar">
          <div className="container hero2__trust-inner">
            <span>As seen in</span>
            {['Economic Times', 'YourStory', 'Inc42', 'Entrackr', 'NASSCOM'].map(b => (
              <div key={b} className="hero2__trust-logo">{b}</div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── SERVICES (horizontal scrollable) ──────────────────────────── */}
      <section className="section">
        <div className="container">
          <div className="svc2-head">
            <div>
              <span className="section-label">What we do</span>
              <h2 className="section-title">Everything you need,<br />nothing you don't.</h2>
            </div>
            <Link to="/services" className="btn btn-outline svc2-see-all">
              All services <ArrowUpRight size={15} />
            </Link>
          </div>

          <div className="svc2-list">
            {services.map((s, i) => (
              <motion.div key={s.title} className="svc2-item"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * .05 }}>
                <div className="svc2-item__left">
                  <div className="svc2-item__num">0{i + 1}</div>
                  <div className="svc2-item__icon" style={{ background: s.bg, color: s.color }}>
                    <s.icon size={18} />
                  </div>
                  <div>
                    <div className="svc2-item__title">
                      {s.title}
                      {s.popular && <span className="svc2-popular">Popular</span>}
                    </div>
                    <div className="svc2-item__sub">{s.sub}</div>
                  </div>
                </div>
                <div className="svc2-item__right">
                  <span className="svc2-item__price">{s.price}</span>
                  <Link to="/services" className="svc2-item__arrow">
                    <ArrowUpRight size={16} />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── TRUST (big numbers, not cards) ────────────────────────────── */}
      <section className="trust2 section bg-surface">
        <div className="container trust2__wrap">
          <div className="trust2__left">
            <span className="section-label">The numbers</span>
            <h2 className="section-title">We've done this<br />a <em>lot</em> of times.</h2>
            <p className="section-subtitle" style={{ marginBottom: 32 }}>Eight years of filings. Hundreds of CAs. Thousands of notices handled. We've probably seen your exact situation before.</p>
            <div className="trust2__proof">
              <Shield size={16} /> ISO 27001 Certified &nbsp;·&nbsp;
              <Lock size={16} /> SOC 2 Compliant &nbsp;·&nbsp;
              <Award size={16} /> NASSCOM Member
            </div>
          </div>
          <div className="trust2__right">
            {[
              { n: '50,000+', l: 'individuals and businesses trust us with their taxes.' },
              { n: '₹280 Cr+', l: 'in total tax refunds successfully claimed for our clients.' },
              { n: '2 lakh+',  l: 'income tax, GST and compliance filings completed.' },
              { n: '98.4%',    l: 'client satisfaction rate, measured via NPS surveys.' },
            ].map((item, i) => (
              <motion.div key={i} className="trust2__stat"
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * .09 }}>
                <div className="trust2__stat-n">{item.n}</div>
                <div className="trust2__stat-l">{item.l}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── HOW IT WORKS (timeline style) ─────────────────────────────── */}
      <section className="section">
        <div className="container">
          <div className="hiw-head">
            <span className="section-label">The process</span>
            <h2 className="section-title">From documents to done<br />in four steps.</h2>
          </div>
          <div className="hiw-timeline">
            {[
              { n: '1', title: 'Upload your documents', body: 'Drop your Form-16, bank statements, or investment proofs. Our portal accepts PDF, Excel, and even WhatsApp photos.' },
              { n: '2', title: 'We review & prepare', body: 'A qualified CA goes through your data, optimizes deductions, and prepares the computation — no guesswork.' },
              { n: '3', title: 'You check & approve', body: "We share a clear summary before filing anything. You're always in the loop, never in the dark." },
              { n: '4', title: 'Filed. Done. Acknowledged.', body: 'We file on the portal and send you the acknowledgement. Track your refund in real time.' },
            ].map((step, i) => (
              <motion.div key={i} className="hiw-step"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * .1 }}>
                <div className="hiw-step__num">{step.n}</div>
                <div className="hiw-step__content">
                  <h3>{step.title}</h3>
                  <p>{step.body}</p>
                  {i < 3 && <div className="hiw-step__connector" />}
                </div>
              </motion.div>
            ))}
          </div>
          <div className="hiw-cta">
            <Link to="/contact" className="btn btn-primary btn-lg">Get started today <ArrowRight size={15} /></Link>
            <span>Free consultation · No credit card needed</span>
          </div>
        </div>
      </section>

      {/* ─── TESTIMONIALS (editorial style) ────────────────────────────── */}
      <section className="section bg-surface">
        <div className="container">
          <div className="testi2-head">
            <span className="section-label">What clients say</span>
            <h2 className="section-title">Real people.<br />Real results.</h2>
          </div>
          <div className="testi2-grid">
            {/* Feature testimonial */}
            <motion.div className="testi2-feature"
              initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
              <div className="testi2-feature__quote">
                "I was paying ₹38,000 in taxes. CimplyTax found deductions I didn't know I had — I paid ₹11,000 and got a ₹2,400 refund. That's a CA you can actually trust."
              </div>
              <div className="testi2-feature__author">
                <div className="testi2-avatar" style={{ background: '#2250e8' }}>RI</div>
                <div>
                  <strong>Ramesh Iyer</strong>
                  <span>Software Engineer · Bengaluru</span>
                </div>
                <div className="testi2-stars">
                  {[...Array(5)].map((_, j) => <Star key={j} size={12} fill="#f59e0b" color="#f59e0b" />)}
                </div>
              </div>
            </motion.div>

            {/* Secondary testimonials */}
            <div className="testi2-secondary">
              {[
                { initials: 'PM', bg: '#059669', name: 'Priya Mehta', role: 'Founder · Mumbai', text: 'GST on time, every time. Our compliance cost is down 40% since we switched.' },
                { initials: 'AK', bg: '#7c3aed', name: 'Arjun Khanna', role: 'Co-founder · Delhi',  text: 'Pvt Ltd registered in 12 days. Completely online. Zero office visits.' },
                { initials: 'SR', bg: '#0891b2', name: 'Sunitha Reddy', role: 'Freelancer · Hyderabad', text: 'Foreign client income + DTAA filing. CimplyTax handled it perfectly.' },
              ].map((t, i) => (
                <motion.div key={t.name} className="testi2-mini"
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * .1 }}>
                  <p>"{t.text}"</p>
                  <div className="testi2-mini__author">
                    <div className="testi2-avatar sm" style={{ background: t.bg }}>{t.initials}</div>
                    <div>
                      <strong>{t.name}</strong>
                      <span>{t.role}</span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ─── FAQ ────────────────────────────────────────────────────────── */}
      <section className="section">
        <div className="container faq2-wrap">
          <div className="faq2-left">
            <span className="section-label">FAQs</span>
            <h2 className="section-title">A few things<br />people usually ask.</h2>
            <p className="section-subtitle">Didn't find your answer? Just WhatsApp us — we respond in minutes.</p>
            <Link to="/contact" className="btn btn-primary" style={{ marginTop: 28 }}>
              Ask us directly <ArrowRight size={14} />
            </Link>
          </div>
          <div className="faq2-right">
            {faqs.map((f, i) => <FaqLine key={i} q={f.q} a={f.a} i={i} />)}
          </div>
        </div>
      </section>

      {/* ─── BOTTOM CTA ──────────────────────────────────────────────────── */}
      <section className="cta2">
        <div className="container cta2__inner">
          <div className="cta2__content">
            <h2>Your taxes aren't going to file themselves.</h2>
            <p>Join 50,000 Indians who stopped worrying about tax season. Get your free consultation today — no commitment, no jargon.</p>
            <div className="cta2__btns">
              <Link to="/contact" className="btn btn-white btn-xl">Start for Free <ArrowRight size={17} /></Link>
              <Link to="/pricing" className="btn btn-ghost btn-lg">See Pricing</Link>
            </div>
          </div>
          <div className="cta2__deco">
            <div className="cta2__deco-circle c1" />
            <div className="cta2__deco-circle c2" />
            <div className="cta2__deco-number">₹</div>
          </div>
        </div>
      </section>
    </div>
  )
}
