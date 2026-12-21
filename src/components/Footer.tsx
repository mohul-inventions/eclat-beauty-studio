import React from 'react';
import { Camera, MessageCircle, ArrowUpRight } from 'lucide-react';
import { BRAND_CONFIG } from '../data/studioData';

export const Footer: React.FC = () => {
  const whatsappHref = `https://wa.me/${BRAND_CONFIG.demoWhatsappNumber}?text=${encodeURIComponent(
    'Hello ÉCLAT BEAUTY STUDIO! I would like to enquire about an appointment.'
  )}`;

  return (
    <footer className="bg-[#08090D] border-t border-[#F5F5F5]/12 pt-20 pb-10">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12">
        {/* Large Signature Brand Typography */}
        <div className="pb-16 border-b border-[#F5F5F5]/10">
          <p className="font-label text-xs uppercase tracking-[0.3em] text-[#D5FF00] mb-4">
            {BRAND_CONFIG.tagline}
          </p>
          <h2 className="font-harlow text-4xl sm:text-6xl lg:text-[5.8rem] leading-[1.18] text-[#F5F5F5] tracking-tight">
            ÉCLAT BEAUTY STUDIO
          </h2>
        </div>

        {/* Contact, Hours, Socials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 py-14 border-b border-[#F5F5F5]/10">
          <div>
            <h3 className="font-label text-[11px] uppercase tracking-[0.24em] text-[#5B87FF] mb-4">
              Studio Address (Demo)
            </h3>
            <p className="text-sm text-[#F5F5F5]/75 leading-relaxed font-light">
              {BRAND_CONFIG.demoAddress}
            </p>
          </div>

          <div>
            <h3 className="font-label text-[11px] uppercase tracking-[0.24em] text-[#5B87FF] mb-4">
              Concierge Contact
            </h3>
            <p className="text-sm text-[#F5F5F5]/75 font-light mb-1">
              {BRAND_CONFIG.demoPhoneDisplay}
            </p>
            <p className="text-sm text-[#F5F5F5]/75 font-light">{BRAND_CONFIG.demoEmail}</p>
          </div>

          <div>
            <h3 className="font-label text-[11px] uppercase tracking-[0.24em] text-[#5B87FF] mb-4">
              Opening Hours
            </h3>
            <ul className="space-y-2 text-sm text-[#F5F5F5]/75 font-light">
              {BRAND_CONFIG.hours.map((h) => (
                <li key={h.days} className="flex justify-between gap-4">
                  <span className="text-[#F5F5F5]/50">{h.days}</span>
                  <span>{h.time}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col justify-between gap-4">
            <h3 className="font-label text-[11px] uppercase tracking-[0.24em] text-[#5B87FF]">
              Connect
            </h3>
            <div className="flex flex-wrap gap-3">
              <a
                href={BRAND_CONFIG.demoInstagram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-[#F5F5F5]/20 px-4 py-2.5 font-label text-xs uppercase tracking-[0.18em] text-[#F5F5F5] hover:border-[#D5FF00] hover:text-[#D5FF00] transition-colors"
              >
                <Camera className="w-4 h-4" />
                Instagram
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#D5FF00] text-[#08090D] px-4 py-2.5 font-label text-xs font-bold uppercase tracking-[0.18em] hover:bg-[#F5F5F5] transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                WhatsApp
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Legal / Demo Notice */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] font-label uppercase tracking-[0.2em] text-[#F5F5F5]/60">
          <span>© 2026 ÉCLAT BEAUTY STUDIO — Demo Luxury Brand Showcase</span>
          <span className="text-[#5B87FF]">Midnight • Cobalt • Acid Lime</span>
        </div>
      </div>
    </footer>
  );
};
