import { gateApproach, gatePoint } from '../data/flight-path';
import {
  lapPoint,
  laps,
  ringDiameter,
  type LapBend,
  type Point,
} from '../data/gate-replays';

export function lapVelocity(
  i: number,
  t: number,
  width: number,
  bend: LapBend,
) {
  const lo = Math.max(0, t - 0.001),
    hi = Math.min(1, t + 0.001);
  const a = lapPoint(i, lo, width, bend),
    b = lapPoint(i, hi, width, bend);
  const dt = (hi - lo) * laps[i].duration;
  const [x, y, z] = a.map((value, axis) => (b[axis] - value) / dt);
  return { x, y, speed: Math.hypot(x, y, z) };
}

// Both measurements use centreline diameters, including the depth component.
export function measurePath(from: Point, to: Point, length: number, unit = 1) {
  const displacement = to.map((v, i) => (v - from[i]) / unit);
  const distance = Math.hypot(...displacement);
  return {
    displacement,
    distance,
    directness: length ? (distance * unit) / length : 0,
  };
}

export function measureApproach(end: number, width: number) {
  const start = gatePoint(gateApproach, width);
  let previous = start;
  let length = 0;
  for (let i = 1; i <= 32; i++) {
    const point = gatePoint(
      gateApproach + ((end - gateApproach) * i) / 32,
      width,
    );
    length += Math.hypot(...point.map((v, axis) => v - previous[axis]));
    previous = point;
  }
  return measurePath(start, gatePoint(end, width), length, ringDiameter(width));
}

interface ScreenPoint {
  x: number;
  y: number;
}

export function nearestStation(
  tracks: readonly (readonly ScreenPoint[])[],
  x: number,
  y: number,
  selected: number,
  step: number,
) {
  let best = 24;
  let lap = selected,
    station = step;
  for (const [i, track] of tracks.entries()) {
    for (let j = 1; j < track.length; j++) {
      const a = track[j - 1],
        b = track[j],
        dx = b.x - a.x,
        dy = b.y - a.y;
      const u = Math.max(
        0,
        Math.min(
          1,
          ((x - a.x) * dx + (y - a.y) * dy) / (dx * dx + dy * dy || 1),
        ),
      );
      const distance =
        Math.hypot(a.x + u * dx - x, a.y + u * dy - y) -
        (i === selected ? 2.5 : 0);
      if (distance < best) {
        best = distance;
        lap = i;
        station = u < 0.5 ? j - 1 : j;
      }
    }
  }
  return { lap, station };
}
