import { useMemo, useState } from 'react';
import SEO from '../../components/SEO.jsx';
import SectionTitle from '../../components/ui/SectionTitle.jsx';
import CaseStudyCard from '../../components/cards/CaseStudyCard.jsx';
import CTABanner from '../../components/ui/CTABanner.jsx';
import { caseStudies } from '../../data/caseStudies.js';

export default function Portfolio() {
  const categories = useMemo(
    () => ['All', ...new Set(caseStudies.map((c) => c.category))],
    []
  );
  const [active, setActive] = useState('All');

  const filtered = active === 'All' ? caseStudies : caseStudies.filter((c) => c.category === active);

  return (
    <>
      <SEO
        title="Portfolio"
        description="Real case studies and results from brands THE DIGMAK has helped grow."
        path="/portfolio"
      />

      <section className="bg-surface py-8 sm:py-10">
        <div className="container-page">
          <SectionTitle
            eyebrow="Portfolio"
            title="Proof, not promises"
            subtitle="A look at the campaigns, brands, and results behind them."
          />
        </div>
      </section>

      <section className="container-page py-9 sm:py-12">
        <div className="mb-4 flex flex-wrap justify-center gap-1">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActive(cat)}
              className={`rounded-full px-2 py-1 text-sm font-semibold transition-colors ${
                active === cat ? 'bg-primary text-white' : 'bg-surface text-slate-600 hover:bg-primary/10'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((study, i) => (
            <CaseStudyCard key={study.slug} study={study} index={i} />
          ))}
        </div>
      </section>

      <div className="pb-9 sm:pb-12">
        <CTABanner title="Want to be our next case study?" />
      </div>
    </>
  );
}
