import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { TESTIMONIALS } from '../data/studioData';
import { EditorialReveal, SplitTextReveal } from './MotionPrimitives';

export const TestimonialsSection: React.FC = () => {
  const [active, setActive] = useState(0);

  const prev = () => setActive((i) => (i === 0 ? TESTIMONIALS.length - 1 : i - 1));
  const next = () => setActive((i) => (i === TESTIMONIALS.length - 1 ? 0 : i + 1));

  const current = TESTIMONIALS[active];

  return (
    <section id="testimonials" className="relative py-24 md:py-32 bg-[#17191F]/45 border-t border-[#F5F5F5]/10">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div>
            <EditorialReveal>
              <span className="font-label text-xs uppercase tracking-[0.28em] text-[#D5FF00] block mb-4">
                06 / Client Voices • Sample Demo Testimonials
              </span>
            </EditorialReveal>
            <SplitTextReveal
              text="WORN WITH CONFIDENCE."
              className="font-harlow text-4xl sm:text-5xl md:text-6xl text-[#F5F5F5]"
            />
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={prev}
              aria-label="Previous testimonial"
              className="w-12 h-12 border border-[#F5F5F5]/20 flex items-center justify-center text-[#F5F5F5] hover:border-[#D5FF00] hover:text-[#D5FF00] transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={next}
              aria-label="Next testimonial"
              className="w-12 h-12 border border-[#F5F5F5]/20 flex items-center justify-center text-[#F5F5F5] hover:border-[#D5FF00] hover:text-[#D5FF00] transition-colors cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="relative border border-[#F5F5F5]/10 bg-[#08090D] p-8 sm:p-12 md:p-16">
          <Quote className="w-10 h-10 text-[#245BFF] mb-8 opacity-80" />

          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -18 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="max-w-4xl"
            >
              <p className="font-harlow text-2xl sm:text-3xl md:text-4xl text-[#F5F5F5] leading-snug mb-10">
                &ldquo;{current.quote}&rdquo;
              </p>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-6 border-t border-[#F5F5F5]/10">
                <div>
                  <h4 className="font-label text-sm uppercase tracking-[0.2em] text-[#D5FF00]">
                    {current.name}
                  </h4>
                  <p className="font-label text-xs text-[#F5F5F5]/55 mt-1">{current.role}</p>
                </div>
                <span className="font-label text-[11px] uppercase tracking-[0.22em] border border-[#245BFF]/50 px-3 py-1.5 text-[#F5F5F5]/80">
                  {current.service}
                </span>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};
