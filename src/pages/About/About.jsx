import SEO from '../../components/SEO.jsx';
import SectionTitle from '../../components/ui/SectionTitle.jsx';
import CTABanner from '../../components/ui/CTABanner.jsx';
import { team } from '../../data/team.js';
import { Target, Heart, ShieldCheck, Zap } from 'lucide-react';

const VALUES = [
  { icon: Target, title: 'Outcomes over output', text: 'We measure ourselves on revenue and pipeline, not deliverables.' },
  { icon: Heart, title: 'Brand and performance together', text: 'Great creative and hard numbers aren\u2019t a trade-off — they compound each other.' },
  { icon: ShieldCheck, title: 'Radical transparency', text: 'You see the same dashboards we do. No black-box reporting.' },
  { icon: Zap, title: 'Move fast, stay accountable', text: 'Weekly check-ins, 90-day roadmaps, and a plan that adapts to what the data says.' },
];

export default function About() {
  return (
    <>
      <SEO
        title="About Us"
        description="THE DIGMAK is a team of strategists, creatives, and performance marketers building brands that grow."
        path="/about"
      />

      <section className="bg-surface py-8 sm:py-10">
        <div className="container-page">
          <SectionTitle
            eyebrow="About us"
            title="A team obsessed with growth"
            subtitle="We started THE DIGMAK because most agencies optimise for retainers, not results. We optimise for both — by making sure we only keep the retainer if the results show up."
          />
        </div>
      </section>

      <section className="container-page py-9 sm:py-12">
        <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
          {VALUES.map((v) => (
            <div key={v.title} className="flex flex-col gap-1.5 rounded-lg bg-white p-3 shadow-soft">
              <v.icon className="text-primary" size={28} />
              <h3 className="font-heading font-semibold">{v.title}</h3>
              <p className="text-sm text-slate-600">{v.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-surface py-9 sm:py-12">
        <div className="container-page">
          <SectionTitle eyebrow="The team" title="Who you'll work with" />
          <div className="mt-5 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
            {team.map((member) => (
              <div key={member.name} className="flex flex-col items-center gap-1 text-center">
                <img
                  src={member.photo}
                  alt={member.name}
                  loading="lazy"
                  className="h-14 w-14 rounded-full object-cover shadow-soft"
                />
                <h3 className="font-heading font-semibold">{member.name}</h3>
                <p className="text-sm text-slate-500">{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="py-9 sm:py-12">
        <CTABanner title="Like how we think? Let's talk." />
      </div>
    </>
  );
}
