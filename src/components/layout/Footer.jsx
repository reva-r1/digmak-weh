import { Link } from 'react-router-dom';
import { Instagram, Linkedin, Twitter, Mail, MapPin, Phone } from 'lucide-react';
import logo from '../../assets/logo.jpeg';

const FOOTER_LINKS = [
  {
    heading: 'Company',
    links: [
      { label: 'About', to: '/about' },
      { label: 'Portfolio', to: '/portfolio' },
      { label: 'Contact', to: '/contact' },
    ],
  },
  {
    heading: 'Services',
    links: [
      { label: 'Brand Strategy', to: '/services/brand-strategy' },
      { label: 'Performance Marketing', to: '/services/performance-marketing' },
      { label: 'SEO & Content', to: '/services/seo-content' },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300">
      <div className="container-page grid gap-4 py-8 sm:py-10 md:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
        <div>
          <img src={logo} alt="THE DIGMAK" className="h-8 w-auto brightness-0 invert" />
          <p className="mt-2 max-w-xs text-sm text-slate-400">
            We build brands and run the campaigns that make them grow. Strategy, creative, and
            performance under one roof.
          </p>
          <div className="mt-3 flex gap-2">
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="rounded-full bg-white/10 p-1 hover:bg-primary transition-colors">
              <Instagram size={18} />
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="rounded-full bg-white/10 p-1 hover:bg-primary transition-colors">
              <Linkedin size={18} />
            </a>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" aria-label="Twitter/X" className="rounded-full bg-white/10 p-1 hover:bg-primary transition-colors">
              <Twitter size={18} />
            </a>
          </div>
        </div>

        {FOOTER_LINKS.map((col) => (
          <div key={col.heading}>
            <h4 className="font-heading text-sm font-semibold uppercase tracking-wide text-white">
              {col.heading}
            </h4>
            <ul className="mt-2 space-y-1.5">
              {col.links.map((link) => (
                <li key={link.to}>
                  <Link to={link.to} className="text-sm text-slate-400 hover:text-primary-light transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}

        <div>
          <h4 className="font-heading text-sm font-semibold uppercase tracking-wide text-white">Get in touch</h4>
          <ul className="mt-2 space-y-1.5 text-sm text-slate-400">
            <li className="flex items-start gap-1">
              <MapPin size={16} className="mt-0.5 shrink-0 text-primary-light" />
              <span>Coimbatore, Tamil Nadu, India</span>
            </li>
            <li className="flex items-center gap-1">
              <Phone size={16} className="shrink-0 text-primary-light" />
              <a href="tel:+910000000000" className="hover:text-primary-light">+91 00000 00000</a>
            </li>
            <li className="flex items-center gap-1">
              <Mail size={16} className="shrink-0 text-primary-light" />
              <a href="mailto:hello@thedigmak.com" className="hover:text-primary-light">hello@thedigmak.com</a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-page flex flex-col items-center justify-between gap-1 py-2 text-xs text-slate-500 sm:flex-row">
          <p>© {new Date().getFullYear()} THE DIGMAK. All rights reserved.</p>
          <p>Building Digital Brands.</p>
        </div>
      </div>
    </footer>
  );
}
