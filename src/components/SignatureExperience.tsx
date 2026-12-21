import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { EditorialReveal, MagneticButton, ParallaxImage, SplitTextReveal } from './MotionPrimitives';

export const SignatureExperience: React.FC = () => {
  return (
    <section id="signature" className="relative bg-[#17191F] border-y border-[#F5F5F5]/10 overflow-hidden">
      <div className="grid grid-cols-1 lg:grid-cols-2 min-h-[85vh]">
        {/* Left Side: Full-Bleed Dramatic Image */}
        <div className="relative min-h-[460px] lg:min-h-full bg-[#08090D] overflow-hidden">
          <ParallaxImage
            src="/images/bridal-2.jpg"
            alt="Signature luxury beauty experience at Éclat Studio"
            className="w-full h-full absolute inset-0"
            imgClassName="object-cover object-top contrast-115"
            speed={50}
          />
          {/* Cobalt Light Wash */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                'linear-gradient(135deg, rgba(36, 91, 255, 0.35) 0%, rgba(8, 9, 13, 0.15) 55%, rgba(8, 9, 13, 0.85) 100%)',
            }}
          />
          <div className="absolute bottom-8 left-8 z-10 border border-[#D5FF00]/40 bg-[#08090D]/80 backdrop-blur-sm px-4 py-2">
            <span className="font-label text-[10px] uppercase tracking-[0.26em] text-[#D5FF00]">
              Private Suite • Bespoke Lighting Calibration
            </span>
          </div>
        </div>

        {/* Right Side: Oversized Typography & Editorial Manifesto */}
        <div className="flex flex-col justify-between p-8 sm:p-14 lg:p-20 bg-[#08090D] relative">
          <div className="absolute right-0 top-0 w-64 h-64 bg-[#245BFF]/12 blur-[100px] pointer-events-none" />

          <div>
            <EditorialReveal>
              <span className="font-label text-xs uppercase tracking-[0.28em] text-[#5B87FF] block mb-6">
                03 / Signature Experience
              </span>
            </EditorialReveal>

            <SplitTextReveal
              text="YOUR BEAUTY. YOUR RULES."
              className="font-harlow text-5xl sm:text-6xl lg:text-[5.2rem] leading-[0.94] text-[#F5F5F5] mb-8"
            />
          </div>

          <EditorialReveal delay={0.2} className="space-y-8 my-auto">
            <p className="text-base md:text-lg text-[#F5F5F5]/75 font-light leading-relaxed max-w-lg">
              We calibrate every look under three distinct studio light temperatures — daylight,
              warm candlelit mandap, and high-flash editorial — so your complexion stays seamless
              in person and on 4K cinema lenses.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-6 border-t border-[#F5F5F5]/10">
              <div>
                <h4 className="font-label text-xs uppercase tracking-[0.22em] text-[#D5FF00] mb-2">
                  Undertone Alchemy
                </h4>
                <p className="text-xs text-[#F5F5F5]/60 leading-relaxed">
                  Custom-blended pigments for South Asian &amp; global skin tones with zero grey cast.
                </p>
              </div>
              <div>
                <h4 className="font-label text-xs uppercase tracking-[0.22em] text-[#D5FF00] mb-2">
                  Private Suites
                </h4>
                <p className="text-xs text-[#F5F5F5]/60 leading-relaxed">
                  Acoustic privacy, curated ambient soundscapes, and unhurried one-on-one artistry.
                </p>
              </div>
            </div>

            <div className="pt-4">
              <MagneticButton
                href="#booking"
                className="inline-flex items-center gap-3 bg-[#245BFF] text-[#F5F5F5] font-label text-xs font-bold uppercase tracking-[0.22em] px-8 py-4 hover:bg-[#D5FF00] hover:text-[#08090D] transition-colors"
              >
                Experience The Atelier
                <ArrowUpRight className="w-4 h-4" />
              </MagneticButton>
            </div>
          </EditorialReveal>
        </div>
      </div>
    </section>
  );
};
