/*
  The order I visited countries in, oldest first. It sets the numbering and the order of the list
  beside the globe (no line is drawn). Each `country` is the file name of a country in
  src/content/travel/ (singapore.md → 'singapore'). Repeat a country to show going back.
  `when` is free text. Countries not listed here appear after the ordered ones, A–Z.

  TODO (Sean): fill in the real order.
*/
export const route: { country: string; when?: string }[] = [
  { country: 'singapore', when: 'Jan 2025' },
];
