import { videoPathNotes, osdNotes, extraTerms } from './notes/video';
import { radioTerms } from '../radio-study';
import { lesson, term, type ChapterContent } from '../chapter';
import { studyTitles } from '../study-titles';

export const video: ChapterContent = {
  intro: [
    'На записі з окулярів видно і ворота, і цифри в кутах. Що з цього зняла камера? Розділи кадр на шари й знайди показники, яких немає на самій трасі.',
    'Your goggles recorded a gate with numbers in the corners of the picture. Which details came from the camera? Separate the layers to see what the on-screen display added.',
  ],
  bridge: {
    topic: 'power',
    label: ['Напруга й витрачений заряд', 'Voltage and charge used'],
  },
  reading: [
    {
      label: 'Betaflight · OSD',
      url: 'https://betaflight.com/docs/wiki/app/osd-tab',
    },
  ],
  lessons: [
    lesson(
      'video-path',
      studyTitles['video/video-path'],
      [
        'Камера створює зображення, відеопередавач (VTX) передає сигнал, а відеоприймач (VRX) приймає його для показу на екрані.',
        'The camera captures the scene. The video transmitter (VTX) sends the feed to a video receiver (VRX), which passes it to the display.',
      ],
      [
        'В окулярах і на моніторі ти бачиш отримане відео. Приймач може бути вбудованим або окремим.',
        'You can watch the feed on goggles or a monitor. Either can use a built-in or separate receiver.',
      ],
      { children: videoPathNotes },
    ),
    lesson(
      'osd',
      studyTitles['video/osd'],
      [
        'OSD — дані, накладені поверх відео. Склад показників залежить від підключених датчиків і налаштувань.',
        'An on-screen display (OSD) overlays data on the video. Available readings depend on the sensors and configuration.',
      ],
      [
        'Значення з позначкою V показує напругу. У полі витраченого заряду число в mAh показує, скільки заряду, за оцінкою системи, уже використано.',
        'Look for V to find the voltage. In the charge used field, the reading in mAh estimates how much charge the quad has drawn from the battery.',
      ],
      { children: osdNotes },
    ),
  ],
  terms: [
    ...extraTerms,
    ...radioTerms
      .filter(({ id }) => id === 'VTX' || id === 'VRX')
      .map((item) => ({ ...item, code: item.id, lesson: 'video-path' })),
    term(
      'OSD',
      'osd',
      ['Екранні показники', 'On-screen display'],
      [
        'Дані поверх відео, наприклад напруга акумулятора.',
        'Data overlaid on the video, such as battery voltage.',
      ],
      'OSD',
    ),
    term(
      'dvr',
      'video-path',
      ['Цифровий відеореєстратор', 'Digital video recorder'],
      [
        'В окулярах записує отримане відео. Наявність екранних показників у записі залежить від пристрою й налаштувань.',
        'In FPV goggles, the DVR records the incoming video. Whether it captures the overlay depends on the device and its settings.',
      ],
      'DVR',
    ),
  ],
};
