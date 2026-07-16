import * as Icons from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

export default function ServiceCard({ service, index = 0 }) {
  const Icon = Icons[service.icon] || Icons.Sparkles;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.4, delay: index * 0.06 }}
      className="group flex flex-col gap-2 rounded-lg border border-slate-100 bg-white p-3 shadow-soft
        transition-all duration-300 hover:-translate-y-1 hover:shadow-soft-hover"
    >
      <div className="flex h-6 w-6 items-center justify-center rounded-sm bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-white">
        <Icon size={28} />
      </div>
      <h3 className="text-xl font-semibold">{service.title}</h3>
      <p className="text-sm text-slate-600">{service.summary}</p>
      <Link
        to={`/services/${service.slug}`}
        className="mt-1 inline-flex items-center gap-0.5 text-sm font-semibold text-primary hover:gap-1.5 transition-all"
      >
        Learn more <Icons.ArrowRight size={16} />
      </Link>
    </motion.div>
  );
}
