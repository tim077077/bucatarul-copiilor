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

import { example as ordersAreExamples } from './comenzi';

// Structure from the client's brief (Dec 2026). `label` is the short header label, `name` the full one.
export const nav = [
  { href: '/despre', label: 'Despre noi', name: 'Despre noi' },
  { href: '/catering-gradinite', label: 'Grădinițe și școli', name: 'Catering grădiniță, școală și after school' },
  { href: '/meniu', label: 'Meniu copii', name: 'Meniul copiilor' },
  { href: '/meniul-zilei', label: 'Meniul zilei', name: 'Meniul zilei' },
  { href: '/evenimente-private', label: 'Evenimente private', name: 'Evenimente private sau corporate' },
  { href: '/evenimente-sportive', label: 'Evenimente sportive', name: 'Evenimente sportive' },
  // online orders join the menu once the real products and prices are in (src/data/comenzi.ts)
  ...(ordersAreExamples ? [] : [{ href: '/comenzi', label: 'Comandă online', name: 'Comandă online' }]),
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
