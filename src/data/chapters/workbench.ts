import { lesson, term, type ChapterContent } from '../chapter';
import { studyTitles } from '../study-titles';

export const workbench: ChapterContent = {
  intro: [
    'Збірка починається з розуміння того, що має з’єднуватися механічно, а що електрично. На платі за електричний зв’язок відповідають доріжки й контакти, а паяні з’єднання приєднують деталі до кола.',
    'Assembly starts with knowing which parts need a mechanical connection and which need an electrical one. Traces and pads carry connections on a board, and solder joints attach components to the circuit.',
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
    ),
  ],
  terms: [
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
  ],
};
