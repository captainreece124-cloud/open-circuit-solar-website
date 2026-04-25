import { motion } from 'framer-motion'
import { ClipboardList, FileText, ShieldCheck } from 'lucide-react'

const steps = [
  {
    number: '01',
    icon: ClipboardList,
    title: 'Site Assessment & Load Analysis',
    desc: 'We conduct a full electrical audit: peak load calculations, existing circuit analysis, grounding & earthing verification, and solar potential evaluation. This data drives every decision — nothing is assumed.',
    detail: 'Book by call or WhatsApp. We confirm a time that suits you.',
  },
  {
    number: '02',
    icon: FileText,
    title: 'Engineering & Custom Proposal',
    desc: 'You receive a written, engineered solution: system sizing, component specs (brand, model, warranty), installation timeline, and a fixed price. No vague estimates. No hidden fees. What you see is what you pay.',
    detail: 'Proposals delivered within 24–48 hours of your assessment.',
  },
  {
    number: '03',
    icon: ShieldCheck,
    title: 'Certified Installation & Testing',
    desc: 'Licensed technicians execute per spec. Final commissioning includes load testing, earth resistance measurement, insulation resistance, and polarity verification. Your COC is issued only after 100% compliance is confirmed.',
    detail: 'Most residential installs complete in 1–3 days.',
  },
]

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-24 lg:py-32 bg-card">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6 }}
          className="mb-20 text-center"
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <span className="w-8 h-px bg-gold" />
            <span className="font-display font-semibold text-xs uppercase tracking-[0.2em] text-gold">
              The Process
            </span>
            <span className="w-8 h-px bg-gold" />
          </div>
          <h2 className="font-display font-black text-4xl sm:text-5xl lg:text-6xl uppercase leading-none text-cream">
            Precision From{' '}
            <span className="text-gold">Day One.</span>
          </h2>
          <p className="text-muted text-lg mt-4 max-w-lg mx-auto leading-relaxed">
            Three steps. Every detail documented. Zero shortcuts.
          </p>
        </motion.div>

        {/* Steps */}
        <div className="relative">
          {/* Connector line (desktop) */}
          <div className="hidden lg:block absolute top-14 left-0 right-0 h-px bg-border" />

          <div className="grid lg:grid-cols-3 gap-8 lg:gap-12">
            {steps.map(({ number, icon: Icon, title, desc, detail }, i) => (
              <motion.div
                key={number}
                initial={{ opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.55, delay: i * 0.15, ease: 'easeOut' }}
                className="relative flex flex-col gap-6"
              >
                {/* Number + Icon */}
                <div className="flex items-center gap-4 lg:flex-col lg:items-start">
                  <div className="relative z-10 flex-shrink-0">
                    <div className="w-14 h-14 bg-gold flex items-center justify-center">
                      <Icon className="w-7 h-7 text-charcoal" />
                    </div>
                  </div>
                  <span className="font-display font-black text-5xl text-border leading-none lg:hidden">
                    {number}
                  </span>
                </div>

                {/* Step number (desktop) */}
                <div className="hidden lg:block font-display font-black text-6xl text-border leading-none -mt-2">
                  {number}
                </div>

                <div>
                  <h3 className="font-display font-bold text-xl uppercase tracking-wide text-cream mb-3">
                    {title}
                  </h3>
                  <p className="text-muted text-sm leading-relaxed mb-4">{desc}</p>
                  <p className="text-gold/70 text-xs font-display font-semibold uppercase tracking-wider">
                    {detail}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-16 text-center"
        >
          <a
            href="https://wa.me/27676381778"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-gold hover:bg-gold-dark text-charcoal font-display font-bold text-sm uppercase tracking-widest px-8 py-4 transition-all btn-glow"
            style={{ transition: 'transform 0.2s ease, box-shadow 0.2s ease, background-color 0.2s ease' }}
            onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.02)'}
            onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
          >
            Schedule Your Free Assessment →
          </a>
        </motion.div>
      </div>
    </section>
  )
}
