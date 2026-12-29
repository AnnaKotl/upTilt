export const fieldMarks: Record<string, string> = {
  time: '◷',
  altitude: 'ALT',
  speed: 'GS',
};
export const fields = [
  {
    id: 'time',
    value: '00:00',
    uk: 'Таймер',
    en: 'Timer',
    text: {
      uk: 'Час від початку цього польоту у хвилинах і секундах.',
      en: 'Time since the start of this flight, in minutes and seconds.',
    },
  },
  {
    id: 'voltage',
    value: '4.35 V',
    uk: 'Напруга',
    en: 'Battery voltage',
    text: {
      uk: 'Напруга однієї комірки LiHV у вольтах. У цій демонстрації заряджена комірка має 4,35 В.',
      en: 'Voltage across a single LiHV cell, measured in volts. This simulation starts with a fully charged cell at 4.35 V.',
    },
  },
  {
    id: 'current',
    value: '2.1 A',
    uk: 'Струм',
    en: 'Current',
    text: {
      uk: 'Струм, який зараз споживає коптер, в амперах.',
      en: 'The current the quad is drawing, in amperes.',
    },
  },
  {
    id: 'charge',
    value: '0 mAh',
    uk: 'Витрачений заряд',
    en: 'Charge used',
    text: {
      uk: 'Лічильник показує, скільки заряду вже витрачено з акумулятора.',
      en: 'The counter shows how much charge the quad has drawn from the battery.',
    },
  },
  {
    id: 'link',
    value: 'LQ 100%',
    uk: 'Якість зв’язку',
    en: 'Link quality',
    text: {
      uk: 'Відсоток очікуваних пакетів керування, які дійшли до приймача. Якість відеозв’язку цей показник не відображає.',
      en: 'The percentage of expected control packets that reached the receiver. This reading tells you nothing about video quality.',
    },
  },
  {
    id: 'compass',
    value: 'N',
    uk: 'Компас',
    en: 'Compass',
    text: {
      uk: 'Центральна позначка показує курс коптера. Літера N означає північ.',
      en: 'The centre mark shows the heading of the quad. N stands for north.',
    },
  },
  {
    id: 'altitude',
    uk: 'Висота',
    en: 'Altitude',
    value: '12 m',
    text: {
      uk: 'Висота відносно точки зльоту. Від’ємне значення означає, що коптер нижче цієї точки.',
      en: 'Height above or below the take-off point. A negative reading means the quad is below that level.',
    },
  },
  {
    id: 'rpm',
    uk: 'Оберти двигуна',
    en: 'Motor speed',
    value: '9 200 RPM',
    text: {
      uk: 'Кількість обертів двигуна за хвилину. Число на екрані наведено для прикладу.',
      en: 'Motor speed in revolutions per minute. The figure shown here is an example.',
    },
  },
  {
    id: 'position',
    uk: 'Координати',
    en: 'Coordinates',
    value: '48.0000° N · 16.0000° E',
    text: {
      uk: 'Спочатку показано широту, потім довготу. Координати тут умовні.',
      en: 'Latitude comes first, followed by longitude. These are sample coordinates.',
    },
  },
  {
    id: 'speed',
    uk: 'Шляхова швидкість',
    en: 'Ground speed',
    value: '14 km/h',
    text: {
      uk: 'Швидкість відносно землі за даними GPS. Набір полів залежить від датчиків і профілю OSD.',
      en: 'Speed over the ground, measured by GPS. Which readings you see depends on your sensors and OSD profile.',
    },
  },
] as const;
