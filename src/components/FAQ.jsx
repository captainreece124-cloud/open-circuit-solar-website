import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronDown } from 'lucide-react'

const faqs = [
  {
    q: 'How long does a solar installation take?',
    a: 'Most residential solar installations take 1–3 days. A simple 5kW system is often done in a single day. Larger or more complex systems may take 2–3 days. We\'ll give you an exact timeline in your quote so you can plan accordingly.',
  },
  {
    q: 'What is a COC and do I need one?',
    a: 'A Certificate of Compliance (COC) certifies that your electrical installation meets the safety standards set out in SANS 10142. It\'s legally required when you sell a property, after any new electrical work, and is often required by insurers after a claim. We issue COCs on all work we carry out.',
  },
  {
    q: 'What areas do you service?',
    a: 'We cover the Greater Durban Area including Glenwood, Hillcrest, Westville, Berea, Pinetown, Durban North, Umhlanga and surrounding suburbs. Not sure if you\'re in our service area? Call or WhatsApp us and we\'ll confirm.',
  },
  {
    q: 'Do you offer payment plans for solar?',
    a: 'Yes. We work with financing partners for solar installations, making it possible to spread the cost over time. Solar typically pays for itself within 4–6 years through electricity savings. Ask us about our flexible payment options when you book your assessment.',
  },
  {
    q: 'What inverter brands do you install?',
    a: 'We install Growatt, Deye, and Sunsynk systems — all Tier-1 brands with 5-year warranties. Our preference for each job depends on your load requirements, budget, and whether you\'re going grid-tie, hybrid, or fully off-grid. We\'ll recommend the best fit for your situation.',
  },
  {
    q: 'Do you handle after-hours electrical emergencies?',
    a: 'Our standard hours are Mon–Fri 8:00am–4:30pm. For urgent electrical faults outside these hours, contact us on WhatsApp (+27 67 638 1778) and we\'ll advise on the best course of action. Safety-critical issues like sparking or total power failure should be reported to your municipality first if outside our hours.',
  },
  {
    q: 'Are you registered and insured?',
    a: 'Yes. We are a registered electrical contractor with the Department of Labour and are fully insured. Every member of our team is a licensed electrician. You\'ll receive a Certificate of Compliance with every installation.',
  },
  {
    q: 'Can I get a quote without committing?',
    a: 'Absolutely. Our on-site assessments and written quotes are completely free and carry zero obligation. We\'ll visit, measure your needs, and give you a detailed proposal. You decide if you\'d like to proceed — no pressure.',
  },
]

function FAQItem({ q, a, isOpen, onClick }) {
  return (
    <div className="border-b border-border">
      <button
        onClick={onClick}
        className="w-full flex items-start justify-between gap-4 py-6 text-left group"
        aria-expanded={isOpen}
      >
        <span className="font-display font-bold text-base uppercase tracking-wide text-cream group-hover:text-gold transition-colors">
          {q}
        </span>
        <ChevronDown
          className={`w-5 h-5 text-gold flex-shrink-0 mt-0.5 transition-transform duration-300 ${
            isOpen ? 'rotate-180' : ''
          }`}
        />
      </button>
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="overflow-hidden"
          >
            <p className="text-muted text-base leading-relaxed pb-6 pr-10">{a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default function FAQ() {
  const [open, setOpen] = useState(0)

  return (
    <section id="faq" className="py-24 lg:py-32 bg-charcoal">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-3 gap-12 lg:gap-16">

          {/* Left: heading */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6 }}
            className="lg:sticky lg:top-28 lg:self-start"
          >
            <div className="flex items-center gap-3 mb-4">
              <span className="w-8 h-px bg-gold" />
              <span className="font-display font-semibold text-xs uppercase tracking-[0.2em] text-gold">
                FAQ
              </span>
            </div>
            <h2 className="font-display font-black text-4xl sm:text-5xl uppercase leading-none text-cream mb-6">
              Common <span className="text-gold">Questions</span>
            </h2>
            <p className="text-muted text-sm leading-relaxed mb-8">
              Still have a question? Call or WhatsApp Ignatius directly — we're
              happy to help.
            </p>
            <div className="flex flex-col gap-3">
              <a
                href="tel:0677035138"
                className="inline-flex items-center justify-center gap-2 border border-border hover:border-gold/40 text-cream font-display font-bold text-sm uppercase tracking-widest px-6 py-3 transition-all hover:bg-gold/5"
              >
                Call 067 703 5138
              </a>
              <a
                href="https://wa.me/27676381778"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-gold hover:bg-gold-dark text-charcoal font-display font-bold text-sm uppercase tracking-widest px-6 py-3 transition-colors"
              >
                WhatsApp Us →
              </a>
            </div>
          </motion.div>

          {/* Right: accordion */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="lg:col-span-2"
          >
            {faqs.map((faq, i) => (
              <FAQItem
                key={faq.q}
                q={faq.q}
                a={faq.a}
                isOpen={open === i}
                onClick={() => setOpen(open === i ? null : i)}
              />
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
