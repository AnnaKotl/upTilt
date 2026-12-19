import { radioTerms } from '../radio-study';
import { lesson, term, type ChapterContent } from '../chapter';
import { studyTitles } from '../study-titles';

export const video: ChapterContent = {
  intro: [
    'Відеоканал і канал керування виконують різні завдання. Відео передає кадри з борту. Керування передає команди на борт. Екранні показники допомагають читати стан системи, коли вони доступні.',
    'The video link carries pictures from the aircraft. The control link carries commands to it. On-screen readings help you interpret the system’s state when that data is available.',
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
    ),
  ],
  terms: [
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
  ],
};
