import { motion } from 'framer-motion'
import { Sun, Battery, Zap, LayoutGrid, ShieldCheck, Wrench } from 'lucide-react'

const services = [
  {
    icon: Sun,
    title: 'Grid-Tie & Hybrid Solar Systems',
    desc: 'Custom 3kW–15kW installations with full load analysis, inverter sizing, and battery-backup integration. Every system is engineered for your actual consumption — not a generic estimate.',
    benefits: [
      'Peak load calculation & site assessment',
      'Tier-1 panels — 25-year performance warranty',
      'Grid-tie, hybrid & off-grid configurations',
      'COC issued on completion',
    ],
  },
  {
    icon: Battery,
    title: 'Inverters & Battery Backup',
    desc: 'Load-shedding-proof your home or business. We size, supply, and install lithium battery systems matched to your real energy demand — not what\'s cheapest on the shelf.',
    benefits: [
      'Growatt, Deye & Sunsynk — Tier-1 brands only',
      'Lithium LiFePO4 battery storage',
      'Load monitoring & system optimisation',
      '5-year product + installation warranty',
    ],
  },
  {
    icon: Zap,
    title: 'Electrical Fault Finding & Repairs',
    desc: 'Fast, methodical fault diagnosis for residential and commercial properties. We test — we don\'t guess. Earthing resistance, insulation integrity, voltage drop — checked and documented.',
    benefits: [
      'Systematic fault finding & diagnostics',
      'Insulation & earth resistance testing',
      'Surge protection installation',
      'Full test report on request',
    ],
  },
  {
    icon: LayoutGrid,
    title: 'Main Distribution Board Upgrades',
    desc: 'Complete DB board rewiring with circuit analysis, RCCB/RCBO protection, and surge suppression. Upgrading from legacy 60A boards to modern 100A+ compliant installations.',
    benefits: [
      'Full circuit-by-circuit load analysis',
      'RCCB/RCBO protection per SANS 10142',
      'Surge protection on main incomer',
      'COC issued — insurance & transfer ready',
    ],
  },
  {
    icon: ShieldCheck,
    title: 'Certificates of Compliance (COC)',
    desc: 'Full electrical inspections with test reports, load calculations, and COC issuance. Required for property transfers, insurance claims, and new installations. No shortcuts taken.',
    benefits: [
      'Residential & commercial inspections',
      'Test reports: earth, insulation, polarity',
      'Pre-sale & post-installation COCs',
      'Same-week turnaround available',
    ],
  },
  {
    icon: Wrench,
    title: 'Preventative Maintenance & Inspections',
    desc: 'Annual system audits, panel cleaning, inverter diagnostics, and performance optimisation. Catch degradation, connection faults, and efficiency losses before they cost you.',
    benefits: [
      'Solar panel output & thermal inspection',
      'Inverter health checks & firmware updates',
      'Torque verification on all connections',
      'Written maintenance report provided',
    ],
  },
]

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
}
const card = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
}

export default function Services() {
  const handleContact = () =>
    document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })

  return (
    <section id="services" className="py-24 lg:py-32 bg-charcoal">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <div className="flex items-center gap-3 mb-4">
            <span className="w-8 h-px bg-gold" />
            <span className="font-display font-semibold text-xs uppercase tracking-[0.2em] text-gold">
              What We Do
            </span>
          </div>
          <h2 className="font-display font-black text-4xl sm:text-5xl lg:text-6xl uppercase leading-none text-cream">
            Complete Electrical &amp;{' '}
            <span className="text-gold">Solar Solutions</span>
          </h2>
          <p className="text-muted text-lg mt-4 max-w-xl leading-relaxed">
            Every service delivered with the same standard: engineered correctly,
            tested thoroughly, documented fully.
          </p>
        </motion.div>

        {/* Grid */}
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-60px' }}
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-px bg-border"
        >
          {services.map(({ icon: Icon, title, desc, benefits }) => (
            <motion.div
              key={title}
              variants={card}
              className="bg-charcoal p-8 group card-hover-lift cursor-default"
            >
              <div className="w-12 h-12 bg-gold/10 border border-gold/20 flex items-center justify-center mb-6 group-hover:bg-gold/20 transition-colors">
                <Icon className="w-6 h-6 text-gold" />
              </div>
              <h3 className="font-display font-bold text-lg uppercase tracking-wide text-cream mb-3">
                {title}
              </h3>
              <p className="text-muted text-sm leading-relaxed mb-5">{desc}</p>
              <ul className="flex flex-col gap-2">
                {benefits.map((b) => (
                  <li key={b} className="flex items-start gap-2 text-sm text-muted">
                    <span className="w-1 h-1 rounded-full bg-gold mt-[7px] flex-shrink-0" />
                    {b}
                  </li>
                ))}
              </ul>
              <button
                onClick={handleContact}
                className="mt-6 font-display font-semibold text-xs uppercase tracking-widest text-gold hover:text-gold-dark flex items-center gap-1 transition-colors"
              >
                Request a Quote →
              </button>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
