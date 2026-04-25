import { motion } from 'framer-motion'
import { Award, Users, CheckCircle, ArrowRight } from 'lucide-react'

const credentials = [
  'Licensed Electrical Contractor — Dept. of Labour registered',
  'COC issued on every installation, no exceptions',
  'Fully insured — residential & commercial',
  'Tier-1 equipment only — Growatt, Deye, Sunsynk, JA Solar',
  'Every job backed by Ignatius\'s personal guarantee',
]

const highlights = [
  { icon: Award, value: '10+', label: 'Years Experience' },
  { icon: Users, value: '500+', label: 'Jobs Completed' },
  { icon: CheckCircle, value: '100%', label: 'COC Compliant' },
]

export default function About() {
  const handleContact = () =>
    document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })

  return (
    <section id="about" className="py-24 lg:py-32 bg-card">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">

          {/* Left: avatar + highlights */}
          <motion.div
            initial={{ opacity: 0, x: -32 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.65, ease: 'easeOut' }}
            className="flex flex-col gap-8"
          >
            {/* Avatar */}
            <div className="flex items-center gap-6">
              <div className="w-24 h-24 bg-gold flex items-center justify-center flex-shrink-0">
                <span className="font-display font-black text-4xl text-charcoal leading-none">
                  IG
                </span>
              </div>
              <div>
                <p className="font-display font-black text-2xl uppercase tracking-wide text-cream">
                  Ignatius
                </p>
                <p className="text-gold text-sm font-display font-semibold uppercase tracking-widest mt-1">
                  Licensed Electrician & Owner
                </p>
                <p className="text-muted text-sm mt-1">Glenwood, Durban</p>
              </div>
            </div>

            {/* Highlights */}
            <div className="grid grid-cols-3 gap-4">
              {highlights.map(({ icon: Icon, value, label }) => (
                <div
                  key={label}
                  className="bg-charcoal border border-border p-5 text-center"
                >
                  <Icon className="w-5 h-5 text-gold mx-auto mb-3" />
                  <div className="font-display font-black text-2xl text-gold leading-none">
                    {value}
                  </div>
                  <div className="font-display text-xs uppercase tracking-wider text-muted mt-1">
                    {label}
                  </div>
                </div>
              ))}
            </div>

            {/* Credentials */}
            <div className="bg-charcoal border border-border p-6">
              <p className="font-display font-bold text-xs uppercase tracking-widest text-gold mb-4">
                Our Guarantees
              </p>
              <ul className="flex flex-col gap-3">
                {credentials.map((c) => (
                  <li key={c} className="flex items-start gap-3 text-sm text-muted leading-relaxed">
                    <CheckCircle className="w-4 h-4 text-gold flex-shrink-0 mt-0.5" />
                    {c}
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>

          {/* Right: bio */}
          <motion.div
            initial={{ opacity: 0, x: 32 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.65, ease: 'easeOut', delay: 0.1 }}
            className="flex flex-col gap-7"
          >
            <div>
              <div className="flex items-center gap-3 mb-4">
                <span className="w-8 h-px bg-gold" />
                <span className="font-display font-semibold text-xs uppercase tracking-[0.2em] text-gold">
                  About Us
                </span>
              </div>
              <h2 className="font-display font-black text-4xl sm:text-5xl uppercase leading-none text-cream">
                The Standard Is{' '}
                <span className="text-gold">Non-Negotiable</span>
              </h2>
            </div>

            <p className="text-muted text-base leading-relaxed">
              Ignatius is a Licensed Electrical Contractor with 10+ years
              delivering zero-defect installations across the Greater Durban
              Area. His process is meticulous: every system is load-tested, every
              COC is earned, and every client receives a written maintenance plan
              before he leaves site.
            </p>

            <p className="text-muted text-base leading-relaxed">
              He doesn't compete on price. He competes on precision. That
              philosophy has built a 4.9-star reputation across 147 verified
              Google reviews — from straightforward COC inspections to full
              hybrid solar installations with battery backup.
            </p>

            <p className="text-muted text-base leading-relaxed">
              Open Circuit was built on one principle: treat every client's
              installation the same way you'd treat your own. That means correct
              cable sizing, proper earthing, surge protection on every board, and
              documentation you can actually use — for insurance, resale, or
              future maintenance.
            </p>

            <div className="border-t border-border pt-6">
              <p className="font-display font-semibold text-xs uppercase tracking-widest text-muted mb-4">
                Based in Glenwood · Serving Greater Durban
              </p>
              <button
                onClick={handleContact}
                className="inline-flex items-center gap-2 bg-gold hover:bg-gold-dark text-charcoal font-display font-bold text-sm uppercase tracking-widest px-7 py-4 transition-all btn-glow group"
                style={{ transition: 'transform 0.2s ease, box-shadow 0.2s ease, background-color 0.2s ease' }}
                onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.02)'}
                onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
              >
                Start Your Project
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
