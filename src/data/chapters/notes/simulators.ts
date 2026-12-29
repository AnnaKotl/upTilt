import { lesson, term } from '../../chapter';
import { references } from './references';
export const firstLapsNotes = [
  lesson(
    'inputs',
    ['Перевірка перед стартом', 'Check the controls first'],
    [
      'У налаштуваннях керування симулятора перевір кожну вісь окремо. Спершу посунь лівий стік угору, потім убік. Повтори з правим. Перевір, який індикатор реагує, у який бік і наскільки він зміщується.',
      'On the game’s input screen, move one axis at a time. Move the left stick straight up, then sideways. Repeat on the right. Check each bar’s name, direction and range.',
    ],
    [
      'Якщо під час руху вбік реагують два індикатори, повтори рух повільно. Звір покази з Channel Monitor. Де вперше реагує другий канал — уже на пульті чи тільки в грі?',
      'If two bars move when you push the stick sideways, try again slowly. Do both bars move in Channel Monitor, or only in the simulator? You may have nudged the other axis or assigned the same input twice.',
    ],
    { detail: { reference: references.stick } },
  ),
  lesson(
    'pacing',
    [
      'Чому зображення смикається навіть за 60 FPS?',
      'Why can a simulator stutter at 60 FPS?',
    ],
    [
      'FPS показує кількість кадрів за секунду. На плавність впливають і паузи між кадрами. За рівномірних 60 FPS кадр змінюється приблизно кожні 16,7 мс. Середнє значення за секунду може приховати окремі довгі паузи.',
      'A frame rate of 60 FPS means you see 60 frames in a second. If they arrive evenly, that’s one frame every 16.7 ms. The average can look fine even when an occasional long gap makes the picture stutter.',
    ],
    [
      'На двох стрічках однакова кількість оновлень за 100 мс. Знайди найбільший проміжок. Чим він довший, тим довше ти бачиш стару картинку. За цією стрічкою ще не визначиш затримку пульта.',
      'Both timelines show the same number of frames in 100 ms. Find the widest gap. That’s how long the previous frame stays on screen. To measure input latency, you’d also need to know when the stick moved.',
    ],
    { detail: { reference: references.frames } },
  ),
];
export const flightModesNotes = [
  lesson(
    'release',
    ['Що означає центр стіка?', 'What happens when you centre the stick?'],
    [
      'У режимі Acro повернення стіка крену в центр задає нульову швидкість обертання. У режимі з вирівнюванням центр задає рівне положення по цій осі. За обох умов коптер може далі рухатися вбік.',
      'In Acro, centring the roll stick tells the quad to stop rolling. In a self-levelling mode, it tells the quad to return to zero bank. Either way, the quad can keep moving sideways.',
    ],
    [
      'Зупини повтор, коли стік повернеться в центр. Порівняй цей кадр із кадром через пів секунди. За нахилом горизонту оціни крен, а за положенням воріт — як змістився коптер.',
      'Pause the replay as the stick returns to centre. Compare that frame with one half a second later. The horizon shows the bank angle. The gate’s position gives you a clue to how far the quad has moved.',
    ],
    { detail: { reference: references.acro } },
  ),
];
export const practiceNotes = [
  lesson(
    'consistency',
    ['Коли ускладнювати вправу', 'When to make the exercise harder'],
    [
      'Перед серією обери одну ознаку чистої спроби. Наприклад, пройдено всі ворота за порядком без перезапуску. Окремо записуй завершені спроби й час кожної.',
      'Before you start, decide what counts as a clean lap. You might require every gate in order with no restarts. Keep a separate tally of clean laps and record the time for each.',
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
      'How many frames appear in a second. The figure alone doesn’t tell you how evenly they arrive.',
    ],
    'FPS',
  ),
  term(
    'range',
    'consistency',
    ['Розкид часу', 'Lap time spread'],
    [
      'Різниця між найповільнішим і найшвидшим колом у серії.',
      'The difference between the fastest and slowest lap times in a set.',
    ],
  ),
];
