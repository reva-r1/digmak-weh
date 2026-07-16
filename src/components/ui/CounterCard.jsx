import { useEffect, useRef, useState } from 'react';
import { useInView, motion } from 'framer-motion';

export default function CounterCard({ value, suffix = '', label, icon: Icon }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const duration = 1400;
    const start = performance.now();

    let frameId;
    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3); // ease-out cubic
      setCount(Math.round(eased * value));
      if (progress < 1) frameId = requestAnimationFrame(tick);
    };
    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [inView, value]);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 16 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5 }}
      className="flex flex-col items-center gap-1 rounded bg-surface px-3 py-4 text-center shadow-soft"
    >
      {Icon && <Icon className="mb-1 text-primary" size={28} />}
      <span className="font-heading text-4xl font-bold text-slate-900 sm:text-5xl">
        {count}
        {suffix}
      </span>
      <span className="text-sm font-medium text-slate-600">{label}</span>
    </motion.div>
  );
}
