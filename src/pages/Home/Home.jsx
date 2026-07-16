import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import SEO from '../../components/SEO.jsx';
import SectionTitle from '../../components/ui/SectionTitle.jsx';
import PrimaryButton from '../../components/ui/PrimaryButton.jsx';
import SecondaryButton from '../../components/ui/SecondaryButton.jsx';
import CounterCard from '../../components/ui/CounterCard.jsx';
import CTABanner from '../../components/ui/CTABanner.jsx';
import FAQAccordion from '../../components/ui/FAQAccordion.jsx';
import ServiceCard from '../../components/cards/ServiceCard.jsx';
import CaseStudyCard from '../../components/cards/CaseStudyCard.jsx';
import TestimonialCarousel from '../../components/cards/TestimonialCarousel.jsx';
import { services } from '../../data/services.js';
import { caseStudies } from '../../data/caseStudies.js';
import { testimonials } from '../../data/testimonials.js';
import { faqs } from '../../data/faqs.js';
import { process, clientLogos } from '../../data/process.js';

const RESULTS = [
  { value: 120, suffix: '+', label: 'Brands grown' },
  { value: 45, suffix: 'Cr+', label: 'Ad spend managed' },
  { value: 4, suffix: '.8x', label: 'Average ROAS' },
  { value: 98, suffix: '%', label: 'Client retention' },
];

export default function Home() {
  return (
    <>
      <SEO
        title="Digital Growth Marketing Agency"
        description="THE DIGMAK is a performance-driven digital marketing agency. We build brands, run campaigns, and grow revenue."
        path="/"
      />

      {/* Hero */}
      <section className="relative overflow-hidden bg-surface">
        <div className="container-page grid gap-5 py-9 sm:py-12 md:grid-cols-2 md:items-center">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex flex-col gap-3"
          >
            <span className="w-fit rounded-full bg-primary/10 px-1.5 py-0.5 text-sm font-semibold text-primary">
              Digital Growth Marketing Agency
            </span>
            <h1 className="text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">
              We build brands that <span className="text-primary">grow</span> and campaigns that{' '}
              <span className="text-secondary">convert</span>.
            </h1>
            <p className="max-w-lg text-lg text-slate-600">
              Strategy, creative, and performance marketing under one roof — for brands that want
              revenue, not vanity metrics.
            </p>
            <div className="mt-1 flex flex-wrap gap-2">
              <PrimaryButton to="/contact" size="lg">
                Get a Free Strategy Call <ArrowRight size={18} />
              </PrimaryButton>
              <SecondaryButton to="/portfolio" size="lg">
                See Our Work
              </SecondaryButton>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="relative"
          >
            <div className="aspect-square rounded-xl bg-brand-gradient p-1 shadow-soft-lg sm:aspect-[4/3]">
              <img
                src="https://images.unsplash.com/photo-1552664730-d307ca884978?w=900&q=80"
                alt="THE DIGMAK team working on a campaign strategy"
                className="h-full w-full rounded-lg object-cover"
                loading="eager"
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Trust logos */}
      <section className="border-y border-slate-100 bg-white py-4">
        <div className="container-page">
          <p className="mb-2 text-center text-xs font-semibold uppercase tracking-widest text-slate-400">
            Trusted by growing brands
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
            {clientLogos.map((logo) => (
              <span key={logo} className="font-heading text-lg font-bold text-slate-300">
                {logo}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Services preview */}
      <section className="container-page py-9 sm:py-12">
        <SectionTitle
          eyebrow="What we do"
          title="Everything a growing brand needs"
          subtitle="Six core services, one accountable team."
        />
        <div className="mt-5 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, i) => (
            <ServiceCard key={service.slug} service={service} index={i} />
          ))}
        </div>
        <div className="mt-4 flex justify-center">
          <SecondaryButton to="/services">View all services</SecondaryButton>
        </div>
      </section>

      {/* Results / counters */}
      <section className="bg-slate-900 py-9 sm:py-12">
        <div className="container-page">
          <SectionTitle
            title="Results, not just reports"
            subtitle=""
            className="mb-5 [&_h2]:text-white"
          />
          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
            {RESULTS.map((r) => (
              <CounterCard key={r.label} {...r} />
            ))}
          </div>
        </div>
      </section>

      {/* Featured case studies */}
      <section className="container-page py-9 sm:py-12">
        <SectionTitle eyebrow="Case studies" title="Work we're proud of" subtitle="A sample of the brands we've helped grow." />
        <div className="mt-5 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
          {caseStudies.slice(0, 3).map((study, i) => (
            <CaseStudyCard key={study.slug} study={study} index={i} />
          ))}
        </div>
        <div className="mt-4 flex justify-center">
          <SecondaryButton to="/portfolio">See all case studies</SecondaryButton>
        </div>
      </section>

      {/* Process */}
      <section className="bg-surface py-9 sm:py-12">
        <div className="container-page">
          <SectionTitle eyebrow="How we work" title="A process built for accountability" />
          <div className="mt-5 grid gap-2.5 sm:grid-cols-5">
            {process.map((p, i) => (
              <div key={p.step} className="flex flex-col items-center gap-1 text-center">
                <div className="flex h-6 w-6 items-center justify-center rounded-full bg-primary font-heading text-lg font-bold text-white">
                  {i + 1}
                </div>
                <h3 className="font-heading font-semibold">{p.step}</h3>
                <p className="text-sm text-slate-600">{p.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      {testimonials.length > 0 && (
        <section className="container-page py-9 sm:py-12">
          <SectionTitle eyebrow="Client love" title="Don't just take our word for it" />
          <div className="mt-5">
            <TestimonialCarousel testimonials={testimonials} />
          </div>
        </section>
      )}

      {/* FAQ */}
      <section className="bg-surface py-9 sm:py-12">
        <div className="container-page">
          <SectionTitle eyebrow="FAQ" title="Questions, answered" />
          <div className="mt-5">
            <FAQAccordion items={faqs} />
          </div>
        </div>
      </section>

      <div className="py-9 sm:py-12">
        <CTABanner />
      </div>
    </>
  );
}
