import { videoPathNotes, osdNotes, extraTerms } from './notes/video';
import { radioTerms } from '../radio-study';
import { lesson, term, type ChapterContent } from '../chapter';
import { studyTitles } from '../study-titles';

export const video: ChapterContent = {
  intro: [
    'На записі з окулярів видно і ворота, і цифри в кутах. Що з цього зняла камера? Розділи кадр на шари й знайди показники, яких немає на самій трасі.',
    'Your goggle recording shows a gate and numbers in the corners. Which parts did the camera capture? Separate the layers and find the readings that were never on the track.',
  ],
  bridge: {
    topic: 'power',
    label: ['Як читати вольти й mAh', 'Reading volts and mAh'],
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
        'The camera captures the image, the video transmitter (VTX) sends the signal, and the video receiver (VRX) receives it for display.',
      ],
      [
        'Окуляри й монітор виконують ту саму роль у цьому ланцюгу: показують кадр. Приймач може бути вбудований в екран або стояти окремо.',
        'Goggles and monitors serve the same purpose in this chain: they show the received picture. The receiver may be built into the display or separate.',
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
        'Вольти описують напругу. Позначка mAh у полі витраченого заряду — це оцінка кількості заряду, що пройшов через коло.',
        'Volts measure voltage. When mAh is shown for charge used, it estimates how much charge has passed through the circuit.',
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
      ['Екранні показники', 'On-Screen Display'],
      [
        'Дані поверх відео, наприклад напруга акумулятора.',
        'Data overlaid on the video, such as battery voltage.',
      ],
      'OSD',
    ),
    term(
      'dvr',
      'video-path',
      ['Запис відео', 'Digital video recorder'],
      [
        'Функція запису отриманого відео в сумісних окулярах. Склад запису залежить від пристрою.',
        'Records the received picture in compatible goggles. What is included depends on the device.',
      ],
      'DVR',
    ),
  ],
};
