import { topics, type Topic } from '../data/topics';

type Point = readonly [x: number, y: number];
type Terminal = 'via' | 'pad' | 'chip';
interface Trace {
  points: readonly Point[];
  portraitEnd: Point;
  terminal: Terminal;
}

// The first point is a dedicated pin under the book. The last is also the
// icon centre. Each bend stays in its own lane around the chip.
export const board = { width: 270, height: 208 };
const traces = {
  radio: {
    points: [
      [126, 98],
      [126, 68],
      [102, 44],
      [80, 44],
      [62, 26],
      [40, 26],
    ],
    portraitEnd: [36, 14],
    terminal: 'via',
  },
  simulators: {
    points: [
      [145, 98],
      [145, 77],
      [161, 61],
      [183, 61],
      [199, 45],
      [213, 45],
    ],
    portraitEnd: [222, 25],
    terminal: 'pad',
  },
  anatomy: {
    points: [
      [147, 97],
      [172, 97],
      [188, 81],
      [248, 81],
    ],
    portraitEnd: [244, 80],
    terminal: 'chip',
  },
  fundamentals: {
    points: [
      [147, 110],
      [176, 110],
      [193, 127],
      [226, 127],
    ],
    portraitEnd: [232, 124],
    terminal: 'via',
  },
  equipment: {
    points: [
      [146, 114],
      [146, 135],
      [165, 154],
      [172, 154],
      [196, 178],
      [207, 178],
    ],
    portraitEnd: [218, 177],
    terminal: 'pad',
  },
  firmware: {
    points: [
      [135, 114],
      [135, 147],
      [130, 152],
      [130, 167],
    ],
    portraitEnd: [132, 168],
    terminal: 'via',
  },
  video: {
    points: [
      [125, 114],
      [125, 140],
      [108, 157],
      [82, 157],
      [54, 185],
      [42, 185],
    ],
    portraitEnd: [42, 185],
    terminal: 'chip',
  },
  power: {
    points: [
      [123, 111],
      [95, 111],
      [70, 136],
      [32, 136],
    ],
    portraitEnd: [31, 122],
    terminal: 'via',
  },
  workbench: {
    points: [
      [123, 96],
      [91, 96],
      [79, 84],
      [48, 84],
    ],
    portraitEnd: [43, 85],
    terminal: 'pad',
  },
  testing: {
    points: [
      [135, 98],
      [135, 59],
      [141, 53],
      [141, 38],
    ],
    portraitEnd: [140, 35],
    terminal: 'via',
  },
} as const satisfies Record<Topic['id'], Trace>;

function fitEndpoint(points: readonly Point[], [x, y]: Point): Point[] {
  const [startX, startY] = points[0];
  const [endX, endY] = points[points.length - 1];
  return points.map(([px, py]) => [
    startX + ((px - startX) * (x - startX)) / (endX - startX),
    startY + ((py - startY) * (y - startY)) / (endY - startY),
  ]);
}

// Offset each straight segment along its normal. Meeting the adjacent
// offsets at their miter keeps the pale rail on one side through every bend.
function parallelRail(points: readonly Point[], gap = 1.85): Point[] {
  const normals = points.slice(1).map(([x, y], i): Point => {
    const dx = x - points[i][0],
      dy = y - points[i][1];
    const length = Math.hypot(dx, dy);
    return [-dy / length, dx / length];
  });
  return points.map(([x, y], i) => {
    const a = normals[Math.max(0, i - 1)],
      b = normals[Math.min(i, normals.length - 1)];
    const scale = gap / (1 + a[0] * b[0] + a[1] * b[1]);
    return [x + scale * (a[0] + b[0]), y + scale * (a[1] + b[1])];
  });
}

function path(points: readonly Point[]) {
  return points
    .map(([x, y], i) => (i ? 'L' : 'M') + x.toFixed(2) + ' ' + y.toFixed(2))
    .join(' ');
}

export function circuitPorts(portrait: boolean) {
  return topics.map((topic, i) => {
    const trace = traces[topic.id];
    const points = portrait
      ? fitEndpoint(trace.points, trace.portraitEnd)
      : trace.points;
    const [x, y] = points[points.length - 1];
    return {
      topic,
      x,
      y,
      path: path(points),
      rail: path(parallelRail(points)),
      terminal: trace.terminal,
      delay: i * 23 + 'ms',
    };
  });
}
