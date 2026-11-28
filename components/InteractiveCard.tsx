'use client';

import type { ReactNode, PointerEvent } from 'react';
import { motion, useReducedMotion } from 'motion/react';

export default function InteractiveCard({ children, className = '' }: { children: ReactNode; className?: string }) {
  const reduced = useReducedMotion();
  function move(event: PointerEvent<HTMLElement>) {
    if (reduced || event.pointerType !== 'mouse') return;
    const bounds = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width;
    const y = (event.clientY - bounds.top) / bounds.height;
    const style = event.currentTarget.style;
    style.setProperty('--mx', `${x * 100}%`);
    style.setProperty('--my', `${y * 100}%`);
    style.setProperty('--rx', `${(0.5 - y) * 8}deg`);
    style.setProperty('--ry', `${(x - 0.5) * 8}deg`);
  }
  function reset(event: PointerEvent<HTMLElement>) {
    for (const key of ['--mx', '--my', '--rx', '--ry']) event.currentTarget.style.removeProperty(key);
  }
  return (
    <motion.article className={`panel interactive ${className}`} onPointerMove={move} onPointerLeave={reset}
      initial={reduced ? false : { opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.15 }}>
      <div className="card-inner">{children}</div>
    </motion.article>
  );
}
