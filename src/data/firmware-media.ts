import type { MediaEntry } from './knowledge-media';

const betaflight = 'https://app.betaflight.com/';
const betaflightDocs = 'https://betaflight.com/docs/wiki/app';
const edgetxAssets =
  'https://raw.githubusercontent.com/EdgeTX/edgetx-user-manual/2.12/.gitbook/assets/';

export const firmwareMedia: (MediaEntry & { lesson: string })[] = [
  {
    lesson: 'betaflight',
    id: 'betaflight-app',
    name: 'Betaflight App',
    featured: true,
    description: {
      uk: 'На знімках — вкладки Welcome і Firmware Flasher у Betaflight App 2026.6.2. З версії 2026.6.1 орієнтацію та стан плати дивись у Setup, а датчики калібруй у Sensors. Якщо на платі старіша прошивка, перевір у документації, яка версія застосунку її підтримує.',
      en: 'These screenshots show Welcome and Firmware Flasher in Betaflight App 2026.6.2. From version 2026.6.1 onwards, use Setup to check board orientation and status, and Sensors to calibrate the sensors. For older firmware, check the documentation to see which app version supports it.',
    },
    links: [
      {
        label: { uk: 'Відкрити вебзастосунок', en: 'Open web app' },
        url: betaflight,
      },
      {
        label: { uk: 'Застосунок для ПК', en: 'Desktop downloads' },
        url: 'https://downloads.betaflight.com/',
      },
    ],
    previews: [
      {
        image: 'media/knowledge/betaflight-app-2026.6.2.webp',
        caption: { uk: 'Вітальний екран', en: 'Welcome screen (Ukrainian UI)' },
        url: betaflight,
        contained: true,
      },
      {
        image: 'media/knowledge/betaflight-flasher-2026.6.2.webp',
        caption: {
          uk: 'Firmware Flasher · плата й збірка',
          en: 'Firmware Flasher · board and build (Ukrainian UI)',
        },
        url: betaflightDocs + '/firmware-flasher-tab',
        contained: true,
      },
    ],
  },
  {
    lesson: 'edgetx',
    id: 'edgetx-interface',
    name: 'EdgeTX',
    featured: true,
    description: {
      uk: 'На знімках із посібника EdgeTX 2.12 для пультів із кольоровим екраном видно, які сигнали надходять на кожен канал (Mixes) і як комп’ютер розпізнає канали пульта через USB (USB Joystick).',
      en: 'These screenshots come from the EdgeTX 2.12 manual for radios with colour displays. Mixes shows which inputs feed each channel. USB Joystick determines how the computer sees those channels over USB.',
    },
    links: [
      { label: 'EdgeTX Buddy', url: 'https://buddy.edgetx.org/' },
      { label: 'EdgeTX Companion', url: 'https://edgetx.org/getedgetx/' },
    ],
    previews: [
      {
        image: edgetxAssets + 'color_model_mixes.png',
        caption: { uk: 'Model Settings · Mixes', en: 'Model Settings · Mixes' },
        url: 'https://manual.edgetx.org/color-radios/model-settings/inputs-mixes-and-outputs/mixes',
        contained: true,
      },
      {
        image: edgetxAssets + 'usbjoystick1.png',
        caption: {
          uk: 'Model Setup · USB Joystick',
          en: 'Model Setup · USB Joystick',
        },
        url: 'https://manual.edgetx.org/color-radios/model-settings/model-setup/usb-joystick',
        contained: true,
      },
    ],
  },
];

export const inavNote = {
  id: 'inav',
  title: { uk: 'Якщо на платі встановлено INAV', en: 'If the board runs INAV' },
  text: {
    uk: 'Для INAV є окрема програма — INAV Configurator. Перевір, чи підтримує INAV твою плату та яка версія програми сумісна зі встановленою прошивкою.',
    en: 'INAV has its own desktop application, INAV Configurator. Check that INAV supports your board and that the Configurator version matches the firmware on it.',
  },
  url: 'https://github.com/iNavFlight/inav-configurator/releases',
};
