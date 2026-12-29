// Thrust and its projections are expressed in units of the aircraft's weight.
export function thrustAt(degrees: number, compensate: boolean) {
  const angle = (degrees * Math.PI) / 180;
  const thrust = compensate ? 1 / Math.cos(angle) : 1;
  return {
    thrust,
    up: thrust * Math.cos(angle),
    across: thrust * Math.sin(angle),
  };
}

export function nominalPack(cells: number, capacity = 500) {
  const volts = 3.7 * cells;
  return { volts, capacity, energy: (volts * capacity) / 1000 };
}

// A short roll command, a return to centre, then a hold. Illustrative angles only.
export function rollAt(t: number) {
  const stick = Math.max(0, Math.min(t / 15, 1, (60 - t) / 15));
  const ramp = Math.min(15, t);
  const decay = Math.max(0, Math.min(15, t - 45));
  const area =
    ramp ** 2 / 30 +
    Math.min(30, Math.max(t - 15, 0)) +
    decay -
    decay ** 2 / 30;
  return { stick, level: stick * 22, acro: (area * 32) / 45 };
}

export const samples = [
  0,
  0,
  15,
  30,
  50,
  65,
  67,
  55,
  null,
  null,
  null,
  0,
  0,
  -20,
  -55,
  -72,
  -60,
  -45,
  -20,
  0,
  0,
];
export function sampleAt(second: number, gap: boolean) {
  return gap ? samples[second] : (samples[second] ?? 0);
}

export function stickPosition(offset: number, size: number) {
  return Math.round(Math.max(-100, Math.min(100, (offset / size - 0.5) * 250)));
}

// Add the delay to frame three and share it equally across the last three.
export function frameTimes(delay: number) {
  return [
    0,
    100 / 6,
    200 / 6,
    50 + delay,
    400 / 6 + (2 * delay) / 3,
    500 / 6 + delay / 3,
    100,
  ];
}
