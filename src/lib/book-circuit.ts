import { topics } from '../data/topics';

// Each trace ends in a plated via or a small component pad.
export const traces = [
  { d: 'M-7 -20V-44L-29 -66H-73', x: -76, y: -66, kind: 'via' },
  { d: 'M-19 -15H-42L-64 -37H-96', x: -99, y: -37, kind: 'pad' },
  { d: 'M6 -21V-52L23 -69V-87', x: 23, y: -90, kind: 'via', faint: true },
  { d: 'M21 -13H47L66 -32H100', x: 103, y: -32, kind: 'chip', faint: true },
  { d: 'M22 1H49L66 18H113', x: 116, y: 18, kind: 'via' },
  { d: 'M21 10H41L67 36V53', x: 67, y: 56, kind: 'pad' },
  { d: 'M5 21V46L27 68H58', x: 61, y: 68, kind: 'via', faint: true },
  { d: 'M-21 12H-46L-65 31H-106', x: -109, y: 31, kind: 'chip', faint: true },
  { d: 'M-11 22V45L-30 64H-67', x: -70, y: 64, kind: 'via' },
];

// The board is authored on a 270 x 208 grid and stretches vertically with the
// number of directions.
export const board = { width: 270, height: 208, radiusX: 107, radiusY: 82 };
export const height = Math.max(board.height, topics.length * 23);

// Socket positions for the nine current directions were placed by hand so the
// traces read like a real board. Any other count falls back to an even ring on
// the same ellipse: correct, but worth placing by hand once the count settles.
const authoredSockets: Record<
  number,
  readonly (readonly [x: number, y: number])[]
> = {
  9: [
    [58, 34],
    [209, 34],
    [242, 83],
    [245, 120],
    [195, 168],
    [113, 181],
    [47, 151],
    [28, 83],
    [135, 19],
  ],
};
const sockets =
  authoredSockets[topics.length] ??
  topics.map((_, i) => {
    const turn = (i / topics.length) * Math.PI * 2 - Math.PI / 2;
    return [
      board.width / 2 + Math.cos(turn) * board.radiusX,
      board.height / 2 + Math.sin(turn) * board.radiusY,
    ] as const;
  });

const portraitSockets = [
  [44, 40],
  [226, 40],
  [242, 90],
  [242, 148],
  [178, 184],
  [92, 184],
  [28, 148],
  [28, 90],
  [135, 16],
] as const;

export function circuitPorts(portrait: boolean) {
  const layout =
    portrait && sockets.length === portraitSockets.length
      ? portraitSockets
      : sockets;
  return layout.map(([x, row]) => {
    const y = (row * height) / board.height;
    return { x, y, path: trace(x, y) };
  });
}

function trace(x: number, y: number) {
  const cx = board.width / 2,
    cy = height / 2,
    dx = x - cx,
    dy = y - cy;
  // Sockets high above the chip leave from its top edge over a shoulder bend
  // instead of running straight out sideways.
  if (dy < -cy * 0.45) {
    const pin = cx + Math.sign(dx) * 13;
    const shoulder = cy - 37;
    return `M${pin} ${cy} V${shoulder} L${pin + Math.sign(dx) * 12} ${shoulder - 12} V${y} H${x}`;
  }
  const signX = Math.sign(dx) || 1,
    signY = Math.sign(dy) || 1;
  const bend = Math.min(14, Math.abs(dx) * 0.32 + 5);
  return Math.abs(dx) > Math.abs(dy)
    ? `M${cx} ${cy} h${dx * 0.34} l${signX * bend} ${signY * bend} H${x - signX * 14} V${y} H${x}`
    : `M${cx} ${cy} v${dy * 0.36} l${signX * bend} ${signY * bend} V${y - signY * 10} H${x} V${y}`;
}
