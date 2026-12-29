import { lesson, term } from '../../chapter';
import { references } from './references';
export const videoPathNotes = [
  lesson(
    'recordings',
    ['Де записано відео?', 'Where was the video recorded?'],
    [
      'Запис з окулярів DVR фіксує картинку на стороні приймача. Окрема бортова камера, якщо вона є, зберігає власний кадр. Набір показників, роздільність і пропуски в цих файлах можуть відрізнятися.',
      'Goggle DVR records the picture on the receiving side. A separate onboard camera, if present, stores its own view. Overlays, resolution and missing frames can differ between these files.',
    ],
    [
      'Знайди спільну подію в обох записах, наприклад перетин воріт. Якщо в одному файлі є пауза, а в іншому рух плавний, познач, у якому саме записі помітна різниця. Причину ще треба перевірити.',
      'Find a common event such as passing a gate. If one file pauses while the other stays smooth, note which recording shows the difference. The cause still needs investigation.',
    ],
    { detail: { reference: references.goggles } },
  ),
  lesson(
    'aspect',
    ['Чому коло стало овалом?', 'Why did a circle become an oval?'],
    [
      'Формат кадру — співвідношення ширини й висоти. Якщо заповнити широкий екран вузьким кадром, є три поширені варіанти. Можна зберегти поля, обрізати частину зображення або розтягнути його.',
      'Aspect ratio compares width to height. A narrower image can fit a wide display with side bars, fill it by cropping or stretch to its edges.',
    ],
    [
      'На тестовому кадрі знайди коло й мітки біля країв. Обрізання зберігає форму кола, але частина міток зникає. Розтягування лишає мітки й змінює форму. Так можна розпізнати причину ще до заміни камери.',
      'Find the circle and edge marks. Cropping preserves the circle but loses some marks. Stretching keeps the marks and distorts the circle. This gives you a display check before considering a different camera.',
    ],
    { detail: { reference: references.picture } },
  ),
];
export const osdNotes = [
  lesson(
    'units',
    ['Які саме вольти видно?', 'Which voltage is displayed?'],
    [
      'В OSD можуть бути окремі поля для напруги всього пакета та середньої напруги комірки. Літера V однакова. Уточни назву поля в налаштуваннях і кількість комірок, яку система використовує для розрахунку.',
      'OSD may show separate fields for pack voltage and average cell voltage. Both use V. Check the field name and the cell count used for the calculation.',
    ],
    [
      'Якщо напруга 2S становить 7,6 В, середнє дорівнює 3,8 В. Ця цифра не розкриває напруги слабшої комірки. Зістав поля на одному кадрі, щоб виключити зміну навантаження.',
      'A 2S pack at 7.6 V averages 3.8 V per cell. That average cannot reveal the weaker cell’s voltage. Compare fields in the same frame to avoid changes in load.',
    ],
    { detail: { reference: references.osd } },
  ),
  lesson(
    'layout',
    ['Як читати кути кадру', 'Scanning the edges'],
    [
      'У прев’ю OSD знайди одиниці вимірювання й підписи. Таймер показує час, V позначає напругу, mAh у полі споживання — накопичену витрату заряду. Розташування цих полів залежить від профілю.',
      'Look for labels and units in the OSD preview. A timer shows time, V marks voltage and mAh in the consumption field tracks charge used. The layout depends on the profile.',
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
