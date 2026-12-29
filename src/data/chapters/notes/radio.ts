import { lesson, term } from '../../chapter';
import { references } from './references';
export const channelsNotes = [
  lesson(
    'telemetry',
    ['Звідки пульт знає напругу?', 'How does the radio know the voltage?'],
    [
      'Телеметрія — дані, які система передає назад. Коли на пульті видно напругу, спочатку з’ясуй, що вимірює вибраний датчик. У самого пульта теж є акумулятор.',
      'Telemetry carries measurements back from a system. If you see voltage on a radio, check which sensor supplied it. The transmitter has a battery of its own.',
    ],
    [
      'Уяви два підписи — «батарея пульта» і «батарея моделі». Однакові одиниці не роблять їх взаємозамінними. У записі збережи й назву джерела, й час останнього оновлення.',
      'Imagine two labels, “radio battery” and “model battery”. Both readings use volts. Keep the source and the time of the last update alongside each number.',
    ],
    { detail: { reference: references.osd } },
  ),
];
export const frequencyNotes = [
  lesson(
    'scale',
    ['Частота в різних одиницях', 'Changing frequency units'],
    [
      'Коли переходиш від мегагерців до кілогерців, одиниця стає меншою. Для того самого коливання число збільшується в тисячу разів. Період при цьому зберігається.',
      'Moving from megahertz to kilohertz makes the unit smaller. For the same oscillation the number grows by a factor of a thousand. The period stays the same.',
    ],
    [
      'Перепиши 0,5 МГц як 500 кГц і 500 000 Гц. Один цикл триває 1/500 000 с, тобто 2 мікросекунди. На графіку тривалістю 10 мікросекунд поміститься п’ять циклів.',
      'Write 0.5 MHz as 500 kHz and 500,000 Hz. A cycle lasts 1/500,000 s, or 2 microseconds. Five cycles fit into a 10 microsecond plot.',
    ],
    { detail: { reference: references.waves } },
  ),
];
export const reflectionNotes = [
  lesson(
    'phase',
    ['Коли дві хвилі накладаються', 'When two waves overlap'],
    [
      'Якщо в одній точці зустрічаються два коливання, їхні миттєві значення додаються з урахуванням знака. Положення всередині циклу називають фазою. Однакова частота ще не означає однакову фазу.',
      'When two oscillations meet, their instantaneous values add with their signs intact. Phase describes the position within a cycle. Equal frequency does not imply equal phase.',
    ],
    [
      'У вправі дві синусоїди мають однакову амплітуду. Зсунь другу на пів циклу. Додатне значення першої врівноважить від’ємне другої. Повне взаємне гасіння тут можливе завдяки рівності амплітуд.',
      'The two sample sine waves have equal amplitude. Shift the second by half a cycle. A positive value in one balances a negative value in the other. Equal amplitudes make complete cancellation possible here.',
    ],
    { detail: { reference: references.waves } },
  ),
];
export const electricityNotes = [
  lesson(
    'watts',
    ['Чим ват відрізняється від вольта', 'Watts and volts'],
    [
      'Напруга описує різницю потенціалів. Для потужності в колі постійного струму помнож напругу на струм у цей самий момент. Однакова напруга ще не каже, скільки енергії за секунду споживає пристрій.',
      'Voltage describes a potential difference. For power in a DC circuit multiply voltage by current at the same instant. Voltage alone cannot tell you how much energy the device uses each second.',
    ],
    [
      'Два умовні споживачі працюють від 5 В. Один бере 0,2 А, другий 0,5 А. Отримуємо 1 Вт і 2,5 Вт відповідно. Запис «5 В» без струму не дозволив би їх порівняти.',
      'Two example loads run on 5 V. One draws 0.2 A and the other 0.5 A. They use 1 W and 2.5 W respectively. A “5 V” label alone could not distinguish them.',
    ],
    { detail: { reference: references.electric } },
  ),
];
export const extraTerms = [
  term(
    'telemetry',
    'telemetry',
    ['Телеметрія', 'Telemetry'],
    [
      'Вимірювання, передані від пристрою для віддаленого спостереження.',
      'Measurements sent from a device for remote observation.',
    ],
  ),
  term(
    'phase',
    'phase',
    ['Фаза', 'Phase'],
    [
      'Положення коливання в межах циклу відносно обраного початку.',
      'Position within a cycle relative to a chosen origin.',
    ],
  ),
];
