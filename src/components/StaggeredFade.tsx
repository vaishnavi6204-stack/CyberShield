import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

interface StaggeredFadeProps {
  text: string;
  className?: string;
  delay?: number;
  isGradient?: boolean;
}

export default function StaggeredFade({ text, className = '', delay = 0, isGradient = false }: StaggeredFadeProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  const characters = text.split('');

  const container = {
    hidden: { opacity: 1 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.04,
        delayChildren: delay,
      },
    },
  };

  const child = {
    hidden: {
      opacity: 0,
      y: 30,
      rotateX: -15,
    },
    show: {
      opacity: 1,
      y: 0,
      rotateX: 0,
      transition: {
        duration: 0.6,
        ease: [0.23, 1, 0.32, 1],
      }
    },
  };

  // Calculate gradient color for each character based on its position
  const getGradientColor = (index: number, total: number) => {
    const progress = index / Math.max(total - 1, 1);
    // Gradient from cyan (#00d4ff) to green (#00ff88)
    const r = Math.round(225 + (255 - 225) * progress);
    const g = Math.round(232 + (255 - 232) * progress);
    const b = Math.round(240 + (255 - 240) * progress); 
    return `rgb(${r}, ${g}, ${b})`;
  };

  return (
    <motion.div
      ref={ref}
      variants={container}
      initial="hidden"
      animate={isInView ? 'show' : 'hidden'}
      className={`flex flex-wrap justify-center ${className}`}
      style={{
        perspective: '1000px',
      }}
    >
      {characters.map((char, index) => (
        <motion.span
          key={index}
          variants={child}
          className={`inline-block ${char === ' ' ? 'w-[0.25em]' : ''}`}
          style={{
            transformStyle: 'preserve-3d',
            color: isGradient ? getGradientColor(index, characters.length) : undefined,
            textShadow: isGradient ? '0 2px 14px rgba(0, 0, 0, 0.55)': undefined,
          }}
        >
          {char === ' ' ? '\u00A0' : char}
        </motion.span>
      ))}
    </motion.div>
  );
}
