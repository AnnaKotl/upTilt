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
    'Коли коптер нахиляється, що саме виконує команду? На кресленні вупа роздивись, де закріплені мотори, яка плата ними керує і звідки пілот бачить політ.',
    'When the quad banks, which parts carry out the command? Explore this exploded view of a whoop to find the motor mounts, the board that controls the motors and the pilot’s viewpoint.',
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
        'У whoop захист є частиною рами навколо пропелерів. У відкритій рамі двигуни закріплені на променях, а пропелери відкриті.',
        'On a whoop, the frame wraps around the propellers to protect them. On an open frame, motors mount on arms and the propellers are exposed.',
      ],
      { children: frameNotes },
    ),
    lesson(
      'controller',
      studyTitles['anatomy/controller'],
      [
        'Польотний контролер (FC) обробляє команди та дані сенсорів. Регулятор обертів (ESC) керує подачею електроенергії до двигуна відповідно до цих команд.',
        'The flight controller (FC) processes commands and sensor readings. An electronic speed controller (ESC) controls how power is delivered to a motor in response.',
      ],
      [
        'На маленькому коптері ці функції можуть бути на одній платі. Спільна плата об’єднує апаратні вузли, хоча в кожного своя роль.',
        'On a small quad these functions can share a single circuit board while remaining distinct jobs.',
      ],
      { children: controllerNotes },
    ),
    lesson(
      'propulsion',
      studyTitles['anatomy/propulsion'],
      [
        'Двигун обертає пропелер, а лопаті прискорюють повітря. Саме пропелер створює тягу, яка діє на коптер.',
        'The motor turns the propeller, and its blades accelerate air. The propeller produces the thrust acting on the quad.',
      ],
      [
        'На дошці деталей можна окремо роздивитися металевий двигун і легкий лопатевий пропелер. Разом вони утворюють один рушійний вузол.',
        'On the parts board, compare the metal motor with the lightweight propeller. Together they form one propulsion unit.',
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
      ['Польотний контролер', 'Flight Controller'],
      [
        'Обробляє команди пілота й покази датчиків та обчислює команди для двигунів.',
        'Uses pilot commands and sensor readings to calculate motor commands.',
      ],
      'FC',
    ),
    term(
      'ESC',
      'controller',
      ['Регулятор обертів', 'Electronic Speed Controller'],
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
        'Його лопаті прискорюють повітря й створюють тягу.',
        'Its blades accelerate air to produce thrust.',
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
        'Converts electrical energy into shaft rotation.',
      ],
    ),
  ],
};
