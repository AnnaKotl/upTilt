import {
  forcesNotes,
  axesNotes,
  feedbackNotes,
  extraTerms,
} from './notes/fundamentals';
import { lesson, term, type ChapterContent } from '../chapter';

export const fundamentals: ChapterContent = {
  intro: [
    'Коптер завис у повітрі. Що станеться, якщо нахилити його, не змінюючи тяги? Залиш коптер нахиленим і спробуй повернути вістря стрілки тяги до горизонтального пунктиру.',
    'A quad is hovering. What changes if it tilts while producing the same thrust? Try bringing the tip of the thrust arrow back to the horizontal guide without levelling the quad.',
  ],
  bridge: {
    topic: 'simulators',
    label: [
      'Крен у двох режимах симулятора',
      'Compare roll in two simulator modes',
    ],
  },
  reading: [
    {
      label: 'NASA Glenn · Vectored thrust',
      url: 'https://www1.grc.nasa.gov/beginners-guide-to-aeronautics/vectored-thrust/',
    },
  ],
  lessons: [
    lesson(
      'forces',
      ['Тяга й сила тяжіння', 'Thrust and weight'],
      [
        'Пропелери прискорюють повітря вниз. Реакція повітря створює тягу в протилежному напрямку. Сила тяжіння діє вниз.',
        'The propellers push air down, and the air pushes the quad up. Gravity pulls it down.',
      ],
      [
        'У нерухомому горизонтальному зависанні сумарна тяга врівноважує силу тяжіння. Вертикальне прискорення виникає, коли сума вертикальних сил відмінна від нуля.',
        'In a steady, level hover, thrust balances weight. If the upward and downward forces no longer balance, the quad accelerates vertically.',
      ],
      { children: forcesNotes },
    ),
    lesson(
      'axes',
      ['Крен, тангаж і рискання', 'Roll, pitch and yaw'],
      [
        'Крен — обертання навколо поздовжньої осі, тангаж — навколо поперечної, рискання — навколо вертикальної осі корпусу.',
        'Roll is rotation around the body’s front-to-back axis, pitch around its side-to-side axis, and yaw around its vertical axis.',
      ],
      [
        'Коли коптер нахиляється вперед, сумарна тяга також нахиляється. Її горизонтальна складова створює прискорення вперед, якщо переважає опір повітря.',
        'When a quad tilts forward, its total thrust tilts too. The horizontal component accelerates the quad forward if it exceeds drag.',
      ],
      { children: axesNotes },
    ),
    lesson(
      'feedback',
      ['Зворотний зв’язок', 'Feedback'],
      [
        'Гіроскоп вимірює швидкість обертання. Польотний контролер порівнює виміряний рух із заданим і обчислює поправку.',
        'The gyroscope measures how fast the quad is rotating. The flight controller compares that reading with the target rate and calculates a correction.',
      ],
      [
        'Контролер знову вимірює рух і вносить наступну поправку. Так само термостат порівнює фактичну температуру із заданою й регулює нагрівання.',
        'The controller keeps measuring and correcting. A thermostat uses the same principle when it compares the room temperature with the set temperature and adjusts the heating.',
      ],
      { children: feedbackNotes },
    ),
  ],
  terms: [
    ...extraTerms,
    term(
      'thrust',
      'forces',
      ['Тяга', 'Thrust'],
      [
        'Сила, з якою повітря діє на коптер у відповідь на рух лопатей. Вона спрямована протилежно до прискорення повітря.',
        'The force that acts on the quad as the propellers accelerate air in the opposite direction.',
      ],
    ),
    term(
      'roll',
      'axes',
      ['Крен', 'Roll'],
      [
        'Обертання навколо осі від носа до хвоста. Один бік підіймається, інший опускається.',
        'Rotation about the nose-to-tail axis. One side rises as the other drops.',
      ],
    ),
    term(
      'pitch',
      'axes',
      ['Тангаж', 'Pitch'],
      [
        'Обертання навколо поперечної осі. Ніс підіймається або опускається.',
        'Rotation about the side-to-side axis. The nose moves up or down.',
      ],
    ),
    term(
      'yaw',
      'axes',
      ['Рискання', 'Yaw'],
      [
        'Обертання навколо вертикальної осі корпусу. Ніс повертається ліворуч або праворуч.',
        'Rotation about the vertical body axis. The nose turns left or right.',
      ],
    ),
    term(
      'component',
      'forces',
      ['Складова сили', 'Force component'],
      [
        'Частина сили вздовж обраної осі. На рисунку її довжину показує проєкція стрілки.',
        'The part of a force along a chosen axis, shown by the arrow’s projection.',
      ],
    ),
    term(
      'acceleration',
      'forces',
      ['Прискорення', 'Acceleration'],
      [
        'Зміна швидкості за одиницю часу. Змінитися може і напрям руху.',
        'The rate of change of velocity. This can include a change of direction.',
      ],
    ),
  ],
};
