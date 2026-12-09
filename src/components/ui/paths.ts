export const paths = {
  quad: 'M3 6c0-3 7-3 7 0s-7 3-7 0zm11 0c0-3 7-3 7 0s-7 3-7 0zM3 18c0-3 7-3 7 0s-7 3-7 0zm11 0c0-3 7-3 7 0s-7 3-7 0zM7 7l10 10m0-10L7 17m3-7h4v4h-4z',
  goggles: 'M3 9q1-2 9-2t9 2l1 7q0 2-2 2h-5l-2-2h-2l-2 2H4q-2 0-2-2z',
  battery: 'M2 7h17v10H2z M19 10h3v4h-3',
  book: 'M12 6C9 4 5 3.8 2.5 4.7v13c3.2-.8 6.4-.3 9.5 2 3.1-2.3 6.3-2.8 9.5-2v-13C19 3.8 15 4 12 6v13.7',
  flight: 'm9 11 4-2 3 2-4 3zM10 11 5 10m7 3-3 4m5-6 5 1m-6-2 3-4',
  layers: 'm2 8 10-5 10 5-10 5z',
  radio: 'M12 10v10m-4 0h8',
  game: 'M8 6h8q4 0 5 5l1 6q.5 4-3 2l-3-3H8l-3 3q-3 2-3-2l1-6q1-5 5-5Z',
  circuit: 'm18 2 3 3-7 8-3-3z M11 10l-3 4 2 2 4-3m-5 2-4 4',
  close: 'm6 6 12 12M18 6 6 18',
  transmitter: 'M5 7h14l2 3-.7 10H3.7L3 10z',
  firmware: 'M5 5h14v14H5z',
  diagnostics: 'M3 5h18v13H3z M9 21h6m-3-3v3',
  play: 'm8 5 12 7-12 7z',
  classify: 'M9 3h6v5H9z M12 8v4M5 16v-4h14v4M2 16h6v5H2zM16 16h6v5h-6z',
  up: 'M12 20V4m-7 7 7-7 7 7',
  forward: 'M4 12h16m-7-7 7 7-7 7',
  replay: 'M4 9a8 8 0 1 1-.2 6M4 3v6h6',
  openFrame:
    'm3 3 18 18m0-18L3 21M1 5l4-4m14 22 4-4M1 19l4 4M19 1l4 4M10 8h4l1 7-3 2-3-2z',
  back: 'M20 12H4m7 7-7-7 7-7',
  next: 'm9 5 7 7-7 7',
  search: 'M16.5 16.5 21 21 M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 0 1 15 0',
  moon: 'M20 14a8 8 0 0 1-10-10 8.8 8.8 0 1 0 10 10z',
  sun: 'M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5M16 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0',
  github:
    'M8 21v-3c-4 1-4-2-6-2m14 5v-4c0-1-.5-2-1-2.5 4-.4 6-2.3 6-6 0-1.4-.5-2.6-1.4-3.5.2-1 .1-2.2-.3-3.1-1.6-.2-3 .7-4 1.3a14 14 0 0 0-6.6 0c-1-.6-2.4-1.5-4-1.3-.4.9-.5 2.1-.3 3.1C3.5 5.9 3 7.1 3 8.5c0 3.7 2 5.6 6 6-.6.6-1 1.5-1 2.5',
  details: 'M5 12h.4m6.4 0h.4m6.4 0h.4',
  filter: 'M3 5h18l-7 8v6l-4 2v-8z',
} as const;
export type IconName = keyof typeof paths;

// Fine strokes keep controls and signal traces distinct from their housings.
export const iconDetails: Partial<Record<IconName, string>> = {
  radio:
    'M8 7a6 6 0 0 0 0 9m8-9a6 6 0 0 1 0 9M5 4a10 10 0 0 0 0 15M19 4a10 10 0 0 1 0 15',
  goggles: 'M6 7 5 3m13 4 1-3m-2-1 4 1M5 11q7-2 14 0M6 14h3m6 0h3',
  game: 'M10 6V4h4v2M5 11a2.2 2.2 0 1 0 4.4 0 2.2 2.2 0 1 0-4.4 0m9.5 0a2.2 2.2 0 1 0 4.4 0 2.2 2.2 0 1 0-4.4 0M7.2 11l-.6-1m10.1 1 .7-.9M11 13h2',
  transmitter:
    'M10 7V4h4v3M6 7 5 4m13 3 1-3M5 11.5a2.5 2.5 0 1 0 5 0 2.5 2.5 0 1 0-5 0m9 0a2.5 2.5 0 1 0 5 0 2.5 2.5 0 1 0-5 0M7.5 11.5l-.6-1m9.6 1 .8-1M9 15.5h6v3H9z',
  flight:
    'M1.6 10.6c-.4-1.4 6.2-3.3 6.6-1.9s-6.2 3.3-6.6 1.9Zm4.3 7c-.4-1.4 6.2-3.3 6.6-1.9s-6.2 3.3-6.6 1.9Zm6.4-11c-.4-1.3 5.5-3 5.9-1.7s-5.5 3-5.9 1.7Zm4 6.3c-.4-1.3 5.5-3 5.9-1.7s-5.5 3-5.9 1.7Z',
  battery: 'M5 10v4m3-4v4m3-4v4',
  layers: 'M3 12l9 4.5 9-4.5 M3 16l9 4.5 9-4.5',
  firmware:
    'M8 2v3m4-3v3m4-3v3M8 19v3m4-3v3m4-3v3M2 8h3m-3 4h3m-3 4h3m14-8h3m-3 4h3m-3 4h3m-12-4 2 2 4-4',
  circuit: 'M2 20h6m-6 2h15l3-3h2m-9 0h3m-1-13 3 3',
  diagnostics: 'M5 12h3l2-4 3 7 2-4h4',
};
