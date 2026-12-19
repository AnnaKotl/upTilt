import { expect, it } from 'vitest';
import { gateApproach, gateParked } from '../../src/data/flight-path';
import { lapSegments, laps, sampleLap } from '../../src/data/gate-replays';
import {
  lapVelocity,
  measureApproach,
  measurePath,
  nearestStation,
} from '../../src/lib/gate-measurements';

it('uses all three components and reports both paths in ring diameters', () => {
  expect(measurePath([1, 1, 0], [1, 7, 8], 20, 2)).toEqual({
    displacement: [0, 3, 4],
    distance: 5,
    directness: 0.5,
  });
  expect(measureApproach(gateApproach, 16).directness).toBe(0);
  for (const width of [10, 16, 24]) {
    const result = measureApproach(gateParked, width);
    expect(result.directness).toBeGreaterThan(0);
    expect(result.directness).toBeLessThanOrEqual(1);
  }
});

it('keeps the sampled track and editable readout in sync at launch, crossing and landing', () => {
  for (const index of laps.keys()) {
    const bend = [0.3, -0.1] as const;
    const track = sampleLap(index, 16, bend);
    expect(track).toHaveLength(lapSegments + 1);
    for (const step of [0, lapSegments / 2, lapSegments]) {
      const current = track[step];
      const velocity = lapVelocity(index, current.fraction, 16, bend);
      expect(Number.isFinite(velocity.speed)).toBe(true);
      expect(velocity.speed).toBeGreaterThanOrEqual(Math.abs(velocity.y));
      expect(
        measurePath(track[0].point, current.point, current.length).directness,
      ).toBeLessThanOrEqual(1);
    }
  }
});

it('retains the selected track at a crossing and ignores distant pointer events', () => {
  const tracks = [
    [
      { x: 0, y: 0 },
      { x: 100, y: 100 },
    ],
    [
      { x: 100, y: 0 },
      { x: 0, y: 100 },
    ],
  ];
  expect(nearestStation(tracks, 50, 50, 1, 0).lap).toBe(1);
  expect(nearestStation(tracks, 90, 90, 1, 0)).toEqual({ lap: 0, station: 1 });
  expect(nearestStation(tracks, 200, 200, 1, 0)).toEqual({
    lap: 1,
    station: 0,
  });
});
