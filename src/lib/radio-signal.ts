// Both the diagram and its interactive overlay use a 760 by 328 viewBox.
export function radioSignal(video: boolean, environment: string) {
  const start = video ? 154 : 117;
  const hill = environment === 'hill';
  const walls =
    environment === 'two' ? [310, 430] : environment === 'wall' ? [366] : [];
  const direct = `M${start} 144L607 73`;
  const path = hill ? `M${start} 144L419 76L607 73` : direct;
  const waveOrigin = video
    ? 'translate(607 73) scale(-1 1)'
    : 'translate(117 144)';
  const x = video ? 234 : 488;
  const y = hill
    ? video
      ? 123.5
      : 75
    : 144 - (71 * (x - start)) / (607 - start);
  const angle = hill ? (video ? 166 : -1) : video ? 171 : -8;
  const arrow = `translate(${x} ${y}) rotate(${angle})`;
  return {
    video,
    environment,
    start,
    hill,
    walls,
    direct,
    path,
    waveOrigin,
    arrow,
  };
}

export type RadioSignal = ReturnType<typeof radioSignal>;

export function signalAreas(signal: RadioSignal) {
  const { video, hill, direct, path, waveOrigin, walls } = signal;
  const ground = 'M25 181Q155 154 260 207L490 207Q650 98 735 131V312H25Z';
  const ridge =
    'M260 215Q315 174 353 112T421 69Q463 70 493 164L540 217V286H260Z';
  return [
    { id: 'ground', d: ground },
    ...(hill
      ? ([
          { id: 'hill', d: ridge },
          { id: 'shadow', d: direct, line: true },
        ] as const)
      : []),
    {
      id: 'waves',
      d: 'M33 -39L116 -129A174 174 0 0 1 116 129L33 39A51 51 0 0 0 33 -39Z',
      transform: waveOrigin,
    },
    {
      id: hill ? 'diffraction' : video ? 'video' : 'commands',
      d: path,
      line: true,
    },
    ...walls.map((x, i) => ({
      id:
        i === (video ? 0 : 1) && walls.length === 2
          ? ('second' as const)
          : ('wall' as const),
      d: `M${x - 6} 55h47v187h-47Z`,
    })),
  ] as const;
}
