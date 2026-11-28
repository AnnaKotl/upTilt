import * as T from 'three';

// Canvas-drawn textures for the scene: a soft falloff, the downwash beam, the
// ground patches under it, and the rotor sweep.

export function fadeTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 96;
  const ctx = canvas.getContext('2d')!;
  const g = ctx.createRadialGradient(48, 48, 1, 48, 48, 47);
  g.addColorStop(0, 'rgba(255,255,255,1)');
  g.addColorStop(0.38, 'rgba(255,255,255,.55)');
  g.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 96, 96);
  return new T.CanvasTexture(canvas);
}
// Four softened contact patches preserve the footprint as the craft lifts.
export function beamTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 96;
  canvas.height = 128;
  const ctx = canvas.getContext('2d')!;
  for (let row = 0; row < canvas.height; row++) {
    const t = row / canvas.height;
    const radius = 5 + 42 * t;
    const intensity = Math.min(1, t * 20) * Math.pow(1 - t, 1.6);
    const fade = ctx.createLinearGradient(48 - radius, 0, 48 + radius, 0);
    for (const [offset, opacity] of [
      [0, 0],
      [0.22, 0.16],
      [0.5, 0.63],
      [0.78, 0.16],
      [1, 0],
    ])
      fade.addColorStop(
        offset,
        'rgba(255,255,255,' + opacity * intensity + ')',
      );
    ctx.fillStyle = fade;
    ctx.fillRect(0, row, 96, 1);
  }
  return new T.CanvasTexture(canvas);
}
export function groundTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 192;
  canvas.height = 96;
  const ctx = canvas.getContext('2d')!;
  const patches = [
    [53, 42, 40],
    [119, 29, 32],
    [76, 67, 35],
    [145, 55, 37],
    [97, 49, 42],
  ];
  for (const [x, y, r] of patches) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(1, 0.56);
    const g = ctx.createRadialGradient(0, 0, 0, 0, 0, r);
    g.addColorStop(0, 'rgba(255,255,255,.77)');
    g.addColorStop(0.46, 'rgba(255,255,255,.40)');
    g.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = g;
    ctx.fillRect(-r, -r, r * 2, r * 2);
    ctx.restore();
  }
  return new T.CanvasTexture(canvas);
}
export function rotorExposure() {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 128;
  const ctx = canvas.getContext('2d')!;
  ctx.translate(64, 64);
  // Integrated exposure around the full sweep avoids backwards/stationary
  // blades when the display samples a fast rotor at nearly the same angle.
  const sweep = ctx.createRadialGradient(0, 0, 4, 0, 0, 62);
  for (const [stop, alpha] of [
    [0, 0],
    [0.16, 0.075],
    [0.57, 0.24],
    [0.87, 0.34],
    [0.96, 0.265],
    [1, 0],
  ]) {
    sweep.addColorStop(stop, `rgba(216,232,237,${alpha})`);
  }
  ctx.fillStyle = sweep;
  ctx.fillRect(-64, -64, 128, 128);
  return new T.CanvasTexture(canvas);
}
