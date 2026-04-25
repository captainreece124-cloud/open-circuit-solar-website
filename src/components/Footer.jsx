import { Zap, Phone, MapPin, Clock, ArrowUp } from 'lucide-react'

function InstagramIcon({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  )
}

const serviceLinks = [
  'Solar Installations',
  'Inverters & Backup Power',
  'Electrical Repairs',
  'DB Board Replacements',
  'Compliance Certificates',
  'Maintenance & Support',
]

const quickLinks = [
  { label: 'Home', href: '#top' },
  { label: 'Services', href: '#services' },
  { label: 'How It Works', href: '#how-it-works' },
  { label: 'Our Work', href: '#gallery' },
  { label: 'Reviews', href: '#testimonials' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
]

export default function Footer() {
  const scrollTop = () => window.scrollTo({ top: 0, behavior: 'smooth' })
  const handleNav = (href) => {
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <footer className="bg-[#0A0A0C] border-t border-border">

      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10">

          {/* Brand */}
          <div className="lg:col-span-1 flex flex-col gap-5">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 bg-gold rounded-full flex items-center justify-center">
                <Zap className="w-5 h-5 text-charcoal fill-charcoal" />
              </div>
              <div className="leading-none">
                <div className="font-display font-black text-sm uppercase tracking-wider text-cream">
                  Open Circuit
                </div>
                <div className="font-display text-[10px] uppercase tracking-[0.2em] text-muted">
                  Electrical · Solar
                </div>
              </div>
            </div>
            <p className="text-muted text-sm leading-relaxed">
              Registered electrical contractor and solar installer based in
              Glenwood, serving the Greater Durban Area with professional
              workmanship and certified compliance.
            </p>
            <div className="flex gap-2">
              {['REGISTERED', 'COC CERTIFIED', 'FREE QUOTES'].map((b) => (
                <span
                  key={b}
                  className="font-display font-semibold text-[9px] uppercase tracking-wider border border-gold/30 text-gold/80 px-2 py-1"
                >
                  {b}
                </span>
              ))}
            </div>
            <a
              href="https://www.instagram.com/opencircuitsolar/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-muted hover:text-cream transition-colors text-sm"
            >
              <InstagramIcon className="w-4 h-4" />
              @opencircuitsolar
            </a>
          </div>

          {/* Services */}
          <div>
            <p className="font-display font-bold text-xs uppercase tracking-[0.15em] text-gold mb-5">
              Services
            </p>
            <ul className="flex flex-col gap-2.5">
              {serviceLinks.map((s) => (
                <li key={s}>
                  <button
                    onClick={() => handleNav('#services')}
                    className="text-muted hover:text-cream text-sm transition-colors text-left"
                  >
                    {s}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <p className="font-display font-bold text-xs uppercase tracking-[0.15em] text-gold mb-5">
              Quick Links
            </p>
            <ul className="flex flex-col gap-2.5">
              {quickLinks.map(({ label, href }) => (
                <li key={href}>
                  <button
                    onClick={() => handleNav(href)}
                    className="text-muted hover:text-cream text-sm transition-colors text-left"
                  >
                    {label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <p className="font-display font-bold text-xs uppercase tracking-[0.15em] text-gold mb-5">
              Contact
            </p>
            <ul className="flex flex-col gap-4">
              <li>
                <a
                  href="tel:0677035138"
                  className="flex items-start gap-2 text-muted hover:text-cream transition-colors group"
                >
                  <Phone className="w-4 h-4 text-gold mt-0.5 flex-shrink-0" />
                  <span className="text-sm">067 703 5138</span>
                </a>
              </li>
              <li>
                <a
                  href="https://wa.me/27676381778"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-2 text-muted hover:text-cream transition-colors"
                >
                  <Phone className="w-4 h-4 text-gold mt-0.5 flex-shrink-0" />
                  <span className="text-sm">+27 67 638 1778 (WhatsApp)</span>
                </a>
              </li>
              <li>
                <a
                  href="https://maps.google.com/?q=135+Lena+Ahrens+Rd,+Glenwood,+Durban"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-2 text-muted hover:text-cream transition-colors"
                >
                  <MapPin className="w-4 h-4 text-gold mt-0.5 flex-shrink-0" />
                  <span className="text-sm">
                    135 Lena Ahrens Rd
                    <br />
                    Glenwood, Durban 4001
                  </span>
                </a>
              </li>
              <li className="flex items-start gap-2 text-muted">
                <Clock className="w-4 h-4 text-gold mt-0.5 flex-shrink-0" />
                <span className="text-sm">
                  Mon–Fri: 8:00am – 4:30pm
                  <br />
                  <span className="text-xs text-muted/60">WhatsApp after hours</span>
                </span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-muted text-xs font-display uppercase tracking-wider">
            © 2025 Open Circuit Solar &amp; Electrical. All rights reserved. Durban, South Africa.
          </p>
          <div className="flex items-center gap-6">
            <p className="text-muted text-xs font-display uppercase tracking-wider">
              Free Quotes · 067 703 5138 · Durban
            </p>
            <button
              onClick={scrollTop}
              className="w-8 h-8 bg-gold/10 border border-gold/20 flex items-center justify-center hover:bg-gold/20 transition-colors"
              aria-label="Back to top"
            >
              <ArrowUp className="w-4 h-4 text-gold" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  )
}
