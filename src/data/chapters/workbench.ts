import { boardsNotes, jointsNotes, extraTerms } from './notes/workbench';
import { lesson, term, type ChapterContent } from '../chapter';
import { studyTitles } from '../study-titles';

export const workbench: ChapterContent = {
  intro: [
    'Згори видно лише блискучий край паяного з’єднання. Що під ним? Вибери деталь і знайди її на збільшеному розрізі. Почни з металевого виводу й простеж шлях до мідної доріжки.',
    'From above, you see only the shiny edge of a solder joint. What lies beneath it? Select a part to locate it in the enlarged section. Trace the connection from the metal lead to the copper track.',
  ],
  bridge: {
    topic: 'anatomy',
    label: ['Яку роботу виконує плата коптера', 'What a quad’s board does'],
  },
  reading: [
    {
      label: 'SparkFun · PCB Basics',
      url: 'https://learn.sparkfun.com/tutorials/pcb-basics/whats-a-pcb',
    },
    {
      label: 'KiCad · PCB Editor',
      url: 'https://docs.kicad.org/9.0/en/pcbnew/pcbnew.html',
    },
  ],
  lessons: [
    lesson(
      'boards',
      studyTitles['workbench/boards'],
      [
        'Доріжка проводить струм між точками кола. Контактний майданчик — відкрита металева поверхня, до якої приєднують вивід компонента або провід.',
        'A trace conducts current between points in a circuit. A pad is an exposed metal area where a component lead or wire can be attached.',
      ],
      [
        'Електрична схема показує логічні зв’язки, а креслення плати — фізичне розташування деталей і доріжок. Це два різні види одного кола.',
        'A schematic shows logical connections. A board layout shows the physical positions of components and traces. Both describe the same circuit.',
      ],
      { children: boardsNotes },
    ),
    lesson(
      'joints',
      ['Паяне з’єднання', 'A solder joint'],
      [
        'Припій утворює електричний і механічний контакт між металевими поверхнями. Флюс допомагає прибрати оксиди і змочити поверхню припоєм.',
        'Solder forms an electrical and mechanical connection between metal surfaces. Flux helps remove oxides so solder can wet the surface.',
      ],
      [
        'Навчитись розрізняти майданчик, доріжку та вивід зручно на окремій навчальній платі. Мультиметр у режимі прозвонювання допомагає перевірити неперервність на знеструмленій платі.',
        'A practice board is a good place to learn to identify pads, traces and leads. A multimeter’s continuity mode can check for a connection on an unpowered board.',
      ],
      { children: jointsNotes },
    ),
  ],
  terms: [
    ...extraTerms,
    term(
      'PCB',
      'boards',
      ['Друкована плата', 'Printed Circuit Board'],
      [
        'Основа для компонентів із провідними доріжками між контактами.',
        'A board that supports components and connects their contacts with conductive traces.',
      ],
      'PCB',
    ),
    term(
      'pad',
      'boards',
      ['Контактний майданчик', 'Pad'],
      [
        'Відкрита металева ділянка плати для приєднання компонента або проводу.',
        'An exposed metal area on a board for connecting a component or wire.',
      ],
    ),
    term(
      'solder',
      'joints',
      ['Припій', 'Solder'],
      [
        'Металевий матеріал, який після застигання утворює провідне з’єднання.',
        'A metal that forms a conductive joint as it solidifies.',
      ],
    ),
    term(
      'flux',
      'joints',
      ['Флюс', 'Flux'],
      [
        'Допомагає прибрати оксиди, щоб припій краще змочував метал.',
        'Helps remove oxides so solder can wet the metal surface.',
      ],
    ),
    term(
      'lead',
      'joints',
      ['Вивід', 'Lead'],
      [
        'Металева частина компонента для електричного з’єднання з платою.',
        'The metal part of a component that connects it electrically to a board.',
      ],
    ),
    term(
      'trace',
      'boards',
      ['Доріжка', 'Trace'],
      [
        'Смуга провідного матеріалу, зазвичай міді, що з’єднує контакти.',
        'A strip of conductive material, usually copper, connecting contacts.',
      ],
    ),
    term(
      'mask',
      'boards',
      ['Паяльна маска', 'Solder mask'],
      [
        'Захисне покриття плати з відкритими місцями для контактів.',
        'A protective board coating with openings that expose the pads.',
      ],
    ),
  ],
};
