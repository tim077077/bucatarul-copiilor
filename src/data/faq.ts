// confirmed:false answers are drafts — shown only in draft mode, hidden in production
// until the client confirms the wording.
export type Faq = { q: string; a: string; confirmed: boolean; tags: string[]; table?: { head: string[]; rows: string[][]; after: string } };

export const faqs: Faq[] = [
  // First four: the client's document "Întrebări frecvente" (Dec 2026). Prices include 11% VAT in the last column.
  { q: 'Cine face meniul?', confirmed: true, tags: ['gradinite', 'meniu'],
    a: 'Meniurile sunt concepute de Chef Marius, cu peste 14 ani de experiență în alimentația copiilor, și sunt atent verificate de medicul nutriționist. Acestea sunt organizate într-un ciclu de 4 săptămâni, cu preparate variate și porții adaptate vârstei, în conformitate cu normele DSP și DSVSA.' },
  { q: 'Cum gestionați alergiile și regimurile speciale?', confirmed: true, tags: ['gradinite', 'meniu'],
    a: 'Pregătim meniuri adaptate nevoilor alimentare individuale, conform recomandărilor medicale și informațiilor comunicate de părinți. Utilizăm vase de gătit separate, dedicate fiecărui tip de alergie, pentru a reduce riscul de contaminare încrucișată cu alergeni.' },
  { q: 'Ce costă o porție?', confirmed: true, tags: ['gradinite'],
    a: 'Practicăm prețuri transparente, astfel încât fiecare unitate să își poată planifica bugetul în funcție de mesele solicitate. Meniul complet zilnic costă 27,75 lei cu TVA inclus, iar prânzul cu două feluri 16,65 lei cu TVA inclus.',
    table: {
      head: ['Tipul mesei', 'Fără TVA', 'TVA inclus (11%)'],
      rows: [['Mic dejun', '5,00 lei', '5,55 lei'], ['Prânz, două feluri', '15,00 lei', '16,65 lei'], ['Gustare', '5,00 lei', '5,55 lei'], ['Meniu complet zilnic', '25,00 lei', '27,75 lei']],
      after: 'Puteți opta pentru meniul complet sau pentru mesele individuale, în funcție de programul și nevoile unității dumneavoastră.',
    } },
  { q: 'Cum livrați mâncarea?', confirmed: true, tags: ['gradinite'],
    a: 'Mâncarea este pregătită proaspăt în fiecare dimineață, în bucătăria noastră din Ghiroda, și transportată în recipiente termice, respectând normele de igienă și siguranță alimentară. Programul de livrare este stabilit împreună, în funcție de orarul meselor fiecărei unități.' },
  { q: 'Din ce zone livrați?', confirmed: false, tags: ['gradinite'],
    a: 'Livrăm în Timișoara și în localitățile din jur (Ghiroda, Dumbrăvița, Giroc, Moșnița, Sânmihaiu Român). [de confirmat cu Marius]' },
  { q: 'De la câți copii lucrați?', confirmed: false, tags: ['gradinite'],
    a: 'Lucrăm cu unități de toate mărimile, de la creșe mici până la grădinițe cu mai multe grupe. [prag minim de confirmat]' },
  { q: 'Putem schimba meniul?', confirmed: false, tags: ['gradinite', 'meniu'],
    a: 'Da. Revedem meniul împreună în fiecare lună și ținem cont de ce le place copiilor și de observațiile educatoarelor. [de confirmat]' },
  { q: 'Aveți autorizație sanitar-veterinară?', confirmed: false, tags: ['gradinite'],
    a: 'Da, bucătăria este înregistrată la DSVSA Timiș. Vă trimitem documentele odată cu oferta. [număr și document de confirmat]' },
];

export const faqSchema = (tag?: string) => ({
  '@context': 'https://schema.org', '@type': 'FAQPage',
  mainEntity: faqs.filter((f) => f.confirmed && (!tag || f.tags.includes(tag)))
    .map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
});
