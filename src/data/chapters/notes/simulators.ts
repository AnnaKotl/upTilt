import { lesson, term } from '../../chapter';
import { references } from './references';
export const firstLapsNotes = [
  lesson(
    'inputs',
    ['Перевірка перед стартом', 'Check the controls first'],
    [
      'У меню вводу гри пройди по одній осі за раз. Спершу посунь лівий стік тільки вгору, потім тільки вбік. Повтори з правим. Перевір назву, напрям і діапазон кожної смуги.',
      'On the game’s input screen, move one axis at a time. Move the left stick straight up, then sideways. Repeat on the right. Check each bar’s name, direction and range.',
    ],
    [
      'Якщо при русі вбік змінюються дві смуги, повтори рух повільно й порівняй із Channel Monitor. Відзнач, де вперше з’являється друга смуга. Так простіше відрізнити рух пальця від подвійного призначення.',
      'If two bars change during a sideways move, repeat slowly and compare the channel monitor. Note where the second bar first moves. This helps separate finger movement from a duplicate binding.',
    ],
    { detail: { reference: references.stick } },
  ),
  lesson(
    'pacing',
    ['Чому 60 FPS смикаються?', 'Why can 60 FPS stutter?'],
    [
      'FPS рахує кадри за час. Для плавності важливий також інтервал між сусідніми кадрами. За рівномірних 60 FPS це близько 16,7 мс. Середнє за секунду приховує окремі довгі паузи.',
      'FPS counts frames over time. Smoothness also depends on the interval between frames. A steady 60 FPS means roughly 16.7 ms per frame. A one-second average hides individual long gaps.',
    ],
    [
      'На двох стрічках однакова кількість оновлень за 100 мс. Знайди найбільший проміжок. Чим він довший, тим довше ти бачиш стару картинку. За цією стрічкою ще не визначиш затримку пульта.',
      'Both strips contain the same number of updates in 100 ms. Find the widest gap. It shows how long the old picture remains. The strip alone cannot tell you controller latency.',
    ],
    { detail: { reference: references.frames } },
  ),
];
export const flightModesNotes = [
  lesson(
    'release',
    ['Що означає центр стіка?', 'What does centre mean?'],
    [
      'У режимі Acro повернення стіка крену в центр задає нульову швидкість обертання. У режимі з вирівнюванням центр задає рівне положення по цій осі. За обох умов коптер може далі рухатися вбік.',
      'In Acro, centring roll requests zero rotation rate. In a self-levelling mode it requests a level attitude on that axis. In either case the quad can continue moving sideways.',
    ],
    [
      'У повторі зупинись на кадрі повернення стіка. Через пів секунди порівняй нахил горизонту й положення воріт окремо. Один орієнтир показує обертання, інший допомагає помітити зміщення.',
      'Pause a replay as the stick centres. Half a second later compare the slope of the horizon and the position of the gate separately. One shows rotation and the other helps reveal displacement.',
    ],
    { detail: { reference: references.acro } },
  ),
];
export const practiceNotes = [
  lesson(
    'consistency',
    ['Коли ускладнювати вправу', 'When to make it harder'],
    [
      'Перед серією обери одну ознаку чистої спроби. Наприклад, пройдено всі ворота за порядком без перезапуску. Окремо записуй завершені спроби й час кожної.',
      'Define a clean attempt before the set. For example, pass every gate in order without restarting. Record successful attempts and times separately.',
    ],
    [
      'Серія 24, 25, 26 секунд має розкид 2 секунди. Серія 20, 26, 30 — уже 10 секунд. Якщо мета сьогодні — повторюваність, перша серія вдаліша, хоча рекорд у другій.',
      'A set of 24, 25 and 26 seconds has a range of 2 seconds. For 20, 26 and 30 the range is 10 seconds. If the goal is consistency, the first set wins even though the fastest lap is in the second.',
    ],
    { detail: { reference: references.laps } },
  ),
];
export const extraTerms = [
  term(
    'FPS',
    'pacing',
    ['Частота кадрів', 'Frames per second'],
    [
      'Кількість кадрів за секунду. Не відображає розподіл пауз між ними.',
      'The number of frames per second. It hides the distribution of gaps between frames.',
    ],
    'FPS',
  ),
  term(
    'range',
    'consistency',
    ['Розкид часу', 'Time range'],
    [
      'Різниця між найповільнішим і найшвидшим колом у серії.',
      'Difference between the slowest and fastest lap of a set.',
    ],
  ),
];
