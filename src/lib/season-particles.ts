import { heroTiming } from '../data/hero-timing';

export type Season = 'autumn' | 'winter' | 'spring' | 'summer';
export const compactCount = 8;

// Positions are fractions of the projected footprint. Nearby pairs leave
// patches of open ground, including in the first eight used on small screens.
const ground = [
  [0.39, 0.59, 0],
  [0.72, 0.32, 4],
  [0.09, 0.47, 2],
  [0.57, 0.84, 5],
  [0.87, 0.71, 1],
  [0.27, 0.19, 3],
  [0.51, 0.39, 7],
  [0.2, 0.83, 6],
  [0.34, 0.64, 2],
  [0.68, 0.27, 0],
  [0.02, 0.75, 4],
  [0.77, 0.92, 1],
  [0.47, 0.12, 5],
  [0.92, 0.4, 3],
  [0.24, 0.29, 6],
  [0.63, 0.69, 0],
  [0.83, 0.61, 4],
  [0.13, 0.5, 2],
] as const;

function noise(index: number, channel: number) {
  const n = Math.sin((index + 1) * 74.31 + channel * 19.17) * 43758.5453;
  return n - Math.floor(n);
}

export const particles = ground.map(([x, y, tile], i) => ({
  x,
  y,
  tile,
  size: 14 + 9 * noise(i, 1) + 3 * y,
  angle: Math.round(noise(i, 2) * 340 - 170),
  grip: noise(i, 3),
  twist: noise(i, 4) * 2 - 1,
  curl: noise(i, 5),
  settles: i === 2 || i === 14,
}));
type Particle = (typeof particles)[number];

const response = {
  autumn: { inertia: 1, flutter: 1 },
  winter: { inertia: 0.66, flutter: 0.8 },
  spring: { inertia: 0.74, flutter: 1.3 },
  summer: { inertia: 0.92, flutter: 0.91 },
} satisfies Record<Season, { inertia: number; flutter: number }>;

// Screen-space art direction. Four overlapping footprints choose the first
// gust to reach a piece; a lobe and the overall outflow both bend its path.
const hubs = [
  [0.33, 0.27],
  [0.69, 0.34],
  [0.24, 0.59],
  [0.61, 0.67],
] as const;
export interface ParticlePose {
  x: number;
  y: number;
  angle: number;
  face: number;
  opacity: number;
}

export function trajectory(piece: Particle, season: Season) {
  const { x, y, curl, grip, twist, settles } = piece;
  let near = Infinity,
    localX = 0,
    localY = 0;
  for (const [cx, cy] of hubs) {
    const dx = x - cx,
      dy = (y - cy) * 0.62;
    const distance = Math.hypot(dx, dy);
    if (distance < near) {
      near = distance;
      localX = dx;
      localY = dy;
    }
  }
  const loosePowder = season === 'winter' && [1, 2, 4, 6].includes(piece.tile);
  const { inertia, flutter } = response[season];
  const weight = loosePowder ? inertia * 0.77 : inertia;
  const side = x - 0.5 + 0.9 * localX < 0 ? -1 : 1;
  const depth = y - 0.48 + 0.85 * localY;
  const lofted = !settles && (depth < -0.08 || curl > 0.64);
  const delay =
    1000 * heroTiming.rotorStart +
    weight * (120 + near * 1100 + grip ** 2 * 1390);
  const duration = (settles ? 2600 : lofted ? 2300 : 1350) + 1550 * grip;
  const run = settles
    ? 0.1 + curl * 0.09
    : (side < 0 ? 0.79 : 0.45) + 0.18 * curl;
  const rise =
    (settles ? 0.018 : lofted ? 0.19 + curl * 0.24 : 0.028 + curl * 0.09) /
    Math.sqrt(weight);
  const drift = settles
    ? depth * 0.09
    : lofted
      ? depth * 0.32 - 0.07
      : 0.12 + depth * 0.36;

  function sample(t: number): ParticlePose {
    const slide = settles ? t * t * (3 - 2 * t) : t * t * (2 - t);
    const air = Math.sin(Math.PI * t) ** 2;
    const eddy = air * Math.sin(t * Math.PI * (2.1 + 2.8 * curl));
    const tumble = Math.PI * t * (2.4 + grip * 4) * flutter;
    const tilt = loosePowder ? 0.24 : 0.49;
    return {
      x: 100 * (side * run * slide + eddy * (0.014 + 0.047 * curl) * twist),
      y: 100 * (drift * slide - rise * air + eddy * twist * 0.042),
      angle:
        piece.angle +
        twist * (settles ? 126 : 390) * slide +
        32 * Math.sin(tumble) * air,
      face: 0.47 + air * (0.12 + tilt * Math.cos(tumble)),
      opacity:
        (0.76 + 0.1 * y) *
        (settles ? 1 - 0.3 * slide : Math.min(1, (1 - t) / 0.14)),
    };
  }
  return { delay, duration, sample };
}
