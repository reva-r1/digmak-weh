# THE DIGMAK — Website Build Log

This README is the workflow log you asked for: what was built, why, and what's left for you to plug in.

## 1. What this is

A React + Vite + Tailwind marketing site for THE DIGMAK, built from your
`THE_DIGMAK_Frontend_Technical_Development_Document`. It's source code only —
no `npm install` was run in this environment because it has no internet access,
so you'll install dependencies on your own machine (steps below).

## 2. Stack (as specified in the doc)

| Layer | Choice |
|---|---|
| Framework | React 19 + Vite |
| Styling | Tailwind CSS (custom tokens, no default theme) |
| Routing | React Router v6 |
| Animation | Framer Motion |
| Icons | lucide-react |
| Forms | react-hook-form |
| Carousel | Swiper |
| SEO | react-helmet-async |
| Language | JavaScript (.jsx) — see note below |

**Note on JS vs TS:** the doc's stack list didn't mention TypeScript, but the
Splash Screen code sample in the doc was written as `.tsx`. I asked and you
confirmed plain JavaScript for the whole project, so everything — including
the splash screen — is `.jsx`. If you change your mind later, the splash
screen and hook are the only two files with meaningful logic to port.

## 3. What's built

- **Splash screen** (`src/components/ui/SplashScreen.jsx` +
  `src/hooks/useFirstVisit.js`) — follows your exact timeline: background
  fade at 0s, logo scale-in at 0.3s, glow pulse at 1s, idle at 2.5s, splash
  fade-out at 3s, homepage fade-in at ~3.3s. Shows once per **browser
  session** (`sessionStorage`, not `localStorage`) — route changes never
  replay it, a new tab/session does.
- **Layout**: sticky navbar (transparent → solid on scroll, mobile menu),
  footer with sitemap/contact columns, floating WhatsApp button.
- **5 pages**: Home, Services (+ dynamic `/services/:slug` detail page),
  Portfolio (filterable case-study grid), About, Contact.
- **Reusable components**: buttons, section titles, animated counters, FAQ
  accordion, CTA banner, service cards, case-study cards, testimonial
  carousel, a validated contact form.
- **Content**: all copy, service descriptions, case studies, testimonials,
  team bios, and FAQs are placeholder content written in THE DIGMAK's voice —
  swap these for the real thing (see section 5).
- **SEO basics**: per-page `<title>`/meta via `react-helmet-async`, OG tags,
  `robots.txt`, semantic headings.
- **Accessibility**: visible focus states, alt text on all images, reduced-motion
  media query, labeled form fields.

## 4. Run it locally

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # production build to /dist
npm run preview   # preview the production build
```

## 5. Before this goes live — things I placeholder'd on purpose

- **Logo**: `src/assets/logo.svg` is a placeholder mark. Swap it with the
  real brand SVG (same filename, or update the import in `Navbar.jsx`,
  `Footer.jsx`, `SplashScreen.jsx`).
- **Images**: hero, case-study thumbnails, and team photos currently pull
  from Unsplash/pravatar as stand-ins. Replace the URLs in
  `src/data/caseStudies.js`, `src/data/team.js`, and `src/pages/Home/Home.jsx`.
- **WhatsApp number**: `src/components/ui/FloatingWhatsApp.jsx` — replace
  `WHATSAPP_NUMBER`.
- **Phone / email / address**: real values used as placeholders in
  `Footer.jsx` and `Contact.jsx` — search for `+91 00000` and
  `hello@thedigmak.com`.
- **Map embed**: `Contact.jsx` uses an OpenStreetMap placeholder iframe —
  swap for a Google Maps embed of the real studio address.
- **Contact form submission**: `ContactForm.jsx` currently logs to console
  and shows a success state after a fake delay. It needs a real endpoint —
  Formspree, a serverless function, or your CRM's API. The `onSubmit`
  function is where that goes.
- **Domain in SEO tags**: `src/components/SEO.jsx` hardcodes
  `https://www.thedigmak.com` for canonical/OG URLs — update if the real
  domain differs.
- **Social links**: Instagram/LinkedIn/Twitter URLs in `Footer.jsx` are
  dummy placeholders.

## 6. Design tokens (from the spec, already wired into `tailwind.config.js`)

- Colors: primary teal `#0F766E`, secondary blue `#2563EB`, background
  white, surface `#F8FAFC`.
- Type: Poppins for headings, Inter for body (loaded via Google Fonts in
  `index.html`).
- Spacing: 8px base unit.
- Radius: 16px default, with 8/24/32px variants.

## 7. Structure

```
src/
├─ App.jsx                 # splash orchestration + mounts routes
├─ routes/AppRoutes.jsx     # all route definitions
├─ components/
│  ├─ layout/               # Navbar, Footer, MainLayout
│  ├─ ui/                   # buttons, splash, counters, FAQ, CTA, WhatsApp
│  ├─ cards/                # ServiceCard, CaseStudyCard, TestimonialCarousel
│  └─ forms/                # ContactForm
├─ pages/                   # Home, Services (+detail), Portfolio, About, Contact
├─ data/                    # all placeholder content, one file per content type
└─ hooks/useFirstVisit.js   # session-based splash trigger
```

## 8. Open questions for you

- Real logo file (SVG preferred) and any brand imagery/photography.
- Real phone number, email, studio address, and social handles.
- Where contact form submissions should go (email inbox? CRM? Slack?).
- Real client logos/case studies to replace the placeholder ones — the
  numbers in `data/caseStudies.js` and the homepage counters are illustrative,
  not real, and must be swapped before launch.

Let me know what to change and I'll update it from here.
