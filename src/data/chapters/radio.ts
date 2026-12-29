import {
  channelsNotes,
  frequencyNotes,
  reflectionNotes,
  electricityNotes,
  extraTerms,
} from './notes/radio';
import { lesson, type ChapterContent } from '../chapter';
import { radioTerms, radioReferencesFor } from '../radio-study';

export const radio: ChapterContent = {
  intro: [
    'Пульт передає коптеру команди, а коптер надсилає відео в окуляри. Як зміниться сигнал, якщо між пілотом і коптером з’явиться стіна?',
    'The controller sends commands to the drone. The drone sends video to the goggles. How does a wall between pilot and drone affect the signal?',
  ],
  first: 'frequency',
  bridge: {
    topic: 'video',
    label: [
      'Звідки беруться цифри в окулярах',
      'Where goggle readings come from',
    ],
  },
  referencesFor: radioReferencesFor,
  lessons: [
    lesson(
      'channels',
      ['Керування й відео', 'Control and video'],
      [
        'Пульт передає команди на коптер, а відеопередавач коптера надсилає зображення до окулярів.',
        'The controller sends commands to the drone. The drone’s video transmitter sends images to the goggles.',
      ],
      [
        'На тренуванні в залі зображення на мить розсипалось. Чи пропустив коптер команду? За самим відео цього визначити не можна. Потрібні окремі дані про канал керування.',
        'During indoor practice the picture broke up briefly. Did the drone miss a command? Video alone cannot tell us. We need separate evidence about the control link.',
      ],
      { children: channelsNotes },
    ),
    lesson(
      'waves',
      ['Радіохвилі', 'Radio waves'],
      [
        'Радіохвиля — це поширення змінного електричного й магнітного полів. У вакуумі радіохвилі рухаються зі швидкістю світла.',
        'A radio wave is a changing electric and magnetic field that travels through space. In a vacuum, radio waves move at the speed of light.',
      ],
      [
        'Коливання можна описати амплітудою, періодом і довжиною хвилі. Це три різні характеристики однієї хвилі.',
        'Amplitude, period and wavelength describe different properties of the same wave.',
      ],
      {
        children: [
          lesson(
            'frequency',
            ['Частота й період', 'Frequency and period'],
            [
              'Частота — кількість коливань за секунду. Період — час одного коливання. Що частіше повторюється цикл, то коротший його період.',
              'Frequency is the number of cycles per second. Period is the time taken by one cycle. Faster repetition means a shorter period.',
            ],
            [
              '1 кГц = 1 000 Гц, 1 МГц = 1 000 кГц, 1 ГГц = 1 000 МГц. Позначення к, М і Г лише змінюють масштаб одиниці.',
              '1 kHz = 1,000 Hz, 1 MHz = 1,000 kHz, and 1 GHz = 1,000 MHz. The prefixes change the scale of the same unit.',
            ],
            { children: frequencyNotes, publishedPath: 'frequency' },
          ),
          lesson(
            'wavelength',
            ['Довжина хвилі', 'Wavelength'],
            [
              'Довжина хвилі — відстань між двома сусідніми точками, що коливаються в однаковій фазі. Наприклад, між двома гребенями.',
              'Wavelength is the distance between adjacent points at the same phase, such as two neighbouring peaks.',
            ],
            [
              'У тому самому середовищі вища частота відповідає коротшій довжині хвилі. Їх пов’язує швидкість поширення: v = fλ.',
              'In the same medium, a higher frequency corresponds to a shorter wavelength. Wave speed relates the two through v = fλ.',
            ],
            {
              detail: {
                figure: 'wavelength',
                related: 'frequency',
                caption: [
                  'λ — відстань між двома сусідніми гребенями. У формулі v — швидкість поширення, f — частота.',
                  'λ is the distance between neighbouring crests. In the equation, v is propagation speed and f is frequency.',
                ],
                reference: {
                  label: 'NASA Science · Anatomy of an Electromagnetic Wave',
                  url: 'https://science.nasa.gov/ems/02_anatomy/',
                },
              },
            },
          ),
        ],
      },
    ),
    lesson(
      'antennas',
      ['Антени', 'Antennas'],
      [
        'Передавальна антена перетворює електричний сигнал у радіохвилю. Приймальна антена робить зворотне: хвиля створює в ній електричний сигнал.',
        'A transmitting antenna converts an electrical signal into a radio wave. A receiving antenna converts some of that wave’s energy back into an electrical signal.',
      ],
      [
        'Діаграма спрямованості показує, як випромінювання або чутливість змінюються залежно від напрямку.',
        'A radiation pattern shows how an antenna’s transmission or sensitivity varies with direction.',
      ],
    ),
    lesson(
      'surroundings',
      ['Середовище й сигнал', 'Environment and signal'],
      [
        'Відстань між пілотом і коптером однакова. Як зміниться сигнал, коли на його шляху з’явиться бетонна стіна?',
        'The distance from pilot to drone stays the same. How does a concrete wall affect the signal?',
      ],
      [
        'Частина енергії хвилі відбивається, частина поглинається матеріалом. Товщина стіни, арматура й частота впливають на те, скільки енергії проходить крізь стіну.',
        'Some wave energy reflects and some is absorbed. Wall thickness, reinforcement and frequency affect how much energy passes through.',
      ],
      {
        children: [
          lesson(
            'reflection',
            ['Відбиття й поглинання', 'Reflection and absorption'],
            [
              'На межі середовищ частина енергії хвилі може відбитися, а частина пройти далі або поглинутися. Співвідношення залежить від матеріалу й частоти.',
              'When a wave reaches a boundary, some energy can be reflected and some can pass through or be absorbed. The proportions depend on the material and frequency.',
            ],
            [
              'Якщо до приймача доходять кілька копій хвилі різними шляхами, їхні поля накладаються. Це явище називають багатопроменевим поширенням.',
              'When copies of a wave reach a receiver along different paths, their fields add together. This is called multipath propagation.',
            ],
            { children: reflectionNotes, publishedPath: 'waves/reflection' },
          ),
        ],
      },
    ),
    lesson(
      'electricity',
      ['Напруга, струм і опір', 'Voltage, current and resistance'],
      [
        'Напруга — різниця електричних потенціалів, виміряна у вольтах. Струм — швидкість перенесення електричного заряду, виміряна в амперах. Опір вимірюють в омах.',
        'Voltage is an electric potential difference, measured in volts. Current is the rate of flow of electric charge, measured in amperes. Resistance is measured in ohms.',
      ],
      [
        'Для омічного резистора U = I × R. Якщо опір становить 10 Ом, а напруга 5 В, через резистор тече 0,5 А.',
        'For an ohmic resistor, V = I × R. A 5 V potential difference across a 10 Ω resistor produces a current of 0.5 A.',
      ],
      { children: electricityNotes },
    ),
  ],
  terms: [
    ...radioTerms.map((item) => ({ ...item, code: item.id })),
    ...extraTerms,
  ],
};
