// Atelier Board (Meniul zilei, lunch for offices): 4-week cycle, two options a day.
// Source: the kitchen's sheet "Meniu corporate Atelier Board, 4 săptămâni" (Dec 2026).
// Each day: [clasic, vegetarian], each option = "soup · main" + its allergens; porc = the classic contains pork.
import { D, type Week } from './menu';

export const meals = ['Clasic', 'Vegetarian'] as const;
export const cycleStart: string | null = null;
export const note = 'Meniul se repetă în ciclu de 4 săptămâni. Alergenii sunt indicați pentru fiecare zi. Pot exista urme de alți alergeni.';

type Opt = [dish: string, allergens: string];
type Row = { c: Opt; v: Opt; porc?: boolean };
const tags = (a: string) => a.split(',').map((x) => x.trim()).filter(Boolean);
const week = (rows: Row[]): Week => ({
  days: rows.map((r, i) => ({
    ...D[i],
    items: [r.c[0], r.v[0]],
    tags: [[...(r.porc ? ['Conține porc'] : []), ...tags(r.c[1])], tags(r.v[1])],
    plate: r.c[0].replace(' · ', ', ').replace(/\s\d+(\s?\/\s?\d+)*(\sml|\sg)?/g, ''),
  })),
});

export const cycle: Week[] = [
  week([
    { c: ['Supă de legume 300 ml · Orez cu legume colorate și pui 350 g', 'Țelină'], v: ['Supă de legume 300 ml · Orez cu legume colorate și năut 350 g', 'Țelină'] },
    { c: ['Supă de pui cu tăiței 300 ml · Pulpă de pui la cuptor 150 g și piure de cartofi 200 g', 'Gluten, Ouă, Lapte, Țelină'], v: ['Supă de legume cu tăiței 300 ml · Șnițel de ciuperci pleurotus 150 g și piure de cartofi 200 g', 'Gluten, Ouă, Lapte, Țelină'] },
    { porc: true, c: ['Supă cremă de chimen 300 ml cu crutoane 20 g · Paste bolognese cu vită și porc 350 g', 'Gluten, Ouă, Lapte, Țelină'], v: ['Supă cremă de chimen 300 ml cu crutoane 20 g · Paste cu sos bolognese vegetarian 350 g', 'Gluten, Ouă, Lapte, Țelină'] },
    { porc: true, c: ['Ciorbă de legume 300 ml · Tocăniță de porc 150 g cu mămăliguță 200 g', 'Țelină'], v: ['Ciorbă de legume 300 ml · Chilli sin carne 350 g', 'Țelină'] },
    { c: ['Ciorbă de pui a la grec 300 ml · Gulaș de pui 400 g', 'Ouă, Țelină'], v: ['Ciorbă de legume a la grec 300 ml · Gulaș de ciuperci 400 g', 'Ouă, Țelină'] },
  ]),
  week([
    { c: ['Ciorbă de văcuță 300 ml · Paste cu roșii și busuioc 350 g', 'Gluten, Ouă, Țelină'], v: ['Ciorbă de legume cu tarhon 300 ml · Paste cu roșii și busuioc 350 g', 'Gluten, Ouă, Țelină'] },
    { porc: true, c: ['Supă de roșii 300 ml · Cotlet de porc la grătar 150 g și piure de cartofi 200 g', 'Lapte, Țelină'], v: ['Supă de roșii 300 ml · Ciuperci umplute cu brânză 150 g și piure de cartofi 200 g', 'Lapte, Țelină'] },
    { porc: true, c: ['Supă de pui 300 ml · Varză a la Cluj cu carne de porc 350 g / Chilli con carne 350 g', 'Lapte, Țelină'], v: ['Supă de legume 300 ml · Varză a la Cluj vegetariană 350 g / Chilli sin carne 350 g', 'Lapte, Țelină'] },
    { c: ['Supă cremă de legume 300 ml cu crutoane 20 g · Cușcuș cu pui 350 g', 'Gluten, Lapte, Țelină'], v: ['Supă cremă de legume 300 ml cu crutoane 20 g · Cușcuș cu legume la grătar și năut 350 g', 'Gluten, Lapte, Țelină'] },
    { porc: true, c: ['Ciorbă de legume 300 ml · Chiftele de porc 150 g și mazăre 200 g', 'Gluten, Ouă, Țelină'], v: ['Ciorbă de legume 300 ml · Chiftele de legume 150 g și mazăre 200 g', 'Gluten, Ouă, Țelină'] },
  ]),
  week([
    { porc: true, c: ['Supă de legume cu tășcuțe 300 ml · Paste carbonara cu bacon 350 g', 'Gluten, Ouă, Lapte, Țelină'], v: ['Supă de legume cu tășcuțe 300 ml · Paste cu ciuperci și smântână 350 g', 'Gluten, Ouă, Lapte, Țelină'] },
    { c: ['Ciorbă de pui 300 ml · Spanac cu ou fiert 300 g, 2 ouă / Chilli con carne 350 g', 'Ouă, Lapte, Țelină'], v: ['Ciorbă de legume 300 ml · Spanac cu ou fiert 300 g, 2 ouă / Chilli sin carne 350 g', 'Ouă, Lapte, Țelină'] },
    { c: ['Supă de legume 300 ml · Gulaș de vită 400 g', 'Țelină'], v: ['Supă de legume 300 ml · Gulaș vegetarian cu cartofi 400 g', 'Țelină'] },
    { c: ['Supă cremă de morcov cu dovleac 300 ml cu crutoane 20 g · Șnițel de pui în fulgi de porumb 150 g și orez cu legume colorate 200 g', 'Gluten, Ouă, Lapte, Țelină'], v: ['Supă cremă de morcov cu dovleac 300 ml cu crutoane 20 g · Șnițel de conopidă în fulgi de porumb 150 g și orez cu legume colorate 200 g', 'Gluten, Ouă, Lapte, Țelină'] },
    { porc: true, c: ['Ciorbă de pui a la grec 300 ml · Ceafă de porc la grătar 150 g și cartofi la cuptor 200 g', 'Ouă, Țelină'], v: ['Ciorbă de legume a la grec 300 ml · Ardei umpluți cu orez și legume, în sos de roșii 350 g', 'Ouă, Țelină'] },
  ]),
  week([
    { c: ['Supă cremă de ciuperci 300 ml cu crutoane 20 g · Paste cacio e pepe 350 g', 'Gluten, Ouă, Lapte, Țelină'], v: ['Supă cremă de ciuperci 300 ml cu crutoane 20 g · Paste cacio e pepe 350 g', 'Gluten, Ouă, Lapte, Țelină'] },
    { porc: true, c: ['Supă cremă de morcov 300 ml cu crutoane 20 g · Pilaf de orez cu carne de porc 350 g', 'Gluten, Lapte, Țelină'], v: ['Supă cremă de morcov 300 ml cu crutoane 20 g · Risotto cu legume și brânză 350 g', 'Gluten, Lapte, Țelină'] },
    { c: ['Ciorbă țărănească cu borș 300 ml · Tocăniță de pui 150 g cu mămăliguță 200 g', 'Țelină'], v: ['Ciorbă țărănească de legume cu borș 300 ml · Tocăniță de ciuperci 150 g cu mămăliguță 200 g', 'Țelină'] },
    { c: ['Supă de roșii 300 ml · Friptură de pui la cuptor 150 g și piure de cartofi 200 g', 'Lapte, Țelină'], v: ['Supă de roșii 300 ml · Frigărui de legume la grătar 150 g și piure de cartofi 200 g', 'Lapte, Țelină'] },
    { porc: true, c: ['Supă de pui cu tăiței 300 ml · Paste bolognese cu vită și porc 350 g', 'Gluten, Ouă, Țelină'], v: ['Supă de legume cu tăiței 300 ml · Paste cu sos bolognese vegetarian 350 g', 'Gluten, Ouă, Țelină'] },
  ]),
];

// Lunch photos per cycle day, same ids as the children's menu ("M1-1" = week 1, Monday). None yet.
export const platePhotos: Record<string, string> = {};
