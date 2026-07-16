import { useState, useEffect } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import logo from '../../assets/logo.jpeg';
import PrimaryButton from '../ui/PrimaryButton.jsx';

const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Services', to: '/services' },
  { label: 'Portfolio', to: '/portfolio' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        scrolled ? 'bg-white/90 backdrop-blur-md shadow-soft' : 'bg-transparent'
      }`}
    >
      <nav className="container-page flex h-9 items-center justify-between sm:h-10">
        <Link to="/" className="flex items-center" aria-label="THE DIGMAK home">
          <img src={logo} alt="THE DIGMAK" className="h-7 w-auto sm:h-8" />
        </Link>

        <ul className="hidden items-center gap-4 md:flex">
          {NAV_LINKS.map((link) => (
            <li key={link.to}>
              <NavLink
                to={link.to}
                end={link.to === '/'}
                className={({ isActive }) =>
                  `text-sm font-medium transition-colors hover:text-primary ${
                    isActive ? 'text-primary' : scrolled ? 'text-slate-700' : 'text-slate-800'
                  }`
                }
              >
                {link.label}
              </NavLink>
            </li>
          ))}
        </ul>

        <div className="hidden md:block">
          <PrimaryButton to="/contact" size="sm">
            Get a Free Strategy Call
          </PrimaryButton>
        </div>

        <button
          className="rounded-sm p-1 text-slate-800 md:hidden"
          aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen((v) => !v)}
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {mobileOpen && (
        <div className="border-t border-slate-100 bg-white md:hidden">
          <ul className="container-page flex flex-col gap-1 py-2">
            {NAV_LINKS.map((link) => (
              <li key={link.to}>
                <NavLink
                  to={link.to}
                  end={link.to === '/'}
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) =>
                    `block rounded-sm px-1 py-1 text-base font-medium ${
                      isActive ? 'text-primary' : 'text-slate-700'
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              </li>
            ))}
            <li className="pt-1">
              <PrimaryButton to="/contact" onClick={() => setMobileOpen(false)} className="w-full justify-center">
                Get a Free Strategy Call
              </PrimaryButton>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
