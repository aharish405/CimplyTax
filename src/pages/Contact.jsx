import { useState } from 'react'
import { motion } from 'framer-motion'
import { Phone, Mail, MapPin, Clock, Send, CheckCircle, MessageSquare } from 'lucide-react'
import { Link } from 'react-router-dom'
import './Contact.css'

const offices = [
  { city: 'Bengaluru (HQ)', address: '4th Floor, Prestige Tower, MG Road, Bengaluru – 560001', phone: '+91 88000 00000', email: 'bangalore@cimplytax.in' },
  { city: 'Mumbai',         address: '8th Floor, One BKC, Bandra Kurla Complex, Mumbai – 400051', phone: '+91 88001 00001', email: 'mumbai@cimplytax.in' },
  { city: 'New Delhi',      address: 'Level 12, Worldmark 1, Aerocity, New Delhi – 110037', phone: '+91 88002 00002', email: 'delhi@cimplytax.in' },
]

const subjects = ['Income Tax Filing', 'GST Registration / Returns', 'Startup / Company Registration', 'Company Compliance', 'TDS Filing', 'CA Consultation', 'Pricing & Packages', 'General Inquiry']

export default function Contact() {
  const [form, setForm]       = useState({ name: '', email: '', phone: '', subject: '', message: '' })
  const [submitted, setSubmit] = useState(false)
  const [loading, setLoading] = useState(false)

  const onChange = e => setForm(p => ({ ...p, [e.target.name]: e.target.value }))
  const onSubmit = e => {
    e.preventDefault(); setLoading(true)
    setTimeout(() => { setLoading(false); setSubmit(true) }, 1600)
  }

  return (
    <div className="contact-page">
      <section className="page-hero">
        <div className="container">
          <motion.div className="page-hero__inner" initial={{ opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .6 }}>
            <span className="section-eyebrow">Contact Us</span>
            <h1 className="page-hero__title">Talk to Our Experts.<br /><span>Free Consultation.</span></h1>
            <p className="page-hero__subtitle">Have a question about tax, GST, or compliance? Our CA team responds within 2 business hours — no commitment required.</p>
            <div style={{ display:'flex', gap:24, flexWrap:'wrap', marginTop:8 }}>
              {[{ icon: Phone, text: '+91 88000 00000' }, { icon: Mail, text: 'hello@cimplytax.in' }, { icon: Clock, text: 'Mon–Sat, 9AM–9PM' }].map(item => (
                <div key={item.text} style={{ display:'flex', alignItems:'center', gap:7, color:'rgba(255,255,255,.75)', fontSize:'.9375rem' }}>
                  <item.icon size={14} style={{ color:'#93b4fc' }} /> {item.text}
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      <section className="section">
        <div className="container contact-grid">
          {/* Form */}
          <motion.div className="contact-form-card" initial={{ opacity: 0, x: -32 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: .6 }}>
            <h2 className="contact-form-title">Send Us a Message</h2>
            <p className="contact-form-subtitle">Fill in your details and we'll get back to you within 2 hours.</p>

            {submitted ? (
              <div className="contact-success">
                <div className="contact-success__icon"><CheckCircle size={36} color="#10b981" /></div>
                <h3>Message Received!</h3>
                <p>Thank you, <strong>{form.name}</strong>! We'll reach you at <strong>{form.email}</strong> within 2 business hours.</p>
                <button className="btn btn-primary" style={{ marginTop: 20 }} onClick={() => { setSubmit(false); setForm({ name:'',email:'',phone:'',subject:'',message:'' }) }}>
                  Send Another
                </button>
              </div>
            ) : (
              <form className="contact-form" onSubmit={onSubmit} id="contact-form">
                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="name">Full Name *</label>
                    <input id="name" name="name" type="text" placeholder="Ramesh Kumar" required value={form.name} onChange={onChange} />
                  </div>
                  <div className="form-group">
                    <label htmlFor="email">Email Address *</label>
                    <input id="email" name="email" type="email" placeholder="ramesh@example.com" required value={form.email} onChange={onChange} />
                  </div>
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="phone">Phone</label>
                    <input id="phone" name="phone" type="tel" placeholder="+91 98765 43210" value={form.phone} onChange={onChange} />
                  </div>
                  <div className="form-group">
                    <label htmlFor="subject">Subject *</label>
                    <select id="subject" name="subject" required value={form.subject} onChange={onChange}>
                      <option value="">Select a service</option>
                      {subjects.map(s => <option key={s} value={s}>{s}</option>)}
                    </select>
                  </div>
                </div>
                <div className="form-group">
                  <label htmlFor="message">Message *</label>
                  <textarea id="message" name="message" rows={5} placeholder="Tell us about your requirements..." required value={form.message} onChange={onChange} />
                </div>
                <button type="submit" className="btn btn-primary btn-lg" style={{ width:'100%', justifyContent:'center' }} disabled={loading}>
                  {loading ? 'Sending...' : <><Send size={15} /> Send Message</>}
                </button>
              </form>
            )}
          </motion.div>

          {/* Info Panel */}
          <motion.div initial={{ opacity: 0, x: 32 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: .6 }}>
            <div className="contact-actions">
              {[
                { icon: Phone,          color:'#2250e8', bg:'#e8effe', href:'tel:+918800000000',   title:'Call Us',     sub:'+91 88000 00000',  meta:'Mon–Sat, 9AM–9PM IST' },
                { icon: MessageSquare,  color:'#25D366', bg:'#d1fae5', href:'https://wa.me/918800000000', title:'WhatsApp', sub:'Chat with an Expert', meta:'Avg reply: 5 min' },
                { icon: Mail,           color:'#0891b2', bg:'#cffafe', href:'mailto:hello@cimplytax.in', title:'Email Us', sub:'hello@cimplytax.in', meta:'Response within 2 hours' },
              ].map(a => (
                <a key={a.title} href={a.href} target={a.href.startsWith('http') ? '_blank' : '_self'} rel="noopener noreferrer" className="contact-action-card">
                  <div className="contact-action-icon" style={{ background: a.bg, color: a.color }}><a.icon size={20} /></div>
                  <div>
                    <div className="contact-action-title">{a.title}</div>
                    <div className="contact-action-sub">{a.sub}</div>
                    <div className="contact-action-meta">{a.meta}</div>
                  </div>
                </a>
              ))}
            </div>

            <div className="contact-offices-title">Our Offices</div>
            {offices.map(o => (
              <div key={o.city} className="contact-office">
                <div className="contact-office-city"><MapPin size={13} style={{ color: 'var(--brand-600)' }} />{o.city}</div>
                <p>{o.address}</p>
                <div className="contact-office-links">
                  <a href={`tel:${o.phone.replace(/\s/g,'')}`}><Phone size={11} /> {o.phone}</a>
                  <a href={`mailto:${o.email}`}><Mail size={11} /> {o.email}</a>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>
    </div>
  )
}
