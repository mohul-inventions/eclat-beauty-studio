import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { MoveHorizontal } from 'lucide-react';
import { GALLERY_ITEMS } from '../data/studioData';
import { EditorialReveal, SplitTextReveal } from './MotionPrimitives';

export const TransformationGallery: React.FC = () => {
  const [sliderPos, setSliderPos] = useState(52);
  const [dragging, setDragging] = useState(false);
  const compareRef = useRef<HTMLDivElement>(null);

  const updateFromClientX = (clientX: number) => {
    if (!compareRef.current) return;
    const rect = compareRef.current.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setSliderPos(Math.min(95, Math.max(5, Math.round(pct))));
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    setDragging(true);
    e.currentTarget.setPointerCapture(e.pointerId);
    updateFromClientX(e.clientX);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragging) return;
    updateFromClientX(e.clientX);
  };

  const handlePointerUp = () => {
    setDragging(false);
  };

  return (
    <section id="gallery" className="relative py-24 md:py-36 bg-[#08090D]">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-16">
          <div>
            <EditorialReveal>
              <div className="flex items-center gap-3 mb-5">
                <span className="w-8 h-[1.5px] bg-[#245BFF]" />
                <span className="font-label text-xs uppercase tracking-[0.28em] text-[#D5FF00]">
                  04 / Transformation Gallery
                </span>
              </div>
            </EditorialReveal>
            <SplitTextReveal
              text="THE LOOKBOOK ARCHIVE."
              className="font-harlow text-4xl sm:text-6xl lg:text-7xl text-[#F5F5F5] leading-[0.98]"
            />
          </div>

          <EditorialReveal delay={0.15}>
            <p className="max-w-md text-sm text-[#F5F5F5]/70 font-light leading-relaxed">
              Curated editorial portraits and bridal transformations. Varied silhouettes, dramatic
              studio lighting, and effortless skin finishes.
            </p>
          </EditorialReveal>
        </div>

        {/* Interactive Sample Before / After Comparison Showcase */}
        <EditorialReveal className="mb-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 border border-[#F5F5F5]/12 bg-[#17191F]/40">
            <div className="lg:col-span-5 p-8 md:p-12 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-[#F5F5F5]/10">
              <div>
                <span className="inline-block font-label text-[10px] uppercase tracking-[0.26em] bg-[#245BFF]/25 border border-[#5B87FF] text-[#F5F5F5] px-3 py-1 mb-6">
                  Sample Demo Presentation • Before &amp; After
                </span>
                <h3 className="font-harlow text-3xl md:text-4xl text-[#F5F5F5] mb-4">
                  Sculpted Bridal Radiance
                </h3>
                <p className="text-sm text-[#F5F5F5]/75 font-light leading-relaxed mb-6">
                  Drag directly across the portrait or use the slider below to preview our{' '}
                  <span className="text-[#D5FF00]">Natural Prep → Full Editorial Glam</span>{' '}
                  sample transformation. Illustrates tonal correction, luminous highlighting, and
                  precision brow framing.
                </p>
              </div>

              <div className="space-y-3 pt-6 border-t border-[#F5F5F5]/10 font-label text-xs uppercase tracking-[0.2em]">
                <div className="flex justify-between text-[#F5F5F5]/70">
                  <span>Left — Natural Prep (Sample)</span>
                  <span className="text-[#D5FF00]">Right — Éclat Finish</span>
                </div>
                <input
                  type="range"
                  min={5}
                  max={95}
                  value={sliderPos}
                  onChange={(e) => setSliderPos(Number(e.target.value))}
                  aria-label="Before and after transformation comparison slider"
                  className="w-full accent-[#D5FF00] cursor-ew-resize"
                />
              </div>
            </div>

            <div
              ref={compareRef}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerCancel={handlePointerUp}
              className="lg:col-span-7 relative aspect-[16/11] sm:aspect-[16/10] overflow-hidden select-none touch-none cursor-ew-resize bg-[#08090D]"
            >
              {/* AFTER Layer (Full Editorial Color & Glow) */}
              <img
                src="/images/bridal-1.jpg"
                alt="After — Sample editorial bridal transformation"
                draggable={false}
                className="absolute inset-0 w-full h-full object-cover object-[center_20%] contrast-115 saturate-115 pointer-events-none"
              />
              <span className="absolute top-4 right-4 z-10 font-label text-[10px] uppercase tracking-[0.24em] bg-[#D5FF00] text-[#08090D] font-bold px-3 py-1 pointer-events-none">
                After (Sample)
              </span>

              {/* BEFORE Layer (Muted Natural Prep Simulation) */}
              <div
                className="absolute inset-0 overflow-hidden pointer-events-none"
                style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
              >
                <img
                  src="/images/bridal-1.jpg"
                  alt="Before — Sample natural prep stage"
                  draggable={false}
                  className="absolute inset-0 w-full h-full object-cover object-[center_20%] grayscale-[75%] brightness-90 contrast-90"
                />
                <span className="absolute top-4 left-4 z-10 font-label text-[10px] uppercase tracking-[0.24em] bg-[#08090D]/85 border border-[#F5F5F5]/25 text-[#F5F5F5] px-3 py-1">
                  Before (Sample)
                </span>
              </div>

              {/* Divider Handle */}
              <div
                className="absolute top-0 bottom-0 w-[2px] bg-[#D5FF00] z-20 pointer-events-none"
                style={{ left: `${sliderPos}%` }}
              >
                <div className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 bg-[#08090D] border-2 border-[#D5FF00] flex items-center justify-center text-[#D5FF00] shadow-lg">
                  <MoveHorizontal className="w-4 h-4" />
                </div>
              </div>
            </div>
          </div>
        </EditorialReveal>

        {/* Editorial Mixed-Aspect Ratio Portfolio Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 items-start">
          {GALLERY_ITEMS.map((item, idx) => {
            const colSpan =
              idx === 0
                ? 'lg:col-span-4'
                : idx === 1
                ? 'lg:col-span-4 lg:mt-14'
                : idx === 2
                ? 'lg:col-span-4'
                : 'lg:col-span-12';

            return (
              <motion.figure
                key={item.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{ duration: 0.65, delay: idx * 0.06 }}
                className={`group relative overflow-hidden bg-[#17191F] border border-[#F5F5F5]/10 hover:border-[#245BFF] transition-colors duration-500 ${colSpan}`}
              >
                <div className={`relative overflow-hidden ${item.aspectClass}`}>
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#08090D] via-[#08090D]/15 to-transparent opacity-85" />
                  <div className="absolute top-4 left-4">
                    <span className="font-label text-[10px] uppercase tracking-[0.22em] bg-[#08090D]/80 border border-[#5B87FF]/70 text-[#F5F5F5] px-3 py-1">
                      {item.tag}
                    </span>
                  </div>
                </div>
                <figcaption className="p-5 flex items-baseline justify-between gap-4 border-t border-[#F5F5F5]/10">
                  <div>
                    <h4 className="font-harlow text-2xl text-[#F5F5F5] group-hover:text-[#D5FF00] transition-colors">
                      {item.title}
                    </h4>
                    <p className="font-label text-[11px] uppercase tracking-[0.16em] text-[#F5F5F5]/65 mt-1">
                      {item.subtitle}
                    </p>
                  </div>
                  <span className="font-label text-xs text-[#5B87FF]">0{idx + 1}</span>
                </figcaption>
              </motion.figure>
            );
          })}
        </div>
      </div>
    </section>
  );
};
