import { motion } from 'framer-motion';

export default function CaseStudyCard({ study, index = 0 }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.4, delay: index * 0.06 }}
      className="group overflow-hidden rounded-lg bg-white shadow-soft transition-shadow duration-300 hover:shadow-soft-hover"
    >
      <div className="aspect-[4/3] overflow-hidden">
        <img
          src={study.thumbnail}
          alt={study.client}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>
      <div className="flex flex-col gap-1.5 p-2.5">
        <span className="w-fit rounded-full bg-primary/10 px-1.5 py-0.5 text-xs font-semibold uppercase tracking-wide text-primary">
          {study.category}
        </span>
        <h3 className="text-lg font-semibold">{study.client}</h3>
        <p className="text-sm text-slate-600">{study.summary}</p>
        <div className="mt-1 grid grid-cols-3 gap-1 border-t border-slate-100 pt-1.5">
          {study.metrics.map((m) => (
            <div key={m.label} className="text-center">
              <div className="font-heading text-base font-bold text-secondary">{m.value}</div>
              <div className="text-[11px] leading-tight text-slate-500">{m.label}</div>
            </div>
          ))}
        </div>
      </div>
    </motion.article>
  );
}
