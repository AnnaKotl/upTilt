import { describe, expect, it } from 'vitest';
import { heroTiming } from '../../src/data/hero-timing';
import { particles, trajectory } from '../../src/lib/season-particles';

describe.each(['autumn', 'winter', 'spring', 'summer'] as const)(
  '%s floor',
  (season) => {
    const tracks = particles.map((piece) => trajectory(piece, season));
    it('starts every gust from the rendered rest pose and after the rotors start', () => {
      for (const [i, track] of tracks.entries()) {
        const p = particles[i];
        expect(track.sample(0)).toEqual({
          x: expect.closeTo(0),
          y: expect.closeTo(0),
          angle: p.angle,
          face: 0.47,
          opacity: 0.76 + 0.1 * p.y,
        });
        expect(track.delay).toBeGreaterThan(heroTiming.rotorStart * 1000);
      }
    });
    it('staggers pickup, flies out both sides and leaves two grounded remnants', () => {
      const delays = tracks.map((t) => t.delay);
      expect(Math.max(...delays) - Math.min(...delays)).toBeGreaterThan(600);
      const ends = tracks.map((t) => t.sample(1));
      expect(ends.filter((v) => v.opacity > 0.5)).toHaveLength(2);
      expect(ends.some((v) => v.x < -70 && v.opacity === 0)).toBe(true);
      expect(ends.some((v) => v.x > 40 && v.opacity === 0)).toBe(true);
      const done = tracks.map((t) => t.delay + t.duration);
      expect(Math.max(...done) - Math.min(...done)).toBeGreaterThan(1600);
    });
    it('keeps all intermediate poses finite and opacity bounded', () => {
      for (const track of tracks)
        for (let step = 0; step <= 32; step++) {
          const pose = track.sample(step / 32);
          expect(Object.values(pose).every(Number.isFinite)).toBe(true);
          expect(pose.opacity).toBeGreaterThanOrEqual(0);
          expect(pose.opacity).toBeLessThanOrEqual(1);
          expect(pose.face).toBeGreaterThan(0);
        }
    });
  },
);
