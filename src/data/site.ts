// Single source of truth for contact data and navigation.
export const site = {
  name: 'Bucătarul copiilor',
  url: 'https://www.bucatarulcopiilor.ro',
  phone: '0743 064 433',
  phoneHref: 'tel:+40743064433',
  whatsappHref: 'https://wa.me/40743064433',
  email: 'marius@bucatarulcopiilor.ro',
  address: { street: 'Str. Brateș nr. 6A', locality: 'Ghiroda', county: 'Timiș', postal: '307200', country: 'RO' },
  mapHref: 'https://www.google.com/maps/search/?api=1&query=Str.+Brates+6A+Ghiroda+Timis',
  facebook: 'https://www.facebook.com/bucatarulcopiilor/',
  instagram: 'https://www.instagram.com/bucatarulcopiilor/',
  years: 14,
  locations: 56,        // client documents, Dec 2026
  portions: 1000,       // cooked daily, approx.
};

// Main menu as in the client's mockups (Dec 2026). The event pages and the office lunch hang off /evenimente.
export const nav = [
  { href: '/catering-gradinite', label: 'Catering grădinițe' },
  { href: '/evenimente', label: 'Evenimente' },
  { href: '/meniu', label: 'Meniu' },
  { href: '/despre', label: 'Despre' },
];
export const eventPages = [
  { href: '/evenimente-sportive', label: 'Evenimente sportive' },
  { href: '/evenimente-private', label: 'Evenimente private și corporate' },
  { href: '/meniul-zilei', label: 'Prânz la birou' },
];

// Offer request kinds: one form, four variants (see OfferForm.astro and /contact?tip=...)
export const offerKinds = [
  { id: 'copii', label: 'Catering grădiniță, școală și after school', short: 'Grădiniță / școală' },
  { id: 'birou', label: 'Meniul zilei (prânz la birou)', short: 'Meniul zilei' },
  { id: 'privat', label: 'Eveniment privat sau corporate', short: 'Eveniment privat' },
  { id: 'sport', label: 'Eveniment sportiv', short: 'Eveniment sportiv' },
] as const;
export type OfferKind = (typeof offerKinds)[number]['id'];

export const isDraft = import.meta.env.PUBLIC_DRAFT === 'true';
