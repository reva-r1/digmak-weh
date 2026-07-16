import PrimaryButton from './PrimaryButton.jsx';

export default function CTABanner({
  title = "Ready to grow? Let's talk strategy.",
  subtitle = 'Book a free 30-minute call — no pitch decks, just a plan.',
}) {
  return (
    <section className="container-page">
      <div className="flex flex-col items-center gap-2.5 rounded-lg bg-brand-gradient px-3 py-6 text-center shadow-soft-lg sm:py-8">
        <h2 className="max-w-xl text-2xl font-bold text-white sm:text-3xl">{title}</h2>
        <p className="max-w-md text-sm text-white/85 sm:text-base">{subtitle}</p>
        <PrimaryButton to="/contact" size="lg" className="bg-white !text-primary hover:bg-slate-100 hover:!text-primary-dark">
          Get a Free Strategy Call
        </PrimaryButton>
      </div>
    </section>
  );
}
