import { Mail, Phone, MapPin, Clock } from 'lucide-react';
import SEO from '../../components/SEO.jsx';
import SectionTitle from '../../components/ui/SectionTitle.jsx';
import ContactForm from '../../components/forms/ContactForm.jsx';

const DETAILS = [
  { icon: MapPin, label: 'Studio', value: 'Coimbatore, Tamil Nadu, India' },
  { icon: Phone, label: 'Phone', value: '+91 00000 00000' },
  { icon: Mail, label: 'Email', value: 'hello@thedigmak.com' },
  { icon: Clock, label: 'Hours', value: 'Mon\u2013Fri, 9:30am\u20136:30pm IST' },
];

export default function Contact() {
  return (
    <>
      <SEO
        title="Contact"
        description="Book a free strategy call with THE DIGMAK, or send us a message about your project."
        path="/contact"
      />

      <section className="bg-surface py-8 sm:py-10">
        <div className="container-page">
          <SectionTitle
            eyebrow="Contact"
            title="Let's build your next growth chapter"
            subtitle="Tell us about your brand and goals — we typically reply within one business day."
          />
        </div>
      </section>

      <section className="container-page py-9 sm:py-12">
        <div className="grid gap-5 md:grid-cols-[1fr_1.3fr]">
          <div className="flex flex-col gap-3">
            {DETAILS.map((d) => (
              <div key={d.label} className="flex items-start gap-1.5">
                <div className="flex h-5 w-5 shrink-0 items-center justify-center rounded bg-primary/10 text-primary">
                  <d.icon size={20} />
                </div>
                <div>
                  <div className="text-sm font-semibold text-slate-500">{d.label}</div>
                  <div className="text-base text-slate-800">{d.value}</div>
                </div>
              </div>
            ))}

            {/* Map placeholder — replace src with the real embed URL for the studio location */}
            <div className="mt-2 aspect-video overflow-hidden rounded-lg bg-slate-200">
              <iframe
                title="THE DIGMAK studio location"
                src="https://www.openstreetmap.org/export/embed.html?bbox=76.9%2C11.0%2C77.0%2C11.1&layer=mapnik"
                className="h-full w-full border-0"
                loading="lazy"
              />
            </div>
          </div>

          <div className="rounded-lg bg-white p-3 shadow-soft sm:p-4">
            <ContactForm />
          </div>
        </div>
      </section>
    </>
  );
}
