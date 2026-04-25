import { motion } from 'framer-motion'
import { ArrowRight, Phone, CheckCircle } from 'lucide-react'

const TICKER_ITEMS = [
  '4.9★ 147 Google Reviews',
  'Licensed & Registered Contractor',
  'COCs Issued on All Work',
  'Greater Durban Area',
  'Free On-Site Assessments',
  'Solar · Electrical · DB Boards',
  '10+ Years · Zero Shortcuts',
  'Fully Insured',
]

const stats = [
  { value: '4.9★', label: 'Google Rating' },
  { value: '147+', label: 'Verified Reviews' },
  { value: '100%', label: 'COC Compliant' },
  { value: '10+', label: 'Yrs Experience' },
]

const IMAGES = [
  {
    src: 'https://open-circuit-shine.lovable.app/assets/work-solar-DPFV_561.jpg',
    alt: '8kW grid-tie solar installation, Hillcrest Durban',
  },
  {
    src: 'https://open-circuit-shine.lovable.app/assets/work-inverter-C3Onq0zo.jpg',
    alt: 'Growatt inverter and lithium battery storage installation',
  },
  {
    src: 'https://open-circuit-shine.lovable.app/assets/work-cleaning-DmuLa8JC.jpg',
    alt: 'Solar panel cleaning and system maintenance',
  },
]

function Ticker() {
  const items = [...TICKER_ITEMS, ...TICKER_ITEMS]
  return (
    <div className="overflow-hidden bg-gold/10 border-t border-gold/20 py-3">
      <div className="flex animate-ticker whitespace-nowrap">
        {items.map((item, i) => (
          <span
            key={i}
            className="flex items-center gap-6 font-display font-semibold text-xs uppercase tracking-[0.2em] text-gold px-8"
          >
            <span className="w-1 h-1 rounded-full bg-gold inline-block" />
            {item}
          </span>
        ))}
      </div>
    </div>
  )
}

export default function Hero() {
  const handleQuote = () =>
    document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })

  const container = {
    hidden: {},
    show: { transition: { staggerChildren: 0.12 } },
  }
  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: 'easeOut' } },
  }

  return (
    <section
      id="top"
      className="relative min-h-screen flex flex-col bg-grid overflow-hidden"
    >
      {/* Ambient glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-gold/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/3 right-1/4 w-64 h-64 bg-gold/4 rounded-full blur-3xl" />
      </div>

      {/* Main content */}
      <div className="flex-1 flex items-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-12 w-full">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">

            {/* Left: text */}
            <motion.div
              variants={container}
              initial="hidden"
              animate="show"
              className="flex flex-col gap-6"
            >
              {/* Badge */}
              <motion.div variants={item} className="inline-flex items-center gap-2">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="animate-ping-slow absolute inline-flex h-full w-full rounded-full bg-gold opacity-75" />
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-gold" />
                </span>
                <span className="font-display font-semibold text-xs uppercase tracking-[0.2em] text-gold border border-gold/30 px-3 py-1">
                  Registered Electrical Contractor · Dept. of Labour
                </span>
              </motion.div>

              {/* Headline */}
              <motion.h1
                variants={item}
                className="font-display font-black text-5xl sm:text-6xl lg:text-7xl xl:text-8xl uppercase leading-none tracking-tight text-balance"
              >
                Leave It To{' '}
                <span className="text-gold">The Pros.</span>
              </motion.h1>

              {/* Sub */}
              <motion.p
                variants={item}
                className="text-muted text-lg leading-relaxed max-w-md"
                style={{ letterSpacing: '0.2px' }}
              >
                Licensed electrical contractor with 10+ years of precision solar
                installations, DB board rewiring, and compliance certification.
                We don't cut corners. Ever.
              </motion.p>

              {/* Benefits */}
              <motion.ul variants={item} className="flex flex-col gap-2.5">
                {[
                  'Free on-site load assessment & written quote',
                  'Full COC issued — every job, no exceptions',
                  'Tier-1 panels, Growatt · Deye · Sunsynk inverters',
                ].map((b) => (
                  <li key={b} className="flex items-center gap-2.5 text-sm text-muted" style={{ letterSpacing: '0.2px' }}>
                    <CheckCircle className="w-4 h-4 text-gold flex-shrink-0" />
                    {b}
                  </li>
                ))}
              </motion.ul>

              {/* CTAs */}
              <motion.div variants={item} className="flex flex-wrap gap-3 pt-2">
                <button
                  onClick={handleQuote}
                  className="inline-flex items-center gap-2 bg-gold hover:bg-gold-dark text-charcoal font-display font-bold text-sm uppercase tracking-widest px-7 py-4 transition-all btn-glow group"
                  style={{ transform: 'scale(1)', transition: 'transform 0.2s ease, box-shadow 0.2s ease, background-color 0.2s ease' }}
                  onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.02)'}
                  onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
                >
                  Request Expert Assessment
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
                <a
                  href="https://wa.me/27676381778"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 border border-border hover:border-gold/50 text-cream font-display font-bold text-sm uppercase tracking-widest px-7 py-4 transition-all hover:bg-gold/5"
                >
                  <Phone className="w-4 h-4" />
                  WhatsApp Now
                </a>
              </motion.div>

              {/* Stats */}
              <motion.div
                variants={item}
                className="grid grid-cols-4 gap-4 pt-4 border-t border-border"
              >
                {stats.map(({ value, label }) => (
                  <div key={label} className="text-center lg:text-left">
                    <div className="font-display font-black text-2xl text-gold leading-none">
                      {value}
                    </div>
                    <div className="font-display text-xs uppercase tracking-wider text-muted mt-1">
                      {label}
                    </div>
                  </div>
                ))}
              </motion.div>
            </motion.div>

            {/* Right: image collage */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.3, ease: 'easeOut' }}
              className="hidden lg:grid grid-cols-3 grid-rows-2 gap-3 h-[520px]"
            >
              <div className="col-span-2 row-span-2 overflow-hidden shadow-2xl">
                <img
                  src={IMAGES[0].src}
                  alt={IMAGES[0].alt}
                  className="w-full h-full object-cover"
                  loading="eager"
                />
              </div>
              <div className="col-span-1 row-span-1 overflow-hidden shadow-xl">
                <img
                  src={IMAGES[1].src}
                  alt={IMAGES[1].alt}
                  className="w-full h-full object-cover"
                  loading="eager"
                />
              </div>
              <div className="col-span-1 row-span-1 overflow-hidden shadow-xl">
                <img
                  src={IMAGES[2].src}
                  alt={IMAGES[2].alt}
                  className="w-full h-full object-cover"
                  loading="eager"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Scrolling ticker */}
      <Ticker />
    </section>
  )
}
