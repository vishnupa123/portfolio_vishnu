import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';

const stats = [
  { value: 10, suffix: '+', label: 'Months in MERN', accent: 'text-aurora-violet' },
  { value: 18, suffix: '+', label: 'Months teaching', accent: 'text-aurora-teal' },
  { value: 20, suffix: '+', label: 'Projects shipped', accent: 'text-aurora-coral' },
  { value: 2, suffix: '', label: 'Live projects', accent: 'text-aurora-sky' },
  { value: 10, suffix: '+', label: 'Internships', accent: 'text-aurora-pink' },
];

const Counter = ({ value, suffix }) => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return undefined;
    let frame;
    const start = performance.now();
    const duration = 1400;

    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(value * eased));
      if (progress < 1) frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [inView, value]);

  return (
    <span ref={ref}>
      {display}
      {suffix}
    </span>
  );
};

const Bar = () => {
  return (
    <section className="relative z-10 mx-auto -mt-4 w-full max-w-7xl px-5 pb-6 md:px-8">
      <motion.div
        initial={{ opacity: 0, y: 30, filter: 'blur(10px)' }}
        whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="glass-card relative overflow-hidden rounded-[2rem] px-6 py-7 sm:px-10"
      >
        <div className="absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-aurora-violet/50 to-transparent" />

        <div className="grid grid-cols-2 gap-y-8 sm:grid-cols-3 md:grid-cols-5 md:divide-x md:divide-aurora-ink/10">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="flex flex-col items-center text-center last:col-span-2 sm:last:col-span-1 md:px-4"
            >
              <span
                className={`font-display text-3xl font-semibold leading-none sm:text-4xl ${stat.accent}`}
              >
                <Counter value={stat.value} suffix={stat.suffix} />
              </span>
              <span className="mt-2 text-[11px] font-medium uppercase tracking-[0.16em] text-aurora-muted">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default Bar;
