import { expect, it } from 'vitest';
import {
  frameTimes,
  nominalPack,
  rollAt,
  sampleAt,
  stickPosition,
  thrustAt,
} from '../../src/lib/study-models';

it('preserves thrust magnitude or the vertical component as selected', () => {
  expect(thrustAt(0, false)).toEqual({ thrust: 1, up: 1, across: 0 });
  for (let angle = 1; angle <= 45; angle++) {
    const { up, across } = thrustAt(angle, false);
    expect(Math.hypot(up, across)).toBeCloseTo(1);
    expect(up).toBeLessThan(1);
    expect(thrustAt(angle, true).up).toBeCloseTo(1);
  }
});
it('adds nominal voltage and energy in series, keeping charge capacity', () => {
  expect(nominalPack(2)).toEqual({ volts: 7.4, capacity: 500, energy: 3.7 });
  expect(nominalPack(3).energy).toBeCloseTo(5.55);
});
it('keeps the accumulated bank after roll input returns to centre', () => {
  expect(rollAt(0).acro).toBe(0);
  expect(rollAt(30).stick).toBe(1);
  expect(rollAt(60)).toEqual({ stick: 0, level: 0, acro: 32 });
  expect(rollAt(100)).toEqual(rollAt(60));
});
it('distinguishes an unrecorded sample from a measured zero', () => {
  expect(sampleAt(9, true)).toBeNull();
  expect(sampleAt(9, false)).toBe(0);
  expect(sampleAt(11, true)).toBe(0);
});
it('limits the monitor travel at the edges of each stick', () => {
  expect([0, 10, 50, 90, 120].map((x) => stickPosition(x, 100))).toEqual([
    -100, -100, 0, 100, 100,
  ]);
});

it('keeps six positive frame times over the same 100 ms window', () => {
  for (let delay = 0; delay <= 25; delay++) {
    const ticks = frameTimes(delay);
    expect(ticks).toHaveLength(7);
    expect(ticks[6] - ticks[0]).toBe(100);
    expect(ticks[3] - ticks[2]).toBeCloseTo(100 / 6 + delay);
    expect(ticks.slice(1).every((t, i) => t > ticks[i])).toBe(true);
  }
});
