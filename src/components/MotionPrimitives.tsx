import React, { useRef, useState } from 'react';
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  useReducedMotion,
  AnimatePresence,
} from 'framer-motion';

/**
 * Full-screen luxury page-loading intro curtain.
 */
export const PageIntro: React.FC<{ onComplete?: () => void }> = ({ onComplete }) => {
  const shouldReduceMotion = useReducedMotion();
  const [visible, setVisible] = useState(!shouldReduceMotion);

  if (!visible) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ y: 0 }}
        animate={{ y: '-100%' }}
        transition={{ duration: 0.9, delay: 1.15, ease: [0.77, 0, 0.175, 1] }}
        onAnimationComplete={() => {
          setVisible(false);
          onComplete?.();
        }}
        className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#08090D] border-b border-[#245BFF]/40"
      >
        <div className="relative flex flex-col items-center">
          <motion.span
            initial={{ opacity: 0, letterSpacing: '0.5em' }}
            animate={{ opacity: 1, letterSpacing: '0.32em' }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="font-label text-[11px] uppercase text-[#D5FF00] mb-3"
          >
            Beauty. Boldly Redefined.
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 24, skewX: -6 }}
            animate={{ opacity: 1, y: 0, skewX: 0 }}
            transition={{ duration: 0.65, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="font-harlow text-5xl sm:text-7xl text-[#F5F5F5] tracking-tight"
          >
            Éclat
          </motion.h1>
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.75, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="mt-5 h-[2px] w-40 origin-left bg-gradient-to-r from-[#245BFF] via-[#D5FF00] to-[#245BFF]"
          />
        </div>
      </motion.div>
    </AnimatePresence>
  );
};

/**
 * Split-text kinetic headline reveal (word-by-word).
 */
interface SplitTextRevealProps {
  text: string;
  className?: string;
  delay?: number;
  as?: 'h1' | 'h2' | 'h3' | 'p';
  immediate?: boolean;
}

export const SplitTextReveal: React.FC<SplitTextRevealProps> = ({
  text,
  className = '',
  delay = 0,
  as = 'h2',
  immediate = false,
}) => {
  const shouldReduceMotion = useReducedMotion();
  const words = text.split(' ');
  const Tag = as;

  if (shouldReduceMotion) {
    return <Tag className={className}>{text}</Tag>;
  }

  return (
    <Tag className={className} aria-label={text}>
      {words.map((word, idx) => (
        <motion.span
          key={`${word}-${idx}`}
          className="inline-block mr-[0.26em]"
          initial={{ y: 18, opacity: 0 }}
          {...(immediate
            ? { animate: { y: 0, opacity: 1 } }
            : {
                whileInView: { y: 0, opacity: 1 },
                viewport: { once: true, amount: 'some' },
              })}
          transition={{
            duration: 0.65,
            delay: delay + idx * 0.05,
            ease: [0.22, 1, 0.36, 1],
          }}
        >
          {word}
        </motion.span>
      ))}
    </Tag>
  );
};

/**
 * Magnetic hover button / link for primary CTAs.
 */
interface MagneticButtonProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  href?: string;
  type?: 'button' | 'submit';
  ariaLabel?: string;
}

export const MagneticButton: React.FC<MagneticButtonProps> = ({
  children,
  className = '',
  onClick,
  href,
  type = 'button',
  ariaLabel,
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const x = useSpring(0, { stiffness: 260, damping: 18 });
  const y = useSpring(0, { stiffness: 260, damping: 18 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (shouldReduceMotion || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const offsetX = (e.clientX - (rect.left + rect.width / 2)) * 0.22;
    const offsetY = (e.clientY - (rect.top + rect.height / 2)) * 0.22;
    x.set(offsetX);
    y.set(offsetY);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  const inner = href ? (
    <a href={href} aria-label={ariaLabel} className={className}>
      {children}
    </a>
  ) : (
    <button type={type} onClick={onClick} aria-label={ariaLabel} className={className}>
      {children}
    </button>
  );

  return (
    <motion.div
      ref={ref}
      style={shouldReduceMotion ? undefined : { x, y }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="inline-block"
    >
      {inner}
    </motion.div>
  );
};

/**
 * Scroll-linked parallax image wrapper.
 */
interface ParallaxImageProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  speed?: number;
}

export const ParallaxImage: React.FC<ParallaxImageProps> = ({
  src,
  alt,
  className = '',
  imgClassName = '',
  speed = 45,
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const y = useTransform(scrollYProgress, [0, 1], [-speed, speed]);

  return (
    <div ref={ref} className={`overflow-hidden ${className}`}>
      <motion.img
        src={src}
        alt={alt}
        style={shouldReduceMotion ? undefined : { y, scale: 1.12 }}
        className={`w-full h-full object-cover ${imgClassName}`}
      />
    </div>
  );
};

/**
 * GSAP-style cinematic scroll reveal wrapper.
 */
export const EditorialReveal: React.FC<{
  children: React.ReactNode;
  className?: string;
  delay?: number;
}> = ({ children, className = '', delay = 0 }) => {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
};
