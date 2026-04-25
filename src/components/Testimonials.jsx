import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { ExternalLink } from 'lucide-react'

const reviews = [
  {
    quote: 'Ignatius handled our 8kW grid-tie install with incredible attention to detail. He explained every step — cable sizing, inverter placement, earthing — tested everything twice, and delivered a flawless COC the same day. Five stars doesn\'t cover it.',
    name: 'Sarah M.', suburb: 'Hillcrest', stars: 5, job: '8kW Grid-Tie Solar Install',
  },
  {
    quote: 'We had three quotes from other electricians. Ignatius was the only one who actually tested our existing wiring, explained what had to be replaced and why, and gave us a fixed price upfront. Worth every rand. No surprises on the invoice.',
    name: 'Devan P.', suburb: 'Westville', stars: 5, job: 'DB Board Replacement + COC',
  },
  {
    quote: 'Our DB board was a hazard from the previous owners — undersized breakers, no RCCB protection. Open Circuit rewired it to SANS 10142 spec, added surge protection, and issued a COC that same week. Professional from first call to final sign-off.',
    name: 'Linda K.', suburb: 'Glenwood', stars: 5, job: 'Full DB Board Rewire',
  },
  {
    quote: 'Called on a Saturday afternoon with a dead circuit. Ignatius responded on WhatsApp within minutes, diagnosed the fault remotely, and had a technician on site by 10am Monday. Fault found, fixed, and tested inside two hours. That\'s the standard.',
    name: 'Bradley N.', suburb: 'Berea', stars: 5, job: 'Electrical Fault Finding',
  },
]

function Stars({ count }) {
  return (
    <div style={{ display: 'flex', gap: '2px' }}>
      {Array.from({ length: count }).map((_, i) => (
        <span key={i} style={{ color: '#F5A824', fontSize: '20px', lineHeight: 1 }}>★</span>
      ))}
    </div>
  )
}

export default function Testimonials() {
  const [current, setCurrent] = useState(0)
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    if (paused) return
    const t = setInterval(() => setCurrent(c => (c + 1) % reviews.length), 4500)
    return () => clearInterval(t)
  }, [paused])

  const r = reviews[current]

  return (
    <section id="testimonials" style={{ padding: '6rem 0', background: '#15151A', overflow: 'hidden' }}>
      <div style={{ maxWidth: '80rem', margin: '0 auto', padding: '0 1.5rem' }}>

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6 }}
          style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'flex-end', justifyContent: 'space-between', gap: '1.5rem', marginBottom: '3rem' }}
        >
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
              <span style={{ width: '2rem', height: '1px', background: '#F5A824', display: 'block' }} />
              <span style={{ fontFamily: '"Barlow Condensed", sans-serif', fontWeight: 600, fontSize: '0.7rem', textTransform: 'uppercase', letterSpacing: '0.2em', color: '#F5A824' }}>
                What Clients Say
              </span>
            </div>
            <h2 style={{ fontFamily: '"Barlow Condensed", sans-serif', fontWeight: 900, fontSize: 'clamp(2.5rem, 5vw, 4rem)', textTransform: 'uppercase', lineHeight: 1, color: '#F5F4EF', margin: 0 }}>
              4.9 Stars. <span style={{ color: '#F5A824' }}>147 Reviews.</span>
            </h2>
          </div>
          <a
            href="https://g.page/r/opencircuitsolar/review"
            target="_blank"
            rel="noopener noreferrer"
            style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', border: '1px solid #2A2A38', padding: '0.75rem 1.25rem', color: '#F5F4EF', fontFamily: '"Barlow Condensed", sans-serif', fontWeight: 600, fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.15em', textDecoration: 'none', whiteSpace: 'nowrap' }}
          >
            <span style={{ color: '#F5A824' }}>★★★★★</span>
            Google Verified
            <ExternalLink size={12} />
          </a>
        </motion.div>

        {/* Featured review card */}
        <div
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <div style={{
            background: '#0E0E10',
            border: '1px solid #2A2A38',
            padding: '3rem',
          }}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '2rem', alignItems: 'start' }}>
              <div style={{ gridColumn: 'span 2' }}>
                <div style={{ fontFamily: '"Barlow Condensed", sans-serif', fontWeight: 900, fontSize: '5rem', color: '#F5A824', lineHeight: 0.8, marginBottom: '1rem', userSelect: 'none' }}>"</div>
                <p style={{ color: '#F5F4EF', fontSize: '1.15rem', lineHeight: 1.75, fontWeight: 400, margin: 0, letterSpacing: '0.2px' }}>{r.quote}</p>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', alignItems: 'flex-end', textAlign: 'right' }}>
                <Stars count={r.stars} />
                <div>
                  <p style={{ fontFamily: '"Barlow Condensed", sans-serif', fontWeight: 700, fontSize: '1rem', textTransform: 'uppercase', letterSpacing: '0.1em', color: '#F5F4EF', margin: 0 }}>{r.name}</p>
                  <p style={{ color: '#8888A0', fontSize: '0.875rem', margin: '0.25rem 0 0', letterSpacing: '0.2px' }}>{r.suburb}</p>
                  <p style={{ color: 'rgba(245,168,36,0.6)', fontSize: '0.7rem', fontFamily: '"Barlow Condensed", sans-serif', textTransform: 'uppercase', letterSpacing: '0.12em', margin: '0.5rem 0 0' }}>{r.job}</p>
                </div>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', border: '1px solid rgba(34,197,94,0.3)', background: 'rgba(34,197,94,0.05)', color: '#4ade80', fontSize: '0.65rem', fontFamily: '"Barlow Condensed", sans-serif', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.12em', padding: '0.375rem 0.75rem' }}>
                  ✓ Verified Google Review
                </span>
              </div>
            </div>
          </div>

          {/* Dot nav */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginTop: '1.25rem' }}>
            {reviews.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrent(i)}
                aria-label={`Review ${i + 1}`}
                style={{
                  height: '2px',
                  width: i === current ? '2rem' : '1rem',
                  background: i === current ? '#F5A824' : '#2A2A38',
                  border: 'none',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease',
                  padding: 0,
                }}
              />
            ))}
            <a
              href="https://g.page/r/opencircuitsolar/review"
              target="_blank"
              rel="noopener noreferrer"
              style={{ marginLeft: 'auto', fontFamily: '"Barlow Condensed", sans-serif', fontWeight: 600, fontSize: '0.7rem', textTransform: 'uppercase', letterSpacing: '0.15em', color: '#F5A824', textDecoration: 'none' }}
            >
              See all 147 reviews on Google →
            </a>
          </div>
        </div>

        {/* Mini cards */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1rem', marginTop: '2rem', opacity: 0.4 }}>
          {reviews.filter((_, i) => i !== current).slice(0, 3).map((rv) => (
            <button
              key={rv.name}
              onClick={() => setCurrent(reviews.indexOf(rv))}
              style={{ background: '#0E0E10', border: '1px solid #2A2A38', padding: '1rem', textAlign: 'left', cursor: 'pointer', width: '100%' }}
            >
              <Stars count={rv.stars} />
              <p style={{ color: '#F5F4EF', fontSize: '0.7rem', lineHeight: 1.65, margin: '0.5rem 0 0', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden', letterSpacing: '0.2px' }}>"{rv.quote}"</p>
              <p style={{ color: '#8888A0', fontSize: '0.65rem', margin: '0.5rem 0 0', fontFamily: '"Barlow Condensed", sans-serif', textTransform: 'uppercase', letterSpacing: '0.1em' }}>— {rv.name}, {rv.suburb}</p>
            </button>
          ))}
        </div>

      </div>
    </section>
  )
}
