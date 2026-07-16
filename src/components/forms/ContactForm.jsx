import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { CheckCircle2, Loader2 } from 'lucide-react';

const SERVICE_OPTIONS = [
  'Brand Strategy',
  'Performance Marketing',
  'SEO & Content',
  'Social Media Management',
  'Web Design & Development',
  'Analytics & CRM',
  'Not sure yet',
];

export default function ContactForm() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm();
  const [submitted, setSubmitted] = useState(false);

  const onSubmit = async (data) => {
    // TODO: wire this up to the real backend / form endpoint (e.g. Formspree, a serverless function, or the CRM API)
    await new Promise((resolve) => setTimeout(resolve, 900));
    console.log('Contact form submission:', data);
    setSubmitted(true);
    reset();
  };

  if (submitted) {
    return (
      <div className="flex flex-col items-center gap-2 rounded-lg bg-surface p-5 text-center">
        <CheckCircle2 className="text-primary" size={48} />
        <h3 className="text-xl font-semibold">Message sent</h3>
        <p className="text-slate-600">
          Thanks for reaching out — someone from our team will get back to you within one business day.
        </p>
        <button onClick={() => setSubmitted(false)} className="text-sm font-semibold text-primary underline">
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="flex flex-col gap-2.5">
      <div className="grid gap-2.5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="mb-0.5 block text-sm font-medium text-slate-700">
            Full name
          </label>
          <input
            id="name"
            type="text"
            {...register('name', { required: 'Please enter your name' })}
            className="w-full rounded border border-slate-300 px-1.5 py-1.5 text-sm focus:border-primary"
            placeholder="Jane Doe"
          />
          {errors.name && <p className="mt-0.5 text-xs text-red-600">{errors.name.message}</p>}
        </div>

        <div>
          <label htmlFor="email" className="mb-0.5 block text-sm font-medium text-slate-700">
            Email
          </label>
          <input
            id="email"
            type="email"
            {...register('email', {
              required: 'Please enter your email',
              pattern: { value: /^\S+@\S+\.\S+$/, message: 'Enter a valid email' },
            })}
            className="w-full rounded border border-slate-300 px-1.5 py-1.5 text-sm focus:border-primary"
            placeholder="jane@company.com"
          />
          {errors.email && <p className="mt-0.5 text-xs text-red-600">{errors.email.message}</p>}
        </div>
      </div>

      <div className="grid gap-2.5 sm:grid-cols-2">
        <div>
          <label htmlFor="company" className="mb-0.5 block text-sm font-medium text-slate-700">
            Company
          </label>
          <input
            id="company"
            type="text"
            {...register('company')}
            className="w-full rounded border border-slate-300 px-1.5 py-1.5 text-sm focus:border-primary"
            placeholder="Company name"
          />
        </div>

        <div>
          <label htmlFor="service" className="mb-0.5 block text-sm font-medium text-slate-700">
            Interested in
          </label>
          <select
            id="service"
            {...register('service')}
            className="w-full rounded border border-slate-300 bg-white px-1.5 py-1.5 text-sm focus:border-primary"
            defaultValue=""
          >
            <option value="" disabled>Select a service</option>
            {SERVICE_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>{opt}</option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="message" className="mb-0.5 block text-sm font-medium text-slate-700">
          Message
        </label>
        <textarea
          id="message"
          rows={4}
          {...register('message', { required: 'Tell us a bit about your project' })}
          className="w-full rounded border border-slate-300 px-1.5 py-1.5 text-sm focus:border-primary"
          placeholder="What are you looking to achieve?"
        />
        {errors.message && <p className="mt-0.5 text-xs text-red-600">{errors.message.message}</p>}
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="inline-flex items-center justify-center gap-1 rounded-full bg-primary px-3 py-1.5 font-heading
          font-semibold text-white shadow-soft transition-all hover:bg-primary-dark disabled:opacity-70"
      >
        {isSubmitting ? (
          <>
            <Loader2 className="animate-spin" size={18} /> Sending...
          </>
        ) : (
          'Send message'
        )}
      </button>
    </form>
  );
}
