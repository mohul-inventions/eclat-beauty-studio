import React from 'react';
import { ArrowUpRight, Crown } from 'lucide-react';
import { EditorialReveal, MagneticButton, ParallaxImage, SplitTextReveal } from './MotionPrimitives';

interface BridalSectionProps {
  onBookBridal: () => void;
}

export const BridalSection: React.FC<BridalSectionProps> = ({ onBookBridal }) => {
  return (
    <section
      id="bridal"
      className="relative py-24 md:py-36 bg-[#08090D] border-t border-[#F5F5F5]/10 overflow-hidden"
    >
      {/* Dramatic Cobalt Backdrop Glow */}
      <div className="absolute right-0 top-1/4 w-[520px] h-[520px] rounded-full bg-[#245BFF]/15 blur-[150px] pointer-events-none" />

      <div className="max-w-[1440px] mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left: Grand Indian Bridal Photography Stack */}
          <div className="lg:col-span-6 relative">
            <div className="relative aspect-[4/5] border border-[#245BFF]/50 bg-[#17191F] overflow-hidden">
              <ParallaxImage
                src="/images/bridal-2.jpg"
                alt="Grand Indian bridal makeup portrait at Éclat Beauty Studio"
                className="w-full h-full"
                imgClassName="object-cover object-top contrast-110"
                speed={40}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#08090D] via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 flex items-center justify-between">
                <span className="font-label text-[11px] uppercase tracking-[0.24em] text-[#D5FF00]">
                  Couture Indian Bridal Suite
                </span>
                <Crown className="w-4 h-4 text-[#D5FF00]" />
              </div>
            </div>
          </div>

          {/* Right: Editorial Bridal Manifesto & Consultation CTA */}
          <div className="lg:col-span-6 lg:pl-8">
            <EditorialReveal>
              <div className="flex items-center gap-3 mb-6">
                <span className="w-8 h-[1.5px] bg-[#D5FF00]" />
                <span className="font-label text-xs uppercase tracking-[0.28em] text-[#245BFF]">
                  05 / Bridal Couture
                </span>
              </div>
            </EditorialReveal>

            <SplitTextReveal
              text="THE BRIDE. THE MOMENT. THE MAGIC."
              className="font-harlow text-4xl sm:text-6xl lg:text-[4.6rem] leading-[0.95] text-[#F5F5F5] mb-8"
            />

            <EditorialReveal delay={0.15}>
              <p className="text-base md:text-lg text-[#F5F5F5]/80 font-light leading-relaxed mb-6">
                From Haldi glow and Sangeet high-glam to the timeless Royal Muhurtham or
                Reception look, our Bridal Atelier crafts heirloom-grade Indian bridal beauty that
                honors your ensemble, jewelry, and personality.
              </p>

              <ul className="space-y-4 mb-10 border-y border-[#F5F5F5]/10 py-6">
                {[
                  'Private 90-minute Bridal Trial & Undertone Mapping',
                  'Saree / Lehenga Draping & Heritage Hair Floral Architecture',
                  'Sweat-proof, Flash-tested Airbrush & HD Skin Finishes',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm text-[#F5F5F5]/75">
                    <span className="w-1.5 h-1.5 bg-[#D5FF00] mt-2 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <MagneticButton
                onClick={onBookBridal}
                className="inline-flex items-center gap-3 bg-[#D5FF00] text-[#08090D] font-label text-xs font-bold uppercase tracking-[0.22em] px-8 py-4 hover:bg-[#F5F5F5] transition-colors cursor-pointer"
              >
                Book Bridal Consultation
                <ArrowUpRight className="w-4 h-4" />
              </MagneticButton>
            </EditorialReveal>
          </div>
        </div>
      </div>
    </section>
  );
};
