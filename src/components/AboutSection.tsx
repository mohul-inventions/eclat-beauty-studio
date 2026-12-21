import React from 'react';
import { EditorialReveal, ParallaxImage, SplitTextReveal } from './MotionPrimitives';

export const AboutSection: React.FC = () => {
  return (
    <section id="about" className="relative py-24 md:py-36 bg-[#08090D] overflow-hidden">
      {/* Subtle Cobalt Ambient Glow */}
      <div className="absolute -left-40 top-24 w-[480px] h-[480px] rounded-full bg-[#245BFF]/10 blur-[140px] pointer-events-none" />

      <div className="max-w-[1440px] mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Column: Editorial Typography & Brand Story */}
          <div className="lg:col-span-6 relative z-10">
            <EditorialReveal>
              <div className="flex items-center gap-3 mb-6">
                <span className="w-8 h-[1.5px] bg-[#245BFF]" />
                <span className="font-label text-xs uppercase tracking-[0.28em] text-[#D5FF00]">
                  01 / The Atelier Philosophy
                </span>
              </div>
            </EditorialReveal>

            <SplitTextReveal
              text="NOT JUST BEAUTY. AN EXPERIENCE."
              className="font-harlow text-4xl sm:text-6xl lg:text-[4.4rem] leading-[0.98] text-[#F5F5F5] mb-8"
            />

            <EditorialReveal delay={0.15}>
              <p className="text-base md:text-lg text-[#F5F5F5]/80 leading-relaxed font-light mb-6 max-w-xl">
                Born from backstage fashion-week precision and bespoke Indian bridal heritage,{' '}
                <strong className="font-semibold text-[#F5F5F5]">ÉCLAT BEAUTY STUDIO</strong>{' '}
                reimagines the modern beauty parlour as a private, sensory luxury sanctuary.
              </p>
              <p className="text-sm md:text-base text-[#F5F5F5]/60 leading-relaxed font-light mb-10 max-w-xl">
                Every appointment begins with undertone mapping, scalp diagnostics, and skin-barrier
                alchemy. No rushed chairs. No cookie-cutter looks. Just sculptural artistry crafted
                to command every room you walk into.
              </p>
            </EditorialReveal>

            {/* Editorial Metrics */}
            <EditorialReveal delay={0.25}>
              <div className="grid grid-cols-3 gap-6 pt-8 border-t border-[#F5F5F5]/12 max-w-lg">
                <div>
                  <span className="font-harlow text-3xl md:text-4xl text-[#D5FF00]">12+</span>
                  <p className="font-label text-[10px] uppercase tracking-[0.2em] text-[#F5F5F5]/55 mt-1">
                    Master Artists
                  </p>
                </div>
                <div>
                  <span className="font-harlow text-3xl md:text-4xl text-[#F5F5F5]">450+</span>
                  <p className="font-label text-[10px] uppercase tracking-[0.2em] text-[#F5F5F5]/55 mt-1">
                    Couture Brides
                  </p>
                </div>
                <div>
                  <span className="font-harlow text-3xl md:text-4xl text-[#245BFF]">100%</span>
                  <p className="font-label text-[10px] uppercase tracking-[0.2em] text-[#F5F5F5]/55 mt-1">
                    Bespoke Rituals
                  </p>
                </div>
              </div>
            </EditorialReveal>
          </div>

          {/* Right Column: Overlapping Asymmetrical Beauty Photographs */}
          <div className="lg:col-span-6 relative min-h-[480px] sm:min-h-[580px] flex items-center justify-center">
            {/* Primary Back Image */}
            <div className="relative w-[78%] sm:w-[72%] ml-auto aspect-[3/4] border border-[#F5F5F5]/10 bg-[#17191F]">
              <ParallaxImage
                src="/images/salon-1.jpg"
                alt="Éclat Beauty Studio minimalist monochrome atelier"
                className="w-full h-full"
                imgClassName="grayscale contrast-125 brightness-85"
                speed={35}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#08090D]/80 via-transparent to-[#245BFF]/20 pointer-events-none" />
            </div>

            {/* Overlapping Foreground Editorial Portrait */}
            <EditorialReveal
              delay={0.2}
              className="absolute left-0 sm:left-4 bottom-4 sm:bottom-8 w-[54%] sm:w-[50%] aspect-[4/5] border-2 border-[#245BFF] bg-[#08090D] shadow-[0_25px_70px_rgba(0,0,0,0.85)] overflow-hidden group"
            >
              <img
                src="/images/makeup-eye.jpg"
                alt="Luminous editorial eye and brow artistry"
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 contrast-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#08090D]/80 via-transparent to-transparent" />
              <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between">
                <span className="font-label text-[10px] uppercase tracking-[0.22em] text-[#D5FF00]">
                  Glass-Skin Finish
                </span>
                <span className="w-2 h-2 bg-[#D5FF00]" />
              </div>
            </EditorialReveal>
          </div>
        </div>
      </div>
    </section>
  );
};
