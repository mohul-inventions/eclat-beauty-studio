import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { MagneticButton } from './MotionPrimitives';

const NAV_LINKS = [
  { label: 'Atelier', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Experience', href: '#signature' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Bridal', href: '#bridal' },
];

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-[#08090D]/90 backdrop-blur-md border-b border-[#F5F5F5]/10 py-4'
            : 'bg-transparent py-6'
        }`}
      >
        <div className="max-w-[1440px] mx-auto px-6 md:px-12 flex items-center justify-between">
          {/* Brand Logo */}
          <a href="#hero" className="group flex items-baseline gap-3">
            <span className="font-harlow text-2xl md:text-3xl text-[#F5F5F5] tracking-tight transition-colors group-hover:text-[#D5FF00]">
              Éclat
            </span>
            <span className="hidden sm:inline-block font-label text-[10px] tracking-[0.28em] uppercase text-[#F5F5F5]/60">
              Beauty Studio
            </span>
          </a>

          {/* Desktop Navigation with animated underline */}
          <nav className="hidden lg:flex items-center gap-10" aria-label="Primary navigation">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="group relative font-label text-xs uppercase tracking-[0.22em] text-[#F5F5F5]/80 hover:text-[#F5F5F5] transition-colors py-1"
              >
                {link.label}
                <span className="absolute left-0 bottom-0 h-[1.5px] w-0 bg-[#D5FF00] transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </nav>

          {/* Right CTA + Mobile Toggle */}
          <div className="flex items-center gap-4">
            <MagneticButton
              href="#booking"
              className="hidden sm:inline-flex items-center gap-2 bg-[#D5FF00] text-[#08090D] font-label text-xs font-bold uppercase tracking-[0.18em] px-5 py-3 hover:bg-[#F5F5F5] transition-colors"
            >
              Book Session
              <ArrowUpRight className="w-4 h-4" />
            </MagneticButton>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              className="lg:hidden p-2 text-[#F5F5F5] hover:text-[#D5FF00] transition-colors border border-[#F5F5F5]/15"
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Animated Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-[70] bg-[#08090D] flex flex-col justify-between p-8"
          >
            <div className="flex items-center justify-between border-b border-[#F5F5F5]/10 pb-6">
              <span className="font-harlow text-3xl text-[#F5F5F5]">Éclat</span>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close navigation menu"
                className="p-2 text-[#F5F5F5] hover:text-[#D5FF00] border border-[#F5F5F5]/15"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <nav className="flex flex-col gap-6 my-auto" aria-label="Mobile navigation">
              {NAV_LINKS.map((link, idx) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  initial={{ opacity: 0, x: 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 + idx * 0.06 }}
                  className="font-harlow text-4xl text-[#F5F5F5] hover:text-[#D5FF00] transition-colors flex items-baseline gap-4"
                >
                  <span className="font-label text-xs text-[#245BFF]">0{idx + 1}</span>
                  {link.label}
                </motion.a>
              ))}
            </nav>

            <div className="pt-6 border-t border-[#F5F5F5]/10 flex flex-col gap-4">
              <a
                href="#booking"
                onClick={() => setMobileOpen(false)}
                className="w-full text-center bg-[#D5FF00] text-[#08090D] font-label text-xs font-bold uppercase tracking-[0.2em] py-4"
              >
                Book Your Session
              </a>
              <p className="font-label text-[11px] uppercase tracking-[0.2em] text-[#F5F5F5]/45 text-center">
                Beauty. Boldly Redefined.
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
