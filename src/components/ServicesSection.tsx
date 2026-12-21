import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { SERVICES } from '../data/studioData';
import { EditorialReveal, SplitTextReveal } from './MotionPrimitives';

interface ServicesSectionProps {
  onSelectService: (serviceTitle: string) => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({ onSelectService }) => {
  return (
    <section id="services" className="relative py-24 md:py-36 bg-[#08090D] border-t border-[#F5F5F5]/8">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-16 md:mb-24">
          <div>
            <EditorialReveal>
              <div className="flex items-center gap-3 mb-5">
                <span className="w-8 h-[1.5px] bg-[#D5FF00]" />
                <span className="font-label text-xs uppercase tracking-[0.28em] text-[#5B87FF]">
                  02 / Curated Menu
                </span>
              </div>
            </EditorialReveal>
            <SplitTextReveal
              text="THE ATELIER SERVICES."
              className="font-harlow text-4xl sm:text-6xl lg:text-7xl text-[#F5F5F5] leading-[0.95]"
            />
          </div>

          <EditorialReveal delay={0.15}>
            <p className="max-w-md text-sm md:text-base text-[#F5F5F5]/65 font-light leading-relaxed">
              Seven signature disciplines executed with couture products, sterile precision, and
              tailored consultation. Prices shown are starting editorial estimates.
            </p>
          </EditorialReveal>
        </div>

        {/* Asymmetric Editorial Service Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-14">
          {SERVICES.map((service, idx) => {
            const isFeature = idx === 1; // Bridal Makeup spans wider on lg for editorial rhythm
            return (
              <motion.article
                key={service.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{ duration: 0.6, delay: (idx % 3) * 0.06 }}
                className={`group relative flex flex-col bg-[#17191F]/50 border border-[#F5F5F5]/10 hover:border-[#245BFF] transition-colors duration-500 ${
                  isFeature ? 'lg:col-span-2' : ''
                }`}
              >
                {/* Image Frame */}
                <div
                  className={`relative overflow-hidden bg-[#08090D] ${
                    isFeature ? 'aspect-[16/10] md:aspect-[16/9]' : 'aspect-[4/5]'
                  }`}
                >
                  <img
                    src={service.image}
                    alt={service.title}
                    className={`w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 ${
                      service.imageTreatment || ''
                    }`}
                  />
                  {/* Top & Bottom Editorial Scrims for Crisp Readability */}
                  <div className="absolute inset-0 bg-gradient-to-b from-[#08090D]/80 via-transparent to-transparent" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#08090D] via-[#08090D]/25 to-transparent opacity-90" />
                  <div className="absolute inset-0 bg-[#245BFF]/0 group-hover:bg-[#245BFF]/20 transition-colors duration-500 mix-blend-screen" />

                  {/* Top Index & Category */}
                  <div className="absolute top-5 left-5 right-5 flex items-center justify-between">
                    <span className="font-harlow text-2xl text-[#D5FF00]">{service.index}</span>
                    <span className="font-label text-[10px] uppercase tracking-[0.22em] bg-[#08090D]/80 border border-[#F5F5F5]/15 px-3 py-1 text-[#F5F5F5]/80">
                      {service.category}
                    </span>
                  </div>

                  {/* Starting Price Badge */}
                  <div className="absolute bottom-5 left-5">
                    <span className="font-label text-[10px] uppercase tracking-[0.2em] text-[#F5F5F5]/80 block">
                      Starting From
                    </span>
                    <span className="font-label text-xl font-bold text-[#F5F5F5] tracking-tight">
                      {service.startingPrice}
                    </span>
                  </div>
                </div>

                {/* Editorial Details */}
                <div className="p-6 md:p-7 flex flex-col flex-1 justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-4 mb-3">
                      <h3 className="font-harlow text-2xl md:text-3xl text-[#F5F5F5] group-hover:text-[#D5FF00] transition-colors">
                        {service.title}
                      </h3>
                    </div>
                    <p className="text-sm text-[#F5F5F5]/75 leading-relaxed font-light mb-6">
                      {service.description}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-[#F5F5F5]/10 flex items-center justify-between">
                    <span className="font-label text-[11px] uppercase tracking-[0.2em] text-[#F5F5F5]/65">
                      {service.duration}
                    </span>
                    <button
                      type="button"
                      onClick={() => onSelectService(service.title)}
                      className="inline-flex items-center gap-2 font-label text-xs uppercase tracking-[0.2em] text-[#D5FF00] hover:text-[#F5F5F5] transition-colors cursor-pointer"
                    >
                      Reserve
                      <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </button>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
