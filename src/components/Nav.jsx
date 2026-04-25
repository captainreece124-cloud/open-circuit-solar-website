import { useState, useEffect } from 'react'
import { Menu, X, Zap } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

const links = [
  { label: 'Services', href: '#services' },
  { label: 'How It Works', href: '#how-it-works' },
  { label: 'Our Work', href: '#gallery' },
  { label: 'Reviews', href: '#testimonials' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
]

export default function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const handleLink = (href) => {
    setOpen(false)
    setTimeout(() => {
      document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })
    }, 50)
  }

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-charcoal/95 backdrop-blur-md border-b border-border shadow-xl'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">

          {/* Logo */}
          <a
            href="#top"
            onClick={(e) => { e.preventDefault(); handleLink('#top') }}
            className="flex items-center gap-2.5 group"
          >
            <div className="w-9 h-9 bg-gold rounded-full flex items-center justify-center group-hover:bg-gold-dark transition-colors">
              <Zap className="w-5 h-5 text-charcoal fill-charcoal" />
            </div>
            <div className="leading-none">
              <div className="font-display font-900 text-base uppercase tracking-wider text-cream">
                Open Circuit
              </div>
              <div className="font-display text-[10px] uppercase tracking-[0.2em] text-muted">
                Electrical · Solar
              </div>
            </div>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-7">
            {links.map((l) => (
              <button
                key={l.href}
                onClick={() => handleLink(l.href)}
                className="font-display font-semibold text-sm uppercase tracking-widest text-muted hover:text-cream transition-colors"
              >
                {l.label}
              </button>
            ))}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden lg:flex items-center gap-3">
            <a
              href="tel:0677035138"
              className="font-display font-bold text-sm uppercase tracking-widest text-cream hover:text-gold transition-colors"
            >
              067 703 5138
            </a>
            <button
              onClick={() => handleLink('#contact')}
              className="bg-gold hover:bg-gold-dark text-charcoal font-display font-bold text-sm uppercase tracking-widest px-5 py-2.5 transition-all btn-glow"
            >
              Free Assessment
            </button>
          </div>

          {/* Mobile toggle */}
          <button
            onClick={() => setOpen(!open)}
            className="lg:hidden text-cream p-2"
            aria-label="Toggle menu"
          >
            {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="lg:hidden bg-card border-b border-border overflow-hidden"
          >
            <div className="px-4 py-4 flex flex-col gap-1">
              {links.map((l) => (
                <button
                  key={l.href}
                  onClick={() => handleLink(l.href)}
                  className="font-display font-semibold text-sm uppercase tracking-widest text-muted hover:text-cream py-3 border-b border-border/50 text-left transition-colors"
                >
                  {l.label}
                </button>
              ))}
              <div className="pt-4 flex flex-col gap-3">
                <a
                  href="tel:0677035138"
                  className="font-display font-bold text-sm uppercase tracking-widest text-cream text-center py-3 border border-border"
                >
                  Call 067 703 5138
                </a>
                <button
                  onClick={() => handleLink('#contact')}
                  className="bg-gold text-charcoal font-display font-bold text-sm uppercase tracking-widest py-3"
                >
                  Get Free Quote
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
