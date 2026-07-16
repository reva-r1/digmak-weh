export const services = [
  {
    slug: 'brand-strategy',
    icon: 'Compass',
    title: 'Brand Strategy',
    summary: 'Positioning, messaging, and identity systems that give a brand a reason to be remembered.',
    included: [
      'Brand positioning workshop',
      'Voice & messaging framework',
      'Visual identity guidelines',
      'Competitive audit',
    ],
  },
  {
    slug: 'performance-marketing',
    icon: 'TrendingUp',
    title: 'Performance Marketing',
    summary: 'Paid campaigns across search and social, built around a target CAC and measured daily.',
    included: [
      'Meta & Google Ads management',
      'Conversion tracking setup',
      'Landing page CRO',
      'Weekly performance reporting',
    ],
  },
  {
    slug: 'seo-content',
    icon: 'Search',
    title: 'SEO & Content',
    summary: 'Technical SEO and a content engine that compounds organic traffic month over month.',
    included: [
      'Technical SEO audit',
      'Keyword & topic strategy',
      'Content production',
      'Link building',
    ],
  },
  {
    slug: 'social-media',
    icon: 'Share2',
    title: 'Social Media Management',
    summary: 'Editorial calendars, community management, and creative that keeps a brand top of feed.',
    included: [
      'Content calendar & production',
      'Community management',
      'Influencer collaborations',
      'Monthly analytics review',
    ],
  },
  {
    slug: 'web-design-development',
    icon: 'Code2',
    title: 'Web Design & Development',
    summary: 'Fast, conversion-focused websites built on modern stacks — like this one.',
    included: [
      'UX wireframes & design system',
      'React/Next.js development',
      'SEO-ready architecture',
      'Post-launch support',
    ],
  },
  {
    slug: 'analytics-crm',
    icon: 'BarChart3',
    title: 'Analytics & CRM',
    summary: 'Dashboards and CRM pipelines that turn campaign data into decisions.',
    included: [
      'GA4 & tracking implementation',
      'Custom reporting dashboards',
      'CRM setup & automation',
      'Attribution modelling',
    ],
  },
];

export const getServiceBySlug = (slug) => services.find((s) => s.slug === slug);
