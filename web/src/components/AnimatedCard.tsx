import type { ReactNode } from 'react';
import { motion, useReducedMotion } from 'motion/react';

type AnimatedCardProps = { className: string; children: ReactNode };

// A lightweight adaptation of React Bits Spotlight Card for the existing article layouts.
export function AnimatedCard({ className, children }: AnimatedCardProps) {
  const reduced = useReducedMotion();
  return (
    <motion.article
      className={`animated-card ${className}`}
      initial={reduced ? false : { opacity: 0.35, y: 8 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{ duration: reduced ? 0 : 0.4, ease: 'easeOut' }}
      onPointerMove={(event) => {
        if (reduced || event.pointerType !== 'mouse') return;
        const card = event.currentTarget;
        const bounds = card.getBoundingClientRect();
        card.style.setProperty('--spot-x', `${event.clientX - bounds.left}px`);
        card.style.setProperty('--spot-y', `${event.clientY - bounds.top}px`);
      }}
    >
      {children}
      <span className="card-spotlight" aria-hidden="true" />
    </motion.article>
  );
}
