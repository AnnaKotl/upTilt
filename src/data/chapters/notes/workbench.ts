import { lesson, term } from '../../chapter';
import { references } from './references';
export const boardsNotes = [
  lesson(
    'nets',
    ['Чи з’єднані ці лінії?', 'Are these lines connected?'],
    [
      'На одному аркуші схеми лінії з однаковою міткою можуть належати до однієї електричної мережі (net), навіть якщо вони не перетинаються. На платі ці точки сполучені провідниками.',
      'On a schematic, two lines with the same net label on the same sheet can be electrically connected even if the lines don’t meet. On the board, copper connects the corresponding pads.',
    ],
    [
      'На цій схемі крапка позначає з’єднання. Лінії, які перетинаються без крапки, тут не з’єднані. На іншій схемі спершу перевір умовні позначення.',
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
      'Highlight a net in a PCB viewer and switch between copper layers. If the highlighted trace continues on the back, you’ve found where it changes layers. A photo of just one side rarely shows the whole route.',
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
      'If solder joins two pads, check the schematic first. An unintended connection between different nets is a solder bridge. A solder jumper, by contrast, is a deliberate connection provided for in the design.',
    ],
    [
      'На фото навчальної плати обведи обидва майданчики й знайди їх на схемі. Якщо призначення невідоме або є підозра на замикання, залиш плату знеструмленою до перевірки.',
      'Mark both pads on a photo and locate them on the schematic. If you’re unsure what they do or suspect a short circuit, leave the board unpowered until it’s been checked.',
    ],
    { detail: { reference: references.board } },
  ),
  lesson(
    'pin-one',
    ['З якого боку рахувати контакти?', 'Which end is pin one?'],
    [
      'Знайди на кресленні роз’єму перший контакт і перевір, з якого боку показано роз’єм. Якщо не перевертати його догори дном, з боку проводів і з боку стикування контакти видно в дзеркальному порядку.',
      'Find pin 1 on the drawing and check which side of the connector you’re looking at. If you keep the same edge at the top, the wire side and the mating face are mirror images.',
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
      'A plated hole that connects copper layers on a circuit board.',
    ],
  ),
];
