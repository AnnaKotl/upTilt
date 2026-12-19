import { lesson, term, type ChapterContent } from '../chapter';

export const simulators: ChapterContent = {
  intro: [
    'У симуляторі можна повторювати коротку вправу, одразу бачити реакцію моделі й почати спочатку після зіткнення. Обирай за тим, що хочеш потренувати: польоти в кімнатах, проходження воріт чи вільний політ.',
    'A simulator lets you repeat a short exercise, see how the model responds and start again after a crash. Choose one around what you want to practise: indoor flying, following a course through gates or free flight.',
  ],
  lessons: [
    lesson(
      'first-laps',
      ['Перші кола', 'First laps'],
      [
        'Почни з вільного польоту або простої траси. Спочатку перевір, чи симулятор бачить пульт і чи рухаються потрібні осі у вікні вводу.',
        'Start in free flight or on a simple course. First check that the simulator detects your transmitter and that the expected axes move on its input screen.',
      ],
      [
        'Спробуй пройти те саме коло кілька разів у спокійному темпі. Повторювана траєкторія дає більше інформації про твоє керування, ніж разовий рекорд швидкості.',
        'Try the same lap several times at a comfortable pace. A repeatable line tells you more about your control than a one-off speed record.',
      ],
    ),
    lesson(
      'flight-modes',
      ['Режими в симуляторі', 'Flight modes in a simulator'],
      [
        'У режимі із самовирівнюванням модель повертається до рівного положення, коли відпускаєш стік крену чи тангажу. У режимі Acro стік задає швидкість обертання.',
        'In a self-levelling mode, the model tends to return to level when you release the roll or pitch stick. In Acro mode, the stick commands a rotation rate.',
      ],
      [
        'Зроби один короткий нахил в обох режимах і порівняй, як змінюється положення віртуального горизонту після повернення стіка в центр.',
        'Make one short tilt in both modes and compare what happens to the virtual horizon when the stick returns to centre.',
      ],
    ),
    {
      id: 'catalog',
      block: 'catalog',
      title: ['Каталог симуляторів', 'Simulator catalog'],
      paragraphs: [
        [
          'Порівняй віртуальні середовища та переглянь кадри з кожної гри.',
          'Compare virtual environments and explore previews from each game.',
        ],
      ],
    },
    {
      id: 'practice',
      block: 'practice',
      title: ['Вправи в симуляторі', 'Simulator exercises'],
      paragraphs: [
        [
          'Обери вправу й звір результат з орієнтиром під її описом.',
          'Choose an exercise and compare your result with the aim below it.',
        ],
      ],
    },
  ],
  terms: [
    term(
      'trajectory',
      'first-laps',
      ['Траєкторія', 'Flight path'],
      [
        'Лінія, яку описує коптер у польоті. Порівняй, як ти входиш у той самий поворот на різних колах.',
        'The path the drone follows. Compare how you enter the same turn on different laps.',
      ],
    ),
    term(
      'self-level',
      'flight-modes',
      ['Самовирівнювання', 'Self-leveling'],
      [
        'Коли стік крену й тангажу повертається в центр, модель вирівнюється.',
        'When the roll and pitch stick returns to center, the model levels itself.',
      ],
    ),
    term(
      'acro',
      'flight-modes',
      ['Режим Acro', 'Acro mode'],
      [
        'Відхилення стіка задає швидкість обертання. Поверни стік у центр, і модель збереже нахил.',
        'Stick deflection sets the rotation rate. Centering the stick stops the commanded rotation and leaves the model tilted.',
      ],
    ),
  ],
};
