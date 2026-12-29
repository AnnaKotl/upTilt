import {
  frameNotes,
  controllerNotes,
  propulsionNotes,
  extraTerms,
} from './notes/anatomy';
import { lesson, term, type ChapterContent } from '../chapter';
import { studyTitles } from '../study-titles';

export const anatomy: ChapterContent = {
  intro: [
    'Як коптер виконує команду нахилитися? На схемі вупа — мікрокоптера із захистом пропелерів — знайди плату керування, двигуни й камеру, через яку пілот бачить політ.',
    'What makes a quad bank when you move the stick? Explore the parts of a whoop, a tiny quad with prop guards. Find the flight controller, the motors it controls and the camera that gives you a pilot’s-eye view.',
  ],
  bridge: {
    topic: 'fundamentals',
    label: ['Як нахил змінює тягу', 'How tilt affects thrust'],
  },
  lessons: [
    lesson(
      'frame',
      studyTitles['anatomy/frame'],
      [
        'Рама утримує двигуни, електроніку й камеру у визначених місцях. Обтічник захищає частину електроніки й утримує камеру в окремих моделях.',
        'The frame holds the motors, electronics and camera in position. On some models a canopy protects part of the electronics and holds the camera.',
      ],
      [
        'У вупа (whoop) захисні кільця навколо пропелерів є частиною рами. На відкритій рамі двигуни кріпляться до променів, а навколо пропелерів немає захисту.',
        'On a whoop, the frame wraps around the propellers to protect them. On an open frame, motors mount on arms and the propellers are exposed.',
      ],
      { children: frameNotes },
    ),
    lesson(
      'controller',
      studyTitles['anatomy/controller'],
      [
        'Польотний контролер (FC) обробляє команди пілота й покази датчиків. Для кожного двигуна він обчислює окрему команду. Регулятор обертів (ESC) за цією командою керує двигуном.',
        'The flight controller (FC) uses stick inputs and sensor readings to work out what each motor should do. An electronic speed controller (ESC) then drives each motor.',
      ],
      [
        'У мікрокоптері один польотний контролер і чотири регулятори обертів можуть міститися на спільній платі.',
        'A micro quad can fit the flight controller and all four ESCs on a single board.',
      ],
      { children: controllerNotes },
    ),
    lesson(
      'propulsion',
      studyTitles['anatomy/propulsion'],
      [
        'Двигун обертає пропелер, а лопаті прискорюють повітря. Саме пропелер створює тягу, яка діє на коптер.',
        'The motor spins the propeller. As its blades push air down, the air pushes the quad up. That force is thrust.',
      ],
      [
        'Роздивись двигун і пропелер окремо. Пропелер кріпиться на валу двигуна. Разом вони створюють тягу.',
        'Look at the motor and propeller separately. The propeller fits onto the motor shaft, so the two spin together.',
      ],
      { children: propulsionNotes },
    ),
  ],
  terms: [
    ...extraTerms,
    term(
      'frame',
      'frame',
      ['Рама', 'Frame'],
      [
        'На ній тримаються двигуни, камера й електроніка.',
        'It holds the motors, camera and electronics in place.',
      ],
    ),
    term(
      'FC',
      'controller',
      ['Польотний контролер', 'Flight controller'],
      [
        'За командами пілота й показами датчиків визначає, як має працювати кожен двигун. Розмовні назви — «польотник» і «льотнік».',
        'Uses stick inputs and sensor readings to calculate a command for each motor.',
      ],
      'FC',
    ),
    term(
      'ESC',
      'controller',
      ['Регулятор обертів', 'Electronic speed controller'],
      [
        'Керує живленням двигуна за командами польотного контролера.',
        'Controls power to the motor in response to flight controller commands.',
      ],
      'ESC',
    ),
    term(
      'propeller',
      'propulsion',
      ['Пропелер', 'Propeller'],
      [
        'Лопаті пропелера прискорюють повітря й створюють тягу. Розмовно кажуть «проп», у множині — «пропи».',
        'A propeller produces thrust by accelerating air. Pilots often call propellers “props”.',
      ],
    ),
    term(
      'whoop',
      'frame',
      ['Вуп', 'Whoop'],
      [
        'Мікрокоптер із кільцевим захистом навколо пропелерів.',
        'A small quad with guards surrounding the propellers.',
      ],
    ),
    term(
      'motor',
      'propulsion',
      ['Двигун', 'Motor'],
      [
        'Перетворює електричну енергію на обертання вала.',
        'Converts electrical energy into the rotary motion that spins the propeller.',
      ],
    ),
  ],
};
