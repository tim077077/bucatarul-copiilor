// Atelier Board (Meniul zilei, lunch for offices): 4-week cycle, two options a day.
// Waiting for the kitchen's menu. Fill `cycle` like this, one row per weekday, Monday to Friday:
//   week([
//     ['Supă de legume · Pui cu orez', 'Supă de legume · Orez cu legume'],   // Luni: [clasic, vegetarian]
//     ...
//   ]),
// While `cycle` is empty the page shows "menu coming soon" instead of the board.
import { D, type Week } from './menu';

export const meals = ['Clasic', 'Vegetarian'] as const;
export const cycleStart: string | null = null;

type Row = [string, string];
const week = (rows: Row[]): Week => ({
  days: rows.map((items, i) => ({ ...D[i], items, plate: items[0].replace(' · ', ', ').replace(/\s\d+(\s?\/\s?\d+)*(\sml|\sg)?/g, '') })),
});
void week;

export const cycle: Week[] = [];

// Lunch photos per cycle day, same ids as the children's menu ("M1-1" = week 1, Monday).
export const platePhotos: Record<string, string> = {};
