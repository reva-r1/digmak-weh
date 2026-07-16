import SEO from '../../components/SEO.jsx';
import SectionTitle from '../../components/ui/SectionTitle.jsx';
import ServiceCard from '../../components/cards/ServiceCard.jsx';
import CTABanner from '../../components/ui/CTABanner.jsx';
import { services } from '../../data/services.js';

export default function Services() {
  return (
    <>
      <SEO
        title="Services"
        description="Brand strategy, performance marketing, SEO, social media, web development, and analytics — everything a growing brand needs."
        path="/services"
      />

      <section className="bg-surface py-8 sm:py-10">
        <div className="container-page">
          <SectionTitle
            eyebrow="Services"
            title="Every discipline your growth needs"
            subtitle="Pick one service or the full stack — the strategy stays connected either way."
          />
        </div>
      </section>

      <section className="container-page py-9 sm:py-12">
        <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, i) => (
            <ServiceCard key={service.slug} service={service} index={i} />
          ))}
        </div>
      </section>

      <div className="pb-9 sm:pb-12">
        <CTABanner
          title="Not sure which service you need?"
          subtitle="Tell us your goal on a free call and we'll map the right mix."
        />
      </div>
    </>
  );
}
