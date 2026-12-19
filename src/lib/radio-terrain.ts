// Paint two alpha masks once. CSS supplies the seasonal colour and crossfade.
export function terrainMask(raised: boolean) {
  const canvas = document.createElement('canvas');
  const c = canvas.getContext('2d');
  if (!c) return 'none';
  canvas.width = 1520;
  canvas.height = 656;
  c.scale(2, 2);
  const peak = (x: number, mid: number, width: number) =>
    Math.exp(-Math.pow((x - mid) / width, 2));
  function y(x: number, z: number) {
    const back = 1 - z;
    const ridge =
      54 * peak(x, 32 + z * 98, 99) +
      79 * peak(x, 690 - z * 53, 111) +
      25 * peak(x, 457 + 56 * z, 73);
    const rolling =
      16 * Math.cos(x * 0.014 + z * 5) +
      9 * Math.sin(x * 0.031 - z * 7) +
      3 * Math.sin(x * 0.061 + z * 13);
    const hill = raised
      ? 157 * peak(x, 393 + z * 32, 103) * peak(z, 0.29, 0.28)
      : 0;
    return 219 + 131 * z - ridge * (1 - 0.31 * z) + rolling - hill - 16 * back;
  }
  for (let row = 0; row <= 52; row++) {
    const z = row / 52;
    c.beginPath();
    for (let x = 0; x <= 760; x += 2) c.lineTo(x, y(x, z));
    c.lineTo(760, 348);
    c.lineTo(0, 348);
    c.closePath();
    c.globalAlpha = 1;
    c.globalCompositeOperation = 'destination-out';
    c.fill();
    c.globalCompositeOperation = 'source-over';
    c.lineWidth = row % 8 === 0 ? 1.25 : 0.68;
    c.globalAlpha = 0.2 + 0.65 * Math.sin(z * Math.PI) ** 2;
    c.stroke();
    c.globalAlpha = 0.34;
    c.lineWidth = 0.62;
    c.beginPath();
    for (let i = -20; i <= 96; i++) {
      const at = (depth: number) =>
        380 +
        (i * 10 - 380) * (0.84 + depth * 0.47) +
        Math.sin(depth * 5 + i * 0.07) * 12;
      c.moveTo(at(z), y(at(z), z));
      const next = z + 1 / 52;
      c.lineTo(at(next), y(at(next), next) + 0.5);
    }
    c.stroke();
  }

  return 'url(' + canvas.toDataURL() + ')';
}
