import { lesson, term, type ChapterContent } from '../chapter';
import { studyTitles } from '../study-titles';

export const equipment: ChapterContent = {
  intro: [
    'Для польоту з видом від першої особи потрібні радіопульт і спосіб бачити відео. Пульт передає команди, а окуляри чи монітор показують кадр. У симуляторі роль пульта може виконувати сумісний USB-контролер.',
    'Flying from a first-person view requires a way to send commands and see the video. The transmitter handles control, while goggles or a monitor show the picture. In a simulator, a compatible USB controller can serve as the transmitter.',
  ],
  lessons: [
    lesson(
      'sticks',
      studyTitles['equipment/sticks'],
      [
        'Два стіки мають по дві осі. У типовій розкладці Mode 2 лівий стік відповідає за газ і рискання, правий — за тангаж і крен.',
        'Two sticks provide two axes each. In the common Mode 2 layout, the left stick controls throttle and yaw. The right stick controls pitch and roll.',
      ],
      [
        'Розкладка залежить від режиму пульта. На схемі варто спочатку знайти назву осі, а потім дивитися, де її розташовано.',
        'Stick assignments depend on the transmitter mode. Start by identifying the axis on a diagram, then check where it is assigned.',
      ],
    ),
    lesson(
      'controls',
      studyTitles['equipment/controls'],
      [
        'Стік має неперервний хід. Перемикач зазвичай має кілька фіксованих положень. Екран та індикатори показують стан пульта або активний вибір.',
        'A stick moves through a continuous range. A switch usually has a small number of fixed positions. The display and indicators show transmitter status or the current selection.',
      ],
      [
        'У симуляторі вікно вводу дає побачити, яку вісь програма зчитує при русі стіка.',
        'A simulator’s input screen lets you see which axis the software reads as you move a stick.',
      ],
    ),
  ],
  terms: [
    term(
      'stick',
      'sticks',
      ['Стік', 'Stick'],
      [
        'Важіль пульта, який можна відхиляти по двох осях.',
        'A control lever that moves along two axes.',
      ],
    ),
    term(
      'mode-2',
      'sticks',
      ['Розкладка Mode 2', 'Mode 2 layout'],
      [
        'Лівий стік керує газом і рисканням, правий — тангажем і креном.',
        'The left stick controls throttle and yaw. The right controls pitch and roll.',
      ],
    ),
    term(
      'switch',
      'controls',
      ['Перемикач', 'Switch'],
      [
        'Орган керування з окремими фіксованими положеннями.',
        'A control with distinct fixed positions.',
      ],
    ),
  ],
};
