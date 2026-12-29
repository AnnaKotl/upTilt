import { lesson, term } from '../../chapter';
import { references } from './references';
export const videoPathNotes = [
  lesson(
    'recordings',
    ['Де записано відео?', 'Where was the video recorded?'],
    [
      'Відеореєстратор (DVR) в окулярах записує отримане відео. Окрема бортова камера може зберігати власний запис. У цих файлах можуть відрізнятися роздільна здатність, екранні показники й навіть те, які кадри пропущено.',
      'The DVR in your goggles records the video that reaches the receiver. A separate onboard camera can record its own view. The two files may differ in resolution, overlays and dropped frames.',
    ],
    [
      'Знайди спільну подію в обох записах, наприклад перетин воріт. Якщо в одному файлі є пауза, а в іншому рух плавний, познач, у якому саме записі помітна різниця. Причину ще треба перевірити.',
      'Find a moment both cameras captured, such as passing through a gate. If the picture freezes in only one file, note which one and when. You’ll need more evidence to explain the freeze.',
    ],
    { detail: { reference: references.goggles } },
  ),
  lesson(
    'aspect',
    ['Чому коло стало овалом?', 'Why did a circle become an oval?'],
    [
      'Формат кадру — співвідношення ширини й висоти. Якщо заповнити широкий екран вузьким кадром, є три поширені варіанти. Можна зберегти поля, обрізати частину зображення або розтягнути його.',
      'Aspect ratio is the ratio of image width to height. A wide screen can show a narrower picture with bars on either side, crop the top and bottom to fill the screen, or stretch it sideways.',
    ],
    [
      'На тестовому кадрі знайди коло й мітки біля країв. Обрізання зберігає форму кола, але частина міток зникає. Розтягування лишає мітки й змінює форму. Так можна розпізнати причину ще до заміни камери.',
      'Look at the circle and the marks near the edges. Cropping removes some marks but keeps the circle round. Stretching keeps the marks but turns the circle into an oval. Check the display mode before swapping cameras.',
    ],
    { detail: { reference: references.picture } },
  ),
];
export const osdNotes = [
  lesson(
    'units',
    ['Напруга батареї чи комірки?', 'Pack voltage or cell voltage?'],
    [
      'В OSD можуть бути окремі поля для напруги всієї батареї та середньої напруги комірки. Обидва значення показано у вольтах (V). Перевір назву поля й кількість послідовно з’єднаних комірок, яку система використовує в розрахунку.',
      'The OSD can show both pack voltage and average cell voltage. Both use volts (V). Check the field name and how many cells in series the system assumes when it calculates the average.',
    ],
    [
      'Якщо напруга 2S становить 7,6 В, середнє дорівнює 3,8 В. Ця цифра не розкриває напруги слабшої комірки. Зістав поля на одному кадрі, щоб виключити зміну навантаження.',
      'A 2S pack at 7.6 V averages 3.8 V per cell. That average cannot reveal the weaker cell’s voltage. Compare fields in the same frame to avoid changes in load.',
    ],
    { detail: { reference: references.osd } },
  ),
  lesson(
    'layout',
    ['Як читати кути кадру', 'Reading the edges of the display'],
    [
      'У прев’ю OSD знайди одиниці вимірювання й підписи. Таймер показує час, V позначає напругу, mAh у полі споживання — накопичену витрату заряду. Розташування цих полів залежить від профілю.',
      'Check the labels and units in the OSD preview. The timer tracks elapsed time, V indicates voltage, and mAh in the consumption field shows how much charge you’ve used. The selected profile determines where these readings appear.',
    ],
    [
      'На паузі спробуй відшукати таймер, а потім найближчі ворота. Якщо цифри накладаються на контур воріт, познач це на скриншоті. Звір краї прев’ю з тим, що справді видно в окулярах.',
      'Pause and find the timer, then the nearest gate. If digits cover its outline, mark the overlap on a screenshot. Compare the preview edges with the actual view in the goggles.',
    ],
    { detail: { reference: references.osd } },
  ),
];
export const extraTerms = [
  term(
    'aspect',
    'aspect',
    ['Формат кадру', 'Aspect ratio'],
    [
      'Відношення ширини зображення до його висоти.',
      'An image’s width relative to its height.',
    ],
  ),
];
