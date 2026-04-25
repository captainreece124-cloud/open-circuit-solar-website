import { motion } from 'framer-motion'
import { MapPin } from 'lucide-react'

const projects = [
  {
    src: 'https://open-circuit-shine.lovable.app/assets/work-solar-DPFV_561.jpg',
    alt: '8kW grid-tie solar installation on tiled roof, Hillcrest',
    caption: '8kW Grid-Tie Install — Hybrid Ready',
    location: 'Hillcrest',
    type: 'Solar',
  },
  {
    src: 'https://open-circuit-shine.lovable.app/assets/work-cleaning-DmuLa8JC.jpg',
    alt: 'Annual solar panel cleaning and output inspection',
    caption: 'Annual Maintenance & Output Inspection',
    location: 'Glenwood',
    type: 'Maintenance',
  },
  {
    src: 'https://open-circuit-shine.lovable.app/assets/work-inverter-C3Onq0zo.jpg',
    alt: 'Growatt 5kW inverter with 10kWh lithium battery bank',
    caption: 'Growatt 5kW + 10kWh LiFePO4 Battery',
    location: 'Westville',
    type: 'Inverter',
  },
  {
    src: 'https://open-circuit-shine.lovable.app/assets/work-lights-BWN8qr5Z.jpg',
    alt: 'Full rewire and professional lighting installation',
    caption: 'Full Rewire + Lighting Installation',
    location: 'Berea',
    type: 'Electrical',
  },
  {
    src: 'https://open-circuit-shine.lovable.app/assets/work-bar-rYTqnN8e.jpg',
    alt: 'Commercial electrical fit-out and lighting system',
    caption: 'Commercial Electrical Fit-Out',
    location: 'Durban North',
    type: 'Commercial',
  },
  {
    src: 'https://open-circuit-shine.lovable.app/assets/work-solar-DPFV_561.jpg',
    alt: 'Main distribution board replacement with RCCB protection',
    caption: '100A DB Upgrade — RCCB & Surge Protection',
    location: 'Pinetown',
    type: 'DB Board',
  },
]

const typeColors = {
  Solar: 'bg-gold/20 text-gold border-gold/30',
  Maintenance: 'bg-blue-500/10 text-blue-400 border-blue-500/30',
  Inverter: 'bg-purple-500/10 text-purple-400 border-purple-500/30',
  Electrical: 'bg-green-500/10 text-green-400 border-green-500/30',
  Commercial: 'bg-orange-500/10 text-orange-400 border-orange-500/30',
  'DB Board': 'bg-red-500/10 text-red-400 border-red-500/30',
}

export default function Gallery() {
  return (
    <section id="gallery" className="py-24 lg:py-32 bg-charcoal">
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
              Our Work
            </span>
          </div>
          <h2 className="font-display font-black text-4xl sm:text-5xl lg:text-6xl uppercase leading-none text-cream">
            Real Projects,{' '}
            <span className="text-gold">Real Results</span>
          </h2>
          <p className="text-muted text-lg mt-4 max-w-xl leading-relaxed">
            Every installation documented, tested, and compliant. This is what
            professional workmanship looks like.
          </p>
        </motion.div>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {projects.map(({ src, alt, caption, location, type }, i) => (
            <motion.div
              key={caption}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: i * 0.07, ease: 'easeOut' }}
              className="group relative overflow-hidden bg-card"
              style={{ boxShadow: '0 4px 24px rgba(0,0,0,0.3)' }}
            >
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={src}
                  alt={alt}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
              </div>

              {/* Overlay on hover */}
              <div className="absolute inset-0 bg-charcoal/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <span className="font-display font-bold text-sm uppercase tracking-widest text-cream">
                  View Project
                </span>
              </div>

              {/* Caption */}
              <div className="p-4 border-t border-border">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="font-display font-bold text-sm uppercase tracking-wide text-cream">
                      {caption}
                    </p>
                    <p className="flex items-center gap-1 text-muted text-xs mt-1">
                      <MapPin className="w-3 h-3" />
                      {location}
                    </p>
                  </div>
                  <span
                    className={`font-display font-semibold text-xs uppercase tracking-wider border px-2 py-0.5 flex-shrink-0 ${typeColors[type]}`}
                  >
                    {type}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
