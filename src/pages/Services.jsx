import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { FileText, Calculator, Building2, TrendingUp, Briefcase, BarChart3, Globe, HeadphonesIcon, CheckCircle, ArrowRight } from 'lucide-react'
import './Services.css'

const categories = [
  {
    id: 'tax', label: 'Tax Filing', color: '#2250e8', bg: '#e8effe',
    services: [
      { icon: FileText, title: 'Income Tax Return Filing', desc: 'Expert-assisted ITR filing for salaried, freelancers, business owners, NRIs and HUFs. Covers all ITR forms 1–7 with maximum deduction optimization.', features: ['All ITR forms (1–7)', 'Capital gains computation', 'HRA & 80C/80D optimization', 'Same-day filing available'], price: '499', badge: true },
      { icon: BarChart3, title: 'TDS / TCS Filing', desc: 'Accurate TDS deduction computation, challan deposit, quarterly returns (24Q, 26Q, 27Q, 27EQ) and Form 16/16A generation for employers.', features: ['All TDS return types', 'Challan reconciliation', 'Form 16/16A generation', 'Correction return support'], price: '1,499' },
      { icon: Calculator, title: 'Advance Tax Planning', desc: 'Strategic tax planning using the latest provisions to minimize your tax outgo legally. Includes projection reports and investment advisory.', features: ['Annual tax projection', 'Section 80C/D optimization', 'Investment planning advice', 'Ongoing CA guidance'], price: '2,999' },
    ]
  },
  {
    id: 'gst', label: 'GST Services', color: '#059669', bg: '#d1fae5',
    services: [
      { icon: Building2, title: 'GST Registration', desc: 'Get your GSTIN within 3-7 working days. We handle all document preparation, ARN tracking, and portal submission for all business types.', features: ['Regular & Composition dealer', 'Document preparation', 'ARN tracking included', 'GST certificate delivery'], price: '1,499', badge: true },
      { icon: Calculator, title: 'GST Return Filing', desc: 'Monthly and annual GST return filing — GSTR-1, GSTR-3B, GSTR-9, GSTR-9C — with automated ITC reconciliation and accuracy assurance.', features: ['GSTR-1, 3B, 9, 9C', 'ITC reconciliation', 'E-way bill support', 'Annual GST audit'], price: '999' },
    ]
  },
  {
    id: 'reg', label: 'Business Registration', color: '#7c3aed', bg: '#ede9fe',
    services: [
      { icon: TrendingUp, title: 'Private Limited Company', desc: 'Complete MCA incorporation — name approval, DSC, DIN, MOA/AOA drafting, and Certificate of Incorporation in 10-15 working days.', features: ['DIN & DSC (2 directors)', 'Name reservation (RUN)', 'MOA & AOA drafting', 'Incorporation certificate'], price: '6,999', badge: true },
      { icon: Briefcase, title: 'LLP Registration', desc: 'Register a Limited Liability Partnership with all MCA filings. Perfect for professionals seeking limited liability at low compliance cost.', features: ['DPIN for 2 partners', 'LLP agreement drafting', 'Form 3 & 11 filing', 'LLP certificate'], price: '5,499' },
      { icon: Globe, title: 'MSME / Udyam Registration', desc: 'Get your Udyam Registration Certificate to access government schemes, priority lending, and MSME subsidies.', features: ['Online Udyam filing', 'MSME certificate', 'Govt schemes access', 'Lifetime valid cert'], price: '999' },
    ]
  },
  {
    id: 'compliance', label: 'Compliance & Advisory', color: '#0891b2', bg: '#cffafe',
    services: [
      { icon: Briefcase, title: 'Annual ROC Compliance', desc: 'Full annual compliance for Pvt Ltd and LLP — AOC-4, MGT-7, board minutes, AGM, DIR-3 KYC, and statutory audit support.', features: ['AOC-4 & MGT-7 filing', 'Board & AGM minutes', 'DIR-3 KYC update', 'Statutory audit support'], price: '8,999', badge: true },
      { icon: HeadphonesIcon, title: 'CA Consultation', desc: '60-minute one-on-one session with a qualified CA for tax notices, scrutiny assessments, tax planning and general advisory.', features: ['60-min CA session', 'Notice response drafting', 'AO representation', 'Follow-up support'], price: '1,999' },
    ]
  },
]

const processSteps = [
  { n: '01', title: 'Upload Documents', desc: 'Securely upload via our encrypted portal or WhatsApp.' },
  { n: '02', title: 'Expert Review',    desc: 'Qualified CA verifies and prepares the computation.' },
  { n: '03', title: 'Your Approval',   desc: 'We share the computation for you to review and approve.' },
  { n: '04', title: 'Filed & Delivered',desc: 'Returns filed. Acknowledgement shared instantly.' },
]

export default function Services() {
  return (
    <div className="services-page">
      <section className="page-hero">
        <div className="container">
          <motion.div className="page-hero__inner" initial={{ opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .6 }}>
            <span className="section-eyebrow">Services</span>
            <h1 className="page-hero__title">Complete Tax &amp; Compliance<br /><span>Solutions for Every Need</span></h1>
            <p className="page-hero__subtitle">Expert-assisted, CA-reviewed, and fully digital — from individual ITR filing to enterprise compliance management.</p>
            <div className="page-hero__ctas">
              <Link to="/contact" className="btn btn-primary btn-lg">Get Free Consultation <ArrowRight size={16} /></Link>
              <Link to="/pricing" className="btn btn-ghost btn-lg">View Pricing</Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Process */}
      <section className="section bg-surface">
        <div className="container">
          <div className="text-center" style={{ marginBottom: 40 }}>
            <span className="section-eyebrow">How It Works</span>
            <h2 className="section-title">Simple 4-Step <span>Process</span></h2>
          </div>
          <div className="process-steps-grid">
            {processSteps.map((s, i) => (
              <motion.div key={s.n} className="ps-step"
                initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }} transition={{ delay: i * .1 }}>
                {i < processSteps.length - 1 && <div className="ps-step__arrow">→</div>}
                <div className="ps-step__num">{s.n}</div>
                <h3>{s.title}</h3>
                <p>{s.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories */}
      {categories.map((cat, ci) => (
        <section key={cat.id} className={`section ${ci % 2 === 1 ? 'bg-surface' : ''}`}>
          <div className="container">
            <div style={{ marginBottom: 32 }}>
              <span className="cat-tag" style={{ background: cat.bg, color: cat.color }}>{cat.label}</span>
              <h2 className="section-title">{cat.label} <span>Services</span></h2>
            </div>
            <div className="svc-detail-list">
              {cat.services.map((svc, si) => (
                <motion.div key={svc.title}
                  className={`svc-detail-card ${svc.badge ? 'svc-detail-card--featured' : ''}`}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: si * .1 }}>
                  {svc.badge && <div className="svc-popular-tag">POPULAR</div>}
                  <div className="svc-detail-icon" style={{ background: cat.bg, color: cat.color }}>
                    <svc.icon size={26} />
                  </div>
                  <h3>{svc.title}</h3>
                  <p className="svc-detail-desc">{svc.desc}</p>
                  <ul className="svc-features-list">
                    {svc.features.map(f => (
                      <li key={f}><CheckCircle size={14} style={{ color: cat.color, flexShrink: 0 }} />{f}</li>
                    ))}
                  </ul>
                  <div className="svc-detail-footer">
                    <div>
                      <span className="svc-from">Starting from</span>
                      <span className="svc-price">₹{svc.price}</span>
                    </div>
                    <Link to="/contact" className="btn btn-primary btn-sm" style={{ background: cat.color }}>
                      Get Started <ArrowRight size={14} />
                    </Link>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      ))}
    </div>
  )
}
