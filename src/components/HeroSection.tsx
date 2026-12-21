import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowDownRight, Sparkles } from 'lucide-react';
import { MagneticButton, SplitTextReveal } from './MotionPrimitives';

export const HeroSection: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="hero"
      className="relative min-h-screen w-full overflow-hidden bg-[#08090D] flex items-end pb-14 pt-28 md:pb-20 md:pt-36"
    >
      {/* Full-Screen Cinematic Beauty Portrait with Dramatic Cobalt Blue Studio Lighting */}
      <div className="absolute inset-0 z-0">
        <motion.img
          src="/images/bridal-1.jpg"
          alt="Éclat Beauty Studio — Editorial beauty model in dramatic cobalt lighting"
          initial={shouldReduceMotion ? false : { scale: 1.08, opacity: 0.7 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
          className="w-full h-full object-cover object-[center_20%] filter contrast-115 brightness-100"
        />
        {/* Electric Cobalt Blue Studio Rim Light & Editorial Vignette */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'radial-gradient(circle at 72% 28%, rgba(36, 91, 255, 0.52) 0%, rgba(36, 91, 255, 0.14) 38%, rgba(8, 9, 13, 0.92) 78%)',
            mixBlendMode: 'screen',
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#08090D] via-[#08090D]/55 to-[#08090D]/35" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#08090D] via-[#08090D]/50 to-transparent" />
      </div>

      {/* Animated Floating Decorative Elements */}
      {!shouldReduceMotion && (
        <>
          <motion.div
            animate={{ y: [-12, 12, -12], rotate: [0, 8, 0] }}
            transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
            className="hidden md:flex absolute top-32 right-12 lg:right-24 z-10 items-center gap-3 border border-[#245BFF]/50 bg-[#08090D]/60 backdrop-blur-sm px-4 py-2.5"
          >
            <span className="w-2 h-2 bg-[#D5FF00]" />
            <span className="font-label text-[10px] uppercase tracking-[0.26em] text-[#F5F5F5]/90">
              Edition 2026 • Couture Atelier
            </span>
          </motion.div>

          <motion.div
            animate={{ y: [10, -14, 10] }}
            transition={{ duration: 8.5, repeat: Infinity, ease: 'easeInOut' }}
            className="hidden lg:block absolute top-1/2 right-16 z-10 w-24 h-24 border border-[#D5FF00]/30 pointer-events-none"
          >
            <div className="w-3 h-3 border-t-2 border-l-2 border-[#D5FF00] -m-[1px]" />
            <div className="absolute bottom-0 right-0 w-3 h-3 border-b-2 border-r-2 border-[#245BFF] -m-[1px]" />
          </motion.div>
        </>
      )}

      {/* Main Editorial Content */}
      <div className="relative z-20 max-w-[1440px] mx-auto w-full px-6 md:px-12">
        <div className="max-w-5xl">
          {/* Small Acid-Lime Tagline */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.25 }}
            className="inline-flex items-center gap-2.5 mb-6"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#D5FF00]" />
            <span className="font-label text-xs md:text-sm uppercase tracking-[0.34em] text-[#D5FF00] font-semibold">
              Beauty. Boldly Redefined.
            </span>
          </motion.div>

          {/* Huge Harlow Solid Italic Typography */}
          <SplitTextReveal
            as="h1"
            text="BEAUTY WITHOUT LIMITS."
            delay={0.35}
            immediate
            className="font-harlow text-[3.4rem] sm:text-[5.2rem] md:text-[6.8rem] lg:text-[8.2rem] leading-[0.98] text-[#F5F5F5] tracking-tight drop-shadow-[0_10px_30px_rgba(36,91,255,0.35)]"
          />

          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.65 }}
            className="mt-8 md:mt-12 flex flex-col md:flex-row md:items-end justify-between gap-8"
          >
            <p className="max-w-md text-sm md:text-base text-[#F5F5F5]/75 leading-relaxed font-light">
              An avant-garde luxury beauty parlour where editorial makeup artistry, sculptural hair
              architecture, and clinical glass-skin rituals converge under electric cobalt light.
            </p>

            {/* Two Primary CTA Buttons */}
            <div className="flex flex-wrap items-center gap-4">
              <MagneticButton
                href="#services"
                className="inline-flex items-center gap-3 border border-[#F5F5F5]/30 bg-[#08090D]/70 backdrop-blur-sm text-[#F5F5F5] font-label text-xs uppercase tracking-[0.22em] px-7 py-4 hover:border-[#245BFF] hover:bg-[#245BFF] transition-all duration-300"
              >
                Explore Services
                <ArrowDownRight className="w-4 h-4" />
              </MagneticButton>

              <MagneticButton
                href="#booking"
                className="inline-flex items-center gap-3 bg-[#D5FF00] text-[#08090D] font-label text-xs font-bold uppercase tracking-[0.22em] px-8 py-4 hover:bg-[#F5F5F5] transition-all duration-300 shadow-[0_0_32px_rgba(213,255,0,0.25)]"
              >
                Book Your Session
                <ArrowDownRight className="w-4 h-4" />
              </MagneticButton>
            </div>
          </motion.div>
        </div>

        {/* Bottom Editorial Scroll Bar */}
        <div className="mt-14 pt-6 border-t border-[#F5F5F5]/15 flex items-center justify-between text-[11px] font-label uppercase tracking-[0.24em] text-[#F5F5F5]/70">
          <span>Éclat Beauty Studio — Editorial Campaign</span>
          <span className="hidden sm:inline text-[#5B87FF]">Scroll to Enter Atelier</span>
        </div>
      </div>
    </section>
  );
};
