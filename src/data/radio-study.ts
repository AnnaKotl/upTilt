import type { Bilingual } from './chapter';

export const radioTerms = [
  {
    id: 'TX',
    name: ['Передавач', 'Transmitter'],
    definition: [
      'Перетворює команди пілота на радіосигнал і передає його з пульта на коптер.',
      'Converts the pilot’s commands into a radio signal and sends it to the quad.',
    ],
    lesson: 'channels',
  },
  {
    id: 'RX',
    name: ['Приймач', 'Receiver'],
    definition: [
      'Приймає сигнал пульта й передає команди польотному контролеру.',
      'Receives the radio signal and passes commands to the flight controller.',
    ],
    lesson: 'channels',
  },
  {
    id: 'VTX',
    name: ['Відеопередавач', 'Video transmitter'],
    definition: [
      'Передає відео з камери коптера до відеоприймача.',
      'Sends the video feed from the quad’s camera to the video receiver.',
    ],
    lesson: 'channels',
  },
  {
    id: 'VRX',
    name: ['Відеоприймач', 'Video receiver'],
    definition: [
      'Приймає відеосигнал із коптера для показу в окулярах або на моніторі.',
      'Receives the video signal from the quad so you can watch the feed in your goggles or on a monitor.',
    ],
    lesson: 'channels',
  },
  {
    id: 'Hz',
    name: ['Герц', 'Hertz'],
    definition: [
      'Одиниця частоти. Одне повне коливання за секунду відповідає 1 Гц.',
      'The unit of frequency. One complete cycle per second is one hertz.',
    ],
    lesson: 'frequency',
  },
] as const satisfies readonly {
  id: string;
  name: Bilingual;
  definition: Bilingual;
  lesson: string;
}[];

export const environments = [
  {
    id: 'clear',
    name: ['Без перешкод', 'Clear path'],
    note: [
      'Між антенами відкритий простір. На прийом також впливають відстань, частота й орієнтація антен.',
      'The path is clear. Distance, frequency and antenna orientation also affect reception.',
    ],
  },
  {
    id: 'hill',
    name: ['Пагорб', 'Hill'],
    note: [
      'Пагорб перекриває пряму видимість. Частина хвилі огинає гребінь через дифракцію. Прийом може погіршитися.',
      'The hill blocks the line of sight. Some energy diffracts over the ridge. Reception may suffer.',
    ],
  },
  {
    id: 'wall',
    name: ['Бетонна стіна', 'Concrete wall'],
    note: [
      'Бетон послаблює хвилю, що проходить крізь стіну. Втрати залежать від частоти, товщини й армування.',
      'Concrete weakens the signal passing through the wall. How much it weakens depends on the frequency, the thickness of the wall and the reinforcement inside it.',
    ],
  },
  {
    id: 'two',
    name: ['Дві стіни', 'Two walls'],
    note: [
      'За другою стіною прямий сигнал ще слабший. До приймача можуть також дійти відбиті хвилі.',
      'The second wall weakens the direct signal further. Reflected waves may also reach the receiver.',
    ],
  },
] as const;

export const radioSources = {
  waves: {
    label: 'NASA Science',
    url: 'https://science.nasa.gov/ems/02_anatomy/',
  },
  concrete: {
    label: 'NIST',
    url: 'https://www.nist.gov/publications/electromagnetic-signal-attenuation-construction-materials',
  },
  hill: {
    label: 'ITU-R P.526',
    url: 'https://www.itu.int/dms_pubrec/itu-r/rec/p/R-REC-P.526-16-202511-I%21%21PDF-E.pdf',
  },
  terminology: {
    label: 'Victory Drones',
    url: 'https://fpv-manuals.victory-drones.com/docs/Introduction_to_FPV/FPV_Dictionary_Acronyms_and_Technical_Terms_Explained/',
  },
  antennas: {
    label: 'Antenna Theory',
    url: 'https://www.antenna-theory.com/basics/radpattern.php',
  },
  reflection: {
    label: 'ITU-R P.1238',
    url: 'https://www.itu.int/dms_pubrec/itu-r/rec/p/R-REC-P.1238-0-199705-S%21%21PDF-E.pdf',
  },
  electricity: {
    label: 'OpenStax',
    url: 'https://openstax.org/books/college-physics-2e/pages/20-section-summary',
  },
};

export const signalNotes = {
  ground: {
    title: ['Рельєф', 'Terrain'],
    body: [
      'Навіть коли між антенами нічого немає, від землі може відбитися частина хвилі.',
      'Even with a clear path between antennas, some of the wave can reflect off the ground.',
    ],
    lesson: 'waves/reflection',
  },
  waves: {
    title: ['Радіохвиля', 'Radio wave'],
    body: [
      'Дуги показують, яка антена зараз передає сигнал. Відстань між дугами подано без дотримання масштабу.',
      'The arcs show which antenna is transmitting. The spacing between them is not to scale.',
    ],
    lesson: 'waves',
  },
  commands: {
    title: ['Команди пілота', 'Pilot commands'],
    body: [
      'Пунктир з’єднує антени. Стрілка показує, куди йдуть команди від пульта.',
      'The dashed line connects the antennas. The arrow shows the direction of the control signal.',
    ],
    lesson: 'channels',
  },
  video: {
    title: ['Відеосигнал', 'Video signal'],
    body: [
      'Тепер передає коптер. Стрілка вказує на окуляри, які приймають відео.',
      'Now the quad is transmitting video. The arrow points towards the goggles.',
    ],
    lesson: 'channels',
  },
  hill: {
    title: ['Пагорб', 'Hill'],
    body: [
      'Гребінь закриває пряму видимість між антенами. За ним сигнал зазвичай слабший.',
      'The ridge blocks the line of sight between antennas. The signal is usually weaker behind it.',
    ],
    lesson: 'surroundings',
  },
  shadow: {
    title: ['Пряма видимість', 'Line of sight'],
    body: [
      'Тонкий пунктир перетинає пагорб. Це пряма між антенами, яку перекрив рельєф.',
      'The faint line marks the straight path between the antennas, blocked by the hill.',
    ],
    lesson: 'surroundings',
  },
  diffraction: {
    title: ['Дифракція', 'Diffraction'],
    body: [
      'Частина хвилі огинає гребінь. Так сигнал потрапляє за пагорб.',
      'Part of the wave bends around the ridge. The angled line shows how the signal can reach the far side.',
    ],
    lesson: 'waves',
  },
  wall: {
    title: ['Бетонна стіна', 'Concrete wall'],
    body: [
      'Бетон частково відбиває й поглинає хвилю. Після стіни пунктир блідіший.',
      'Concrete reflects and absorbs some of the wave. The dashes fade beyond the wall.',
    ],
    lesson: 'waves/reflection',
  },
  second: {
    title: ['Друга стіна', 'Second wall'],
    body: [
      'Хвиля вже ослабла на першій стіні. Друга затримує ще частину енергії.',
      'The wave has already weakened. Only part of its remaining energy passes through this wall.',
    ],
    lesson: 'waves/reflection',
  },
} as const;

const radioReferences: Record<string, { label: string; url: string }[]> = {
  intro: [
    radioSources.waves,
    radioSources.concrete,
    radioSources.hill,
    radioSources.terminology,
  ],
  surroundings: [radioSources.concrete, radioSources.hill],
  channels: [radioSources.terminology],
  reflection: [radioSources.concrete, radioSources.reflection],
  antennas: [radioSources.antennas],
  electricity: [radioSources.electricity],
};

export function radioReferencesFor(
  id: string,
  reference?: { label: string; url: string },
) {
  return radioReferences[id] ?? [reference ?? radioSources.waves];
}
