import { expect, it } from 'vitest';
import { circuitPorts } from '../../src/lib/book-circuit';

type Point = readonly [number, number];
type Segment = readonly [Point, Point];

function segments(path: string): Segment[] {
  const points = path
    .slice(1)
    .split('L')
    .map((pair) => pair.split(' ').map(Number) as [number, number]);
  expect(points.flat().every(Number.isFinite)).toBe(true);
  return points.slice(1).map((end, i) => [points[i], end]);
}
function side([a, b]: Segment, p: Point) {
  return Math.sign(
    (b[0] - a[0]) * (p[1] - a[1]) - (b[1] - a[1]) * (p[0] - a[0]),
  );
}
function crosses(a: Segment, b: Segment) {
  for (const axis of [0, 1] as const) {
    const [a0, a1] = a.map((p) => p[axis]).sort((x, y) => x - y);
    const [b0, b1] = b.map((p) => p[axis]).sort((x, y) => x - y);
    if (a1 < b0 || b1 < a0) return false;
  }
  return (
    side(a, b[0]) * side(a, b[1]) <= 0 && side(b, a[0]) * side(b, a[1]) <= 0
  );
}
it.each([false, true])(
  'separates every primary and secondary trace (portrait %s)',
  (portrait) => {
    const ports = circuitPorts(portrait);
    const lines = ports.flatMap(({ topic, path, rail, x, y }) => {
      const main = segments(path);
      expect(main.at(-1)?.[1]).toEqual([x, y]);
      return [
        { id: topic.id, segments: main },
        { id: topic.id + ' rail', segments: segments(rail) },
      ];
    });
    for (const [i, line] of lines.entries()) {
      for (const other of lines.slice(i + 1)) {
        expect(
          line.segments.some((a) => other.segments.some((b) => crosses(a, b))),
          line.id + ' crosses ' + other.id,
        ).toBe(false);
      }
    }
  },
);
