export const company = {
  name: 'Galactic TechWorks',
  legalName: 'Galactic TechWorks Pvt. Ltd.',
  email: 'ops@galactictech.in',
  logo: `${import.meta.env.BASE_URL}galactic-logo.png`,
};

export const contactHref = `mailto:${company.email}`;

export const services = [
  {
    title: 'Mobile applications',
    text: 'Thoughtful mobile experiences that make life easier for your customers.',
    detail: 'iOS & Android',
  },
  {
    title: 'Web development',
    text: 'Fast, considered websites and web apps that feel straightforward to use.',
    detail: 'Websites & web applications',
  },
  {
    title: 'Custom software',
    text: 'Tools and platforms shaped around your business, and the way your team works.',
    detail: 'Business tools & platforms',
  },
  {
    title: 'AI integration & automation',
    label: 'AI & automation',
    text: 'Connect AI to your existing products and business tools. Build assistants that work with your documents, make information easier to find, and automate repetitive tasks.',
    detail: 'AI assistants · Document search · Workflow automation',
  },
  {
    title: 'IT services',
    text: 'Reliable technology support to keep your business moving forward.',
    detail: 'Technology support',
  },
];
