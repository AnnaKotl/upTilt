import {
  forcesNotes,
  axesNotes,
  feedbackNotes,
  extraTerms,
} from './notes/fundamentals';
import { lesson, term, type ChapterContent } from '../chapter';

export const fundamentals: ChapterContent = {
  intro: [
    'Коптер завис. Що зміниться, якщо нахилити його, залишивши тягу такою самою? Спробуй повернути верхівку стрілки тяги до горизонтального пунктиру, зберігши нахил.',
    'A quad is hovering. What changes if it tilts while producing the same thrust? Try bringing the tip of the thrust arrow back to the horizontal guide without levelling the quad.',
  ],
  bridge: {
    topic: 'simulators',
    label: ['Як побачити крен в окулярах', 'Seeing bank in the simulator'],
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
        'The propellers accelerate air downwards. The reaction from the air produces thrust in the opposite direction. Weight acts downwards.',
      ],
      [
        'У нерухомому горизонтальному зависанні сумарна тяга врівноважує силу тяжіння. Вертикальне прискорення виникає, коли сума вертикальних сил відмінна від нуля.',
        'In a stationary, level hover, total thrust balances weight. The quad accelerates vertically when the net vertical force is non-zero.',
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
        'A gyroscope measures rotation rate. The flight controller compares measured motion with the requested motion and calculates a correction.',
      ],
      [
        'Цей цикл повторюється: команда, вимірювання, поправка. Так зворотний зв’язок працює і в термостаті, хоча вимірювана величина там інша.',
        'The cycle repeats: command, measurement and correction. A thermostat uses the same feedback principle with a different measured quantity.',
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
        'Сила, що діє на коптер у напрямку, протилежному прискоренню повітря пропелерами.',
        'The force on the drone opposite to the direction in which its propellers accelerate air.',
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
