import React, { useState, useEffect } from 'react';
import { CheckCircle2, MessageCircle, Send } from 'lucide-react';
import { BRAND_CONFIG, SERVICES } from '../data/studioData';
import { EditorialReveal, MagneticButton, SplitTextReveal } from './MotionPrimitives';

interface BookingSectionProps {
  preselectedService?: string;
}

export const BookingSection: React.FC<BookingSectionProps> = ({ preselectedService }) => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [service, setService] = useState(preselectedService || SERVICES[1].title);
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (preselectedService) {
      setService(preselectedService);
    }
  }, [preselectedService]);

  const validate = () => {
    const nextErrors: Record<string, string> = {};
    if (!name.trim() || name.trim().length < 2) {
      nextErrors.name = 'Please enter your full name.';
    }
    const digits = phone.replace(/\D/g, '');
    if (digits.length < 8) {
      nextErrors.phone = 'Please enter a valid contact number (at least 8 digits).';
    }
    if (!service) {
      nextErrors.service = 'Please select a service.';
    }
    if (!date) {
      nextErrors.date = 'Please choose a preferred date.';
    }
    if (!time) {
      nextErrors.time = 'Please choose a preferred time slot.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmitted(true);
  };

  const buildWhatsappUrl = () => {
    const text = `Hello ÉCLAT BEAUTY STUDIO! I would like to book an appointment.%0A%0A• Name: ${encodeURIComponent(
      name || 'Guest'
    )}%0A• Phone: ${encodeURIComponent(phone || 'Not provided')}%0A• Service: ${encodeURIComponent(
      service
    )}%0A• Preferred Date: ${encodeURIComponent(date || 'Flexible')}%0A• Preferred Time: ${encodeURIComponent(
      time || 'Flexible'
    )}`;
    return `https://wa.me/${BRAND_CONFIG.demoWhatsappNumber}?text=${text}`;
  };

  return (
    <section
      id="booking"
      className="relative py-24 md:py-36 bg-[#08090D] border-t border-[#F5F5F5]/10 overflow-hidden"
    >
      <div className="absolute left-1/2 -translate-x-1/2 bottom-0 w-[620px] h-[360px] bg-[#245BFF]/12 blur-[150px] pointer-events-none" />

      <div className="max-w-[1440px] mx-auto px-6 md:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Headline & Direct Concierge */}
          <div className="lg:col-span-5">
            <EditorialReveal>
              <span className="font-label text-xs uppercase tracking-[0.28em] text-[#D5FF00] block mb-5">
                07 / Reservations
              </span>
            </EditorialReveal>

            <SplitTextReveal
              text="YOUR NEXT GLOW-UP STARTS HERE."
              className="font-harlow text-4xl sm:text-6xl text-[#F5F5F5] leading-[0.95] mb-8"
            />

            <EditorialReveal delay={0.15}>
              <p className="text-sm md:text-base text-[#F5F5F5]/70 font-light leading-relaxed mb-10">
                Reserve your private chair or bridal consultation. Submit your enquiry below or
                connect directly with our studio desk via WhatsApp (demo integration).
              </p>

              <div className="border border-[#245BFF]/40 bg-[#17191F]/60 p-6 space-y-4">
                <span className="font-label text-[10px] uppercase tracking-[0.25em] text-[#D5FF00] block">
                  Instant Concierge (Demo Placeholder)
                </span>
                <p className="text-xs text-[#F5F5F5]/65 leading-relaxed">
                  Prefer direct messaging? Launch WhatsApp with your selected service details
                  pre-filled using our configurable demo number placeholder.
                </p>
                <a
                  href={buildWhatsappUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 bg-[#245BFF] text-[#F5F5F5] font-label text-xs uppercase tracking-[0.2em] px-6 py-3.5 hover:bg-[#D5FF00] hover:text-[#08090D] transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  Book via WhatsApp
                </a>
              </div>
            </EditorialReveal>
          </div>

          {/* Right Column: Premium Appointment Enquiry Form */}
          <div className="lg:col-span-7">
            <EditorialReveal delay={0.1}>
              <div className="border border-[#F5F5F5]/15 bg-[#17191F]/50 p-7 sm:p-10 md:p-12">
                {submitted ? (
                  <div className="py-10 text-center space-y-6">
                    <CheckCircle2 className="w-14 h-14 text-[#D5FF00] mx-auto" />
                    <h3 className="font-harlow text-4xl text-[#F5F5F5]">
                      Enquiry Received.
                    </h3>
                    <p className="text-sm text-[#F5F5F5]/75 max-w-md mx-auto leading-relaxed">
                      Thank you, <strong className="text-[#F5F5F5]">{name}</strong>. Your demo
                      request for <span className="text-[#D5FF00]">{service}</span> on{' '}
                      <span className="text-[#F5F5F5]">{date}</span> at{' '}
                      <span className="text-[#F5F5F5]">{time}</span> has been logged.
                    </p>
                    <div className="flex flex-wrap justify-center gap-4 pt-2">
                      <a
                        href={buildWhatsappUrl()}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 bg-[#D5FF00] text-[#08090D] font-label text-xs font-bold uppercase tracking-[0.2em] px-6 py-3.5"
                      >
                        <MessageCircle className="w-4 h-4" />
                        Send to WhatsApp Desk
                      </a>
                      <button
                        type="button"
                        onClick={() => {
                          setSubmitted(false);
                          setName('');
                          setPhone('');
                          setDate('');
                          setTime('');
                        }}
                        className="border border-[#F5F5F5]/25 text-[#F5F5F5] font-label text-xs uppercase tracking-[0.2em] px-6 py-3.5 hover:border-[#D5FF00] cursor-pointer"
                      >
                        New Enquiry
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="space-y-6">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div>
                        <label
                          htmlFor="customer-name"
                          className="block font-label text-[11px] uppercase tracking-[0.22em] text-[#F5F5F5]/75 mb-2"
                        >
                          Customer Name *
                        </label>
                        <input
                          id="customer-name"
                          type="text"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="e.g. Meera Kapoor"
                          className="w-full bg-[#08090D] border border-[#F5F5F5]/15 focus:border-[#245BFF] outline-none px-4 py-3.5 text-sm text-[#F5F5F5] placeholder:text-[#F5F5F5]/30 transition-colors"
                        />
                        {errors.name && (
                          <p className="text-xs text-[#D5FF00] mt-1.5">{errors.name}</p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="customer-phone"
                          className="block font-label text-[11px] uppercase tracking-[0.22em] text-[#F5F5F5]/75 mb-2"
                        >
                          Phone Number *
                        </label>
                        <input
                          id="customer-phone"
                          type="tel"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="+91 98XXX XXXXX"
                          className="w-full bg-[#08090D] border border-[#F5F5F5]/15 focus:border-[#245BFF] outline-none px-4 py-3.5 text-sm text-[#F5F5F5] placeholder:text-[#F5F5F5]/30 transition-colors"
                        />
                        {errors.phone && (
                          <p className="text-xs text-[#D5FF00] mt-1.5">{errors.phone}</p>
                        )}
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="service-select"
                        className="block font-label text-[11px] uppercase tracking-[0.22em] text-[#F5F5F5]/75 mb-2"
                      >
                        Service Selection *
                      </label>
                      <select
                        id="service-select"
                        value={service}
                        onChange={(e) => setService(e.target.value)}
                        className="w-full bg-[#08090D] border border-[#F5F5F5]/15 focus:border-[#245BFF] outline-none px-4 py-3.5 text-sm text-[#F5F5F5] transition-colors"
                      >
                        {SERVICES.map((s) => (
                          <option key={s.id} value={s.title}>
                            {s.title} — Starting {s.startingPrice}
                          </option>
                        ))}
                      </select>
                      {errors.service && (
                        <p className="text-xs text-[#D5FF00] mt-1.5">{errors.service}</p>
                      )}
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div>
                        <label
                          htmlFor="preferred-date"
                          className="block font-label text-[11px] uppercase tracking-[0.22em] text-[#F5F5F5]/75 mb-2"
                        >
                          Preferred Date *
                        </label>
                        <input
                          id="preferred-date"
                          type="date"
                          value={date}
                          onChange={(e) => setDate(e.target.value)}
                          className="w-full bg-[#08090D] border border-[#F5F5F5]/15 focus:border-[#245BFF] outline-none px-4 py-3.5 text-sm text-[#F5F5F5] transition-colors"
                        />
                        {errors.date && (
                          <p className="text-xs text-[#D5FF00] mt-1.5">{errors.date}</p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="preferred-time"
                          className="block font-label text-[11px] uppercase tracking-[0.22em] text-[#F5F5F5]/75 mb-2"
                        >
                          Preferred Time *
                        </label>
                        <select
                          id="preferred-time"
                          value={time}
                          onChange={(e) => setTime(e.target.value)}
                          className="w-full bg-[#08090D] border border-[#F5F5F5]/15 focus:border-[#245BFF] outline-none px-4 py-3.5 text-sm text-[#F5F5F5] transition-colors"
                        >
                          <option value="">Select a time slot</option>
                          <option value="10:30 AM">10:30 AM — Morning Atelier</option>
                          <option value="01:00 PM">01:00 PM — Midday Session</option>
                          <option value="03:30 PM">03:30 PM — Afternoon Glam</option>
                          <option value="06:00 PM">06:00 PM — Evening Soirée</option>
                        </select>
                        {errors.time && (
                          <p className="text-xs text-[#D5FF00] mt-1.5">{errors.time}</p>
                        )}
                      </div>
                    </div>

                    <div className="pt-2">
                      <MagneticButton
                        type="submit"
                        className="w-full sm:w-auto inline-flex items-center justify-center gap-3 bg-[#D5FF00] text-[#08090D] font-label text-xs font-bold uppercase tracking-[0.24em] px-10 py-4 hover:bg-[#F5F5F5] transition-colors cursor-pointer"
                      >
                        Submit Enquiry
                        <Send className="w-4 h-4" />
                      </MagneticButton>
                    </div>
                  </form>
                )}
              </div>
            </EditorialReveal>
          </div>
        </div>
      </div>
    </section>
  );
};
