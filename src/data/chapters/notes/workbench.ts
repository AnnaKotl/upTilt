import { lesson, term } from '../../chapter';
import { references } from './references';
export const boardsNotes = [
  lesson(
    'nets',
    ['Чи з’єднані ці лінії?', 'Are these lines connected?'],
    [
      'На схемі одна електрична мережа може складатися з кількох відрізків з однаковою міткою в межах одного аркуша. На платі та сама мережа має фізичний маршрут між майданчиками.',
      'A schematic net can consist of separate lines with matching labels on the same sheet. On a PCB the same net has a physical path between pads.',
    ],
    [
      'Умовна схема внизу використовує крапку для вузла з’єднання. Просте перехрестя без крапки тут означає два незалежні шляхи. На чужому кресленні спочатку звір прийняті позначення.',
      'Here a dot marks a junction. A crossing without a dot represents independent paths. On a different drawing, check the symbol convention first.',
    ],
    { detail: { reference: references.circuit } },
  ),
  lesson(
    'via',
    ['Куди зникає доріжка?', 'Where did the trace go?'],
    [
      'Перехідний отвір має провідне покриття й з’єднує шари плати. На вигляді згори видно тільки частину маршруту. Кріпильний отвір може взагалі не мати електричного призначення.',
      'A plated via connects layers of a board. A top view shows only part of the route. A mounting hole may have no electrical role at all.',
    ],
    [
      'У переглядачі плати вибери одну мережу й перемкни видимість мідних шарів. Якщо продовження підсвічується зі звороту, змінився шар. Самої фотографії одного боку для такого висновку часто замало.',
      'In a board viewer highlight one net and switch copper layers. A highlighted continuation on the back means the layer changed. A single photograph often cannot settle this.',
    ],
    { detail: { reference: references.board } },
  ),
];
export const jointsNotes = [
  lesson(
    'bridge',
    ['Припій між контактами', 'Solder between pads'],
    [
      'Якщо припій з’єднує сусідні майданчики, спочатку з’ясуй, чи мають вони спільну мережу. Небажане з’єднання двох різних мереж називають містком. На деяких платах є навмисні перемички.',
      'When solder joins adjacent pads, establish whether they belong to the same net. An unwanted connection between separate nets is a bridge. Some boards include intentional solder jumpers.',
    ],
    [
      'На фото навчальної плати обведи обидва майданчики й знайди їх на схемі. Якщо призначення невідоме або є підозра на замикання, залиш плату знеструмленою до перевірки.',
      'Circle both pads on a sample photograph and locate them in the schematic. If their purpose is unknown or a short is suspected, keep the board disconnected pending review.',
    ],
    { detail: { reference: references.board } },
  ),
  lesson(
    'pin-one',
    ['З якого боку рахувати контакти?', 'Which end is pin one?'],
    [
      'На кресленні роз’єму спочатку знайди позначення першого контакту й напрям погляду. Вигляд зі сторони проводів і вигляд зі сторони стикування дзеркальні, якщо верх роз’єму лишився зверху.',
      'Locate pin one and the viewing direction on a connector drawing. The wire side and mating face are mirror views when the connector stays upright.',
    ],
    [
      'Намалюй ряд 1–2–3–4 на прозорому аркуші й подивись із другого боку. Перший контакт тепер справа. На реальній схемі звір нумерацію й форму ключа за документацією роз’єму.',
      'Write 1–2–3–4 on a transparent sheet and look from behind. Pin one is now on the right. Check numbering and key shape in the connector’s drawing.',
    ],
    { detail: { reference: references.circuit } },
  ),
];
export const extraTerms = [
  term(
    'net',
    'nets',
    ['Електрична мережа', 'Net'],
    [
      'Група електрично сполучених точок на схемі.',
      'A group of electrically connected points in a schematic.',
    ],
  ),
  term(
    'via',
    'via',
    ['Перехідний отвір', 'Via'],
    [
      'Провідне з’єднання між шарами плати.',
      'A conductive connection between board layers.',
    ],
  ),
];
