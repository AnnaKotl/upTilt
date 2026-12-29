export const simulatorExercises = [
  {
    id: 'hover',
    title: ['Зліт і зависання', 'Takeoff and hover'],
    text: [
      'Піднімися над міткою на невелику висоту й протримайся над нею десять секунд.',
      'Lift off over a marker and hold a low hover for ten seconds.',
    ],
    check: [
      'Мітка майже не зміщується, висота стабільна.',
      'The marker barely drifts and your altitude stays steady.',
    ],
  },
  {
    id: 'landing',
    title: ['Посадка на мітку', 'Landing on a marker'],
    text: [
      'Підлети до мітки на малій швидкості, загальмуй над нею й плавно опустися.',
      'Approach a marker slowly, come to a stop above it, then descend gently.',
    ],
    check: [
      'Три посадки поспіль у межах майданчика.',
      'Three consecutive landings inside the landing area.',
    ],
  },
  {
    id: 'out-and-back',
    title: ['Пряма з поверненням', 'Out and back'],
    text: [
      'Пролети від однієї мітки до іншої, виконай широкий розворот і повернися тією самою прямою.',
      'Fly from one marker to another, make a wide turn and return along the same line.',
    ],
    check: [
      'Після розвороту повертаєшся на лінію без різких поправок.',
      'You rejoin the line after the turn without abrupt corrections.',
    ],
  },
  {
    id: 'rectangle',
    title: ['Прямокутник', 'Rectangle'],
    text: [
      'Вибери чотири орієнтири на кутах прямокутника. Облети їх, вирівнюючи траєкторію після кожного повороту. Повтори у зворотному напрямку.',
      'Pick four landmarks that form a rectangle. Fly around them, straightening out after each turn. Then fly the same route in reverse.',
    ],
    check: [
      'На траєкторії видно чотири окремі повороти й прямі між ними.',
      'You can see four distinct turns with a straight stretch between each pair.',
    ],
  },
  {
    id: 'orbit',
    title: ['Орбіта', 'Orbit'],
    text: [
      'Вибери один орієнтир. Облети його по широкому колу, тримаючи в кадрі, потім зміни напрямок.',
      'Fly a wide circle around a landmark, keeping it in view. Then fly the circle in the opposite direction.',
    ],
    check: [
      'Радіус і висота приблизно однакові від початку до кінця.',
      'The radius and height stay roughly constant throughout.',
    ],
  },
  {
    id: 'slalom',
    title: ['Змійка', 'Slalom'],
    text: [
      'Знайди три або чотири стійки в ряд. Пролети змійкою, оминаючи їх по черзі зліва і справа.',
      'Find a row of three or four posts and weave between them, passing each one on the opposite side to the last.',
    ],
    check: [
      'Ти тримаєш рівний ритм і не зачіпаєш жодної стійки.',
      'You keep a steady rhythm and clear every post.',
    ],
  },
  {
    id: 'figure-eight',
    title: ['Вісімка', 'Figure eight'],
    text: [
      'Облети дві мітки, змінюючи напрямок повороту в центрі між ними. Розведи мітки далі, якщо бракує місця.',
      'Circle two markers, reversing your turn direction halfway between them. Move them farther apart if you need more room.',
    ],
    check: [
      'Обидві петлі приблизно однакові, перехід у центрі плавний.',
      'Both loops are about the same size and the crossover is smooth.',
    ],
  },
  {
    id: 'gate-laps',
    title: ['Кола через ворота', 'Laps through gates'],
    text: [
      'Збери короткий віртуальний маршрут із прямих, широкого повороту й кількох воріт. Повтори його без гонитви за часом.',
      'Set up a short course with a few gates, some straights and a wide turn. Fly several laps at a comfortable pace.',
    ],
    check: [
      'Три чисті кола поспіль зі схожою траєкторією.',
      'Three clean laps in a row on a similar line.',
    ],
  },
] as const;
