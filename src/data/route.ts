/*
  The travel route, in the order it happened. The globe draws one line through these stops,
  starting in Calgary. Each `country` is the file name of a country in src/content/travel/
  (singapore.md → 'singapore'). Repeat a country to show going back. `when` is free text.

  TODO (Sean): replace the placeholder stops below with the real order.
*/
export const start = { name: 'Calgary', lat: 51.05, lon: -114.07 };

export const route: { country: string; when?: string }[] = [
  { country: 'singapore', when: 'Jan 2025' },
  { country: 'malaysia' },   // placeholder
  { country: 'thailand' },   // placeholder
];
