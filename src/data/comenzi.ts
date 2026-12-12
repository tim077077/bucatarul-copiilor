// Online orders (/comenzi): a permanent catalog plus an optional seasonal campaign (now: Christmas).
// Everything on the page comes from here.
//
// TO GO LIVE: replace the example products with the kitchen's real list and prices and set `example: false`.
// While `example` is true the live site shows only "orders open soon" (the preview shows the examples,
// with a warning), so made-up prices can never reach customers.
//
// Campaign: while `campaign` is set and its deadline hasn't passed, the page opens with the campaign
// (countdown, its packages and seasonal dishes, its pickup slots). After the deadline it switches by itself
// to the regular shop (customer picks a date at least `leadDays` ahead). For the next campaign (Paște,
// 1 Iunie...) copy the block and change the texts, dates and products; `campaign = null` turns it off.
//
// Orders are emailed to Marius (same handler as the offer form). No online payment: Marius confirms each
// order by phone; payment on pickup / delivery or by bank transfer.

export const example = true;

export const shop = {
  pickupAddress: 'Str. Brateș nr. 6A, Ghiroda',
  delivery: 'Livrăm și la domiciliu în Timișoara și împrejurimi, contra cost; prețul livrării vi-l spunem la confirmare.',
  payment: 'Plata se face la ridicare sau la livrare, cash sau card, ori în avans prin transfer bancar.',
  leadDays: 2, // regular orders: earliest pickup = today + leadDays
  hours: 'luni–vineri, 10:00–18:00',
  minOrder: 0, // lei; 0 = no minimum
};

export type Item = { id: string; name: string; qty: string; price: number; desc?: string; veg?: boolean };
export type Pack = { id: string; name: string; tagline: string; persons: string; weight: string; price: number; contents: string[]; choice?: { label: string; options: string[] } };
export type Category = { id: string; name: string; items: Item[] };
export type Campaign = {
  id: string; eyebrow: string; title: string; lead: string; banner: string;
  deadline: string;       // last moment to order, ISO with offset
  slots: string[];        // pickup / delivery slots the customer picks from
  packs: Pack[];          // campaign packages
  categories: Category[]; // seasonal dishes, sold only during the campaign
};

export const campaign: Campaign | null = {
  id: 'craciun-2026',
  eyebrow: 'Promoție de Crăciun · 2026',
  title: 'Masa de Crăciun, gătită de noi',
  lead: 'Voi vă bucurați de sărbători cu cei dragi, noi gătim. Alegeți un pachet pentru toată familia sau preparate la bucată, trimiteți comanda, iar Marius vă sună să o confirme.',
  banner: 'Comandați masa de Crăciun: pachete pentru toată familia și preparate la bucată.',
  deadline: '2026-12-21T19:00:00+02:00',
  slots: ['23 decembrie, 14:00–19:00', '24 decembrie, 09:00–14:00'],
  packs: [
    {
      id: 'pachet-traditional', name: 'Crăciun tradițional', tagline: 'Masa de Crăciun ca la bunica', persons: '6–8', weight: '~8 kg', price: 790,
      contents: ['Platou de aperitive tradiționale, 1,5 kg', 'Salată de boeuf, 1 kg', 'Ciorbă la alegere, 2,5 L', 'Sarmale de porc în foi de varză, 30 buc.', 'Friptură de porc la cuptor, 1 kg', 'Cartofi copți cu rozmarin, 1 kg', 'Murături asortate, 1 kg', 'Cozonac de casă, 1 buc.'],
      choice: { label: 'Ciorba din pachet', options: ['Ciorbă de văcuță', 'Ciorbă de pui a la grec', 'Ciorbă de legume'] },
    },
    {
      id: 'pachet-festiv', name: 'Crăciun festiv', tagline: 'Pentru o masă cu invitați', persons: '8–10', weight: '~10 kg', price: 990,
      contents: ['Platou cu mezeluri și brânzeturi, 1,5 kg', 'Salată de boeuf, 1 kg', 'Ciorbă la alegere, 2,5 L', 'Sarmale de porc în foi de varză, 40 buc.', 'Mușchiuleț de porc în crustă de ierburi, 1 kg', 'Piept de curcan la cuptor, 1 kg', 'Piure de cartofi, 1 kg', 'Legume coapte, 1 kg', 'Cozonac de casă, 2 buc.'],
      choice: { label: 'Ciorba din pachet', options: ['Ciorbă de văcuță', 'Ciorbă de pui a la grec', 'Ciorbă de legume'] },
    },
  ],
  categories: [
    { id: 'sarbatori', name: 'Specialități de sărbători', items: [
      { id: 'piftie', name: 'Piftie de porc', qty: '1 kg', price: 85 },
      { id: 'sarmale', name: 'Sarmale de porc în foi de varză', qty: '20 buc.', price: 99 },
      { id: 'sarmale-post', name: 'Sarmale de post, cu orez și ciuperci', qty: '20 buc.', price: 89, veg: true },
      { id: 'cozonac', name: 'Cozonac de casă cu nucă', qty: '1 buc. (~900 g)', price: 69, veg: true },
    ] },
  ],
};

// Permanent catalog: sold all year (and next to any campaign)
export const packs: Pack[] = [];
export const categories: Category[] = [
  { id: 'platouri', name: 'Platouri și aperitive', items: [
    { id: 'platou-trad', name: 'Platou tradițional', qty: '1,5 kg', price: 229, desc: 'Cârnați de casă, tobă, slănină afumată, caș, telemea, brânză de burduf' },
    { id: 'platou-charc', name: 'Platou cu charcuterie', qty: '1,2 kg', price: 239, desc: 'Prosciutto, salam, brânzeturi maturate, nuci, struguri, măsline' },
    { id: 'boeuf', name: 'Salată de boeuf', qty: '1 kg', price: 89 },
    { id: 'vinete', name: 'Salată de vinete', qty: '500 g', price: 45, veg: true },
  ] },
  { id: 'ciorbe', name: 'Ciorbe', items: [
    { id: 'vacuta', name: 'Ciorbă de văcuță', qty: '2,5 L', price: 119 },
    { id: 'grec', name: 'Ciorbă de pui a la grec', qty: '2,5 L', price: 109 },
    { id: 'legume', name: 'Ciorbă de legume', qty: '2,5 L', price: 95, veg: true },
  ] },
  { id: 'principale', name: 'Preparate principale', items: [
    { id: 'friptura', name: 'Friptură de porc la cuptor', qty: '1 kg', price: 119 },
    { id: 'curcan', name: 'Piept de curcan la cuptor', qty: '1 kg', price: 139 },
    { id: 'somon', name: 'File de somon la cuptor', qty: '600 g', price: 135 },
  ] },
  { id: 'garnituri', name: 'Garnituri și salate', items: [
    { id: 'piure', name: 'Piure de cartofi', qty: '1 kg', price: 45, veg: true },
    { id: 'cartofi', name: 'Cartofi copți cu rozmarin', qty: '1 kg', price: 45, veg: true },
    { id: 'muraturi', name: 'Murături asortate', qty: '1 kg', price: 45, veg: true },
  ] },
];

export const faqs = [
  { q: 'Cu cât timp înainte trebuie să comand?', a: `De obicei cu cel puțin ${shop.leadDays} zile înainte. În perioada promoțiilor, până la data și ora afișate sus.` },
  { q: 'Cum plătesc?', a: shop.payment },
  { q: 'Când se confirmă comanda?', a: 'Marius vă sună în cel mult o zi lucrătoare ca să confirme comanda, ora și plata. Comanda e fermă după confirmare.' },
  { q: 'Pot combina un pachet cu preparate la bucată?', a: 'Da, adăugați în coș tot ce vă trebuie.' },
  { q: 'Livrați acasă?', a: shop.delivery },
  { q: 'Primesc factură pe firmă?', a: 'Da. Scrieți datele firmei în câmpul de mențiuni.' },
  { q: 'Cum păstrez preparatele?', a: 'La frigider, la 2–4 °C, și consumați-le în 2–3 zile. Pe fiecare caserolă scrie data preparării.' },
];

/** Is the campaign running at time `now` (ms)? */
export const campaignOn = (now = Date.now()) => !!campaign && now < new Date(campaign.deadline).getTime();
