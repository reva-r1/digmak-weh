import { useParams, Navigate, Link } from 'react-router-dom';
import * as Icons from 'lucide-react';
import SEO from '../../components/SEO.jsx';
import PrimaryButton from '../../components/ui/PrimaryButton.jsx';
import CTABanner from '../../components/ui/CTABanner.jsx';
import { getServiceBySlug, services } from '../../data/services.js';

export default function ServiceDetail() {
  const { slug } = useParams();
  const service = getServiceBySlug(slug);

  if (!service) return <Navigate to="/services" replace />;

  const Icon = Icons[service.icon] || Icons.Sparkles;

  return (
    <>
      <SEO title={service.title} description={service.summary} path={`/services/${service.slug}`} />

      <section className="bg-surface py-8 sm:py-10">
        <div className="container-page">
          <Link to="/services" className="mb-2 inline-flex items-center gap-0.5 text-sm font-semibold text-primary">
            <Icons.ArrowLeft size={16} /> All services
          </Link>
          <div className="flex items-center gap-2">
            <div className="flex h-7 w-7 items-center justify-center rounded bg-primary/10 text-primary">
              <Icon size={32} />
            </div>
            <h1 className="text-3xl font-bold sm:text-4xl">{service.title}</h1>
          </div>
          <p className="mt-2 max-w-2xl text-lg text-slate-600">{service.summary}</p>
        </div>
      </section>

      <section className="container-page py-9 sm:py-12">
        <div className="grid gap-5 md:grid-cols-[1.2fr_1fr]">
          <div>
            <h2 className="text-2xl font-bold">What's included</h2>
            <ul className="mt-2.5 flex flex-col gap-1.5">
              {service.included.map((item) => (
                <li key={item} className="flex items-start gap-1">
                  <Icons.CheckCircle2 className="mt-0.5 shrink-0 text-primary" size={20} />
                  <span className="text-slate-700">{item}</span>
                </li>
              ))}
            </ul>
            <div className="mt-4">
              <PrimaryButton to="/contact" size="lg">Get a Free Strategy Call</PrimaryButton>
            </div>
          </div>

          <div className="rounded-lg bg-surface p-3">
            <h3 className="font-heading text-lg font-semibold">Related services</h3>
            <ul className="mt-2 flex flex-col gap-1.5">
              {services
                .filter((s) => s.slug !== service.slug)
                .slice(0, 4)
                .map((s) => (
                  <li key={s.slug}>
                    <Link to={`/services/${s.slug}`} className="text-sm font-medium text-slate-700 hover:text-primary">
                      {s.title}
                    </Link>
                  </li>
                ))}
            </ul>
          </div>
        </div>
      </section>

      <div className="pb-9 sm:pb-12">
        <CTABanner />
      </div>
    </>
  );
}
