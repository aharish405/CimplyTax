import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { Target, Eye, Heart, TrendingUp, ArrowRight, CheckCircle } from 'lucide-react'
import './About.css'

const team = [
  { name: 'Vikram Anand',    role: 'Founder & CEO',             bg: '#2250e8', initials: 'VA', qual: 'CA, MBA (Finance)',  exp: '15+ yrs' },
  { name: 'Deepa Krishnan', role: 'Head of Tax Practice',       bg: '#059669', initials: 'DK', qual: 'CA, CPA',            exp: '12+ yrs' },
  { name: 'Rohan Mehta',    role: 'CTO',                        bg: '#7c3aed', initials: 'RM', qual: 'B.Tech IIT, MBA',    exp: '10+ yrs' },
  { name: 'Ananya Iyer',    role: 'VP – Compliance',            bg: '#0891b2', initials: 'AI', qual: 'CS, LLB',            exp: '11+ yrs' },
  { name: 'Srinivas Rao',   role: 'Head of GST Division',       bg: '#f97316', initials: 'SR', qual: 'CA, DISA',           exp: '9+ yrs' },
  { name: 'Preethi Nair',   role: 'Client Success Lead',        bg: '#2250e8', initials: 'PN', qual: 'MBA (HR)',            exp: '7+ yrs' },
]

const milestones = [
  { year: '2018', event: 'Founded in Bengaluru with a team of 5 expert CAs and a vision to simplify Indian compliance.' },
  { year: '2019', event: 'Crossed 5,000 ITR filings. Launched GST registration and return filing services.' },
  { year: '2020', event: 'Scaled to 20,000+ clients with 100% digital, contact-free filing during the pandemic.' },
  { year: '2021', event: 'Launched Startup Registration and ROC Compliance division serving 500+ companies.' },
  { year: '2022', event: 'Achieved ISO 27001 certification. Active client base crossed 35,000.' },
  { year: '2023', event: 'Expanded to 12 cities. Launched AI-assisted tax computation engine (patent pending).' },
  { year: '2024', event: '50,000+ clients. NASSCOM member. Raised Series A. Launched enterprise compliance dashboard.' },
]

const values = [
  { icon: Target,    title: 'Accuracy First',       desc: 'Every filing reviewed by a qualified CA. Zero-error guarantee backed by our accuracy pledge.' },
  { icon: Eye,       title: 'Full Transparency',     desc: 'No hidden charges, no surprises. You see exactly what we do and what you pay for.' },
  { icon: Heart,     title: 'Client-Centric',        desc: 'Your deadlines are ours. We stay available 6 days a week, from 9 AM to 9 PM IST.' },
  { icon: TrendingUp,title: 'Relentless Innovation', desc: 'We invest in technology so you get faster filings, smarter reports, and lower costs every year.' },
]

export default function About() {
  return (
    <div className="about-page">
      <section className="page-hero">
        <div className="container">
          <motion.div className="page-hero__inner" initial={{ opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .6 }}>
            <span className="section-eyebrow">About Us</span>
            <h1 className="page-hero__title">Simplifying Compliance<br /><span>for Every Indian Business</span></h1>
            <p className="page-hero__subtitle">Founded in 2018, CimplyTax combined CA expertise with technology to become India's trusted compliance partner for individuals and businesses.</p>
          </motion.div>
        </div>
      </section>

      {/* Mission / Vision */}
      <section className="section">
        <div className="container">
          <div className="text-center" style={{ marginBottom: 40 }}>
            <span className="section-eyebrow">Our Purpose</span>
            <h2 className="section-title">What <span>Drives Us</span></h2>
          </div>
          <div className="about-mv-grid">
            {[
              { icon: Target, color: '#2250e8', bg:'#e8effe', title: 'Our Mission', text: 'To democratize access to professional tax and compliance services for every Indian citizen and business — through technology-driven, affordable, and CA-backed solutions that eliminate confusion, missed deadlines, and compliance anxiety.' },
              { icon: Eye,    color: '#059669', bg:'#d1fae5', title: 'Our Vision', text: 'To be the definitive compliance backbone for 1 million Indian businesses by 2030 — a platform where every taxpayer files with confidence, every startup complies without friction, and every enterprise grows without limits.' },
            ].map((item, i) => (
              <motion.div key={item.title} className="about-mv-card" initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * .1 }}>
                <div className="about-mv-icon" style={{ background: item.bg, color: item.color }}><item.icon size={24} /></div>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section bg-surface">
        <div className="container">
          <div className="text-center" style={{ marginBottom: 40 }}>
            <span className="section-eyebrow">What Guides Us</span>
            <h2 className="section-title">Our Core <span>Values</span></h2>
          </div>
          <div className="about-values-grid">
            {values.map((v, i) => (
              <motion.div key={v.title} className="about-value-card" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * .1 }}>
                <div className="about-value-icon"><v.icon size={22} /></div>
                <h3>{v.title}</h3>
                <p>{v.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="section">
        <div className="container">
          <div className="text-center" style={{ marginBottom: 48 }}>
            <span className="section-eyebrow">Our Journey</span>
            <h2 className="section-title">7 Years of <span>Growth & Trust</span></h2>
          </div>
          <div className="about-timeline">
            {milestones.map((m, i) => (
              <motion.div key={m.year} className={`timeline-item ${i % 2 === 0 ? 'left' : 'right'}`}
                initial={{ opacity: 0, x: i % 2 === 0 ? -24 : 24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * .08 }}>
                <div className="timeline-content">
                  <div className="timeline-year">{m.year}</div>
                  <p>{m.event}</p>
                </div>
                <div className="timeline-dot" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="section bg-surface">
        <div className="container">
          <div className="text-center" style={{ marginBottom: 40 }}>
            <span className="section-eyebrow">Our People</span>
            <h2 className="section-title">Meet the <span>Leadership</span></h2>
          </div>
          <div className="team-grid">
            {team.map((m, i) => (
              <motion.div key={m.name} className="team-card" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * .08 }}>
                <div className="team-card__avatar" style={{ background: m.bg }}>{m.initials}</div>
                <h3>{m.name}</h3>
                <p className="team-card__role">{m.role}</p>
                <div className="team-card__meta">{m.qual} · {m.exp} experience</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section bg-navy text-center">
        <div className="container">
          <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <h2 style={{ fontSize: 'clamp(1.75rem,3.5vw,2.5rem)', fontWeight: 900, color: 'white', marginBottom: 12, letterSpacing: '-.03em' }}>
              Join 50,000+ Clients Who Trust <span style={{ color: '#93b4fc' }}>CimplyTax</span>
            </h2>
            <p style={{ color: 'rgba(255,255,255,.6)', marginBottom: 36, fontSize: '1.0625rem' }}>Let our experts handle your compliance so you can focus on growing your business.</p>
            <Link to="/contact" className="btn btn-primary btn-xl">Get Started Today <ArrowRight size={18} /></Link>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
