import { lesson, term } from '../../chapter';
import { references } from './references';
export const channelsNotes = [
  lesson(
    'telemetry',
    ['Звідки пульт знає напругу?', 'How does the radio know the voltage?'],
    [
      'Телеметрія — дані, які система передає назад. Коли на пульті видно напругу, спочатку з’ясуй, що вимірює вибраний датчик. У самого пульта теж є акумулятор.',
      'Telemetry sends measurements from the quad back to your radio. When you see a voltage reading, check its source. You may be looking at the radio’s own battery voltage.',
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
      'A megahertz is 1,000 kilohertz. Converting the reading to kHz makes the number 1,000 times larger, but the time each cycle takes stays the same.',
    ],
    [
      'Перепиши 0,5 МГц як 500 кГц і 500 000 Гц. Один цикл триває 1/500 000 с, тобто 2 мікросекунди. На графіку тривалістю 10 мікросекунд поміститься п’ять циклів.',
      'The same frequency can be written as 0.5 MHz, 500 kHz or 500,000 Hz. Each cycle takes 2 microseconds, so you’ll see five complete cycles in 10 microseconds.',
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
      'Where two waves overlap, add their values at each instant, keeping the plus and minus signs. Phase tells you where a wave is in its cycle. Two waves can have the same frequency but different phases.',
    ],
    [
      'У вправі дві синусоїди мають однакову амплітуду. Зсунь другу на пів циклу. Додатне значення першої врівноважить від’ємне другої. Повне взаємне гасіння тут можливе завдяки рівності амплітуд.',
      'The two sine waves have the same frequency and amplitude. Shift one by half a cycle. Each peak now lines up with a trough of the other wave, so the two cancel completely.',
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
      'Voltage is the difference in electric potential between two points. To find the power a device draws at any instant, multiply the voltage across it by the current through it at that instant.',
    ],
    [
      'Два умовні споживачі працюють від 5 В. Один бере 0,2 А, другий 0,5 А. Отримуємо 1 Вт і 2,5 Вт відповідно. Запис «5 В» без струму не дозволив би їх порівняти.',
      'Two devices run on 5 V. One draws 0.2 A and the other draws 0.5 A, so they use 1 W and 2.5 W respectively. You need the current as well as the voltage to tell them apart.',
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
