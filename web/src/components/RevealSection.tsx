import { motion, useReducedMotion } from 'motion/react';
import type { ComponentPropsWithoutRef } from 'react';

export function RevealSection(props: ComponentPropsWithoutRef<'section'>) {
  const reduced = useReducedMotion();
  return (
    <motion.section
      id={props.id}
      className={props.className}
      aria-label={props['aria-label']}
      aria-labelledby={props['aria-labelledby']}
      initial={reduced ? false : { opacity: 0.3 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, amount: 'some', margin: '0px 0px -24px 0px' }}
      transition={{ duration: reduced ? 0 : 0.45, ease: 'easeOut' }}
    >
      {props.children}
    </motion.section>
  );
}
