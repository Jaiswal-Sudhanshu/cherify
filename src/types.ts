export type ColorMode = 'monochrome' | 'colored';
export type OutputType = 'text' | 'html';

export interface AsciiSettings {
  characterSet: string;
  outputWidth: number;
  contrast: number;
  brightness: number;
  threshold: number;
  fontSize: number;
  colorMode: ColorMode;
  backgroundColor: string;
  lineSpacing: number;
  invert: boolean;
}

export const PRESETS = {
  standard: {
    name: 'Standard',
    characterSet: ' .:-=+*#%@',
    outputWidth: 100,
    contrast: 0,
    brightness: 0,
    threshold: 0,
    fontSize: 10,
    colorMode: 'monochrome',
    backgroundColor: '#ffffff',
    lineSpacing: 1,
    invert: false
  },
  retro: {
    name: 'Retro Green',
    characterSet: ' ░▒▓█',
    outputWidth: 120,
    contrast: 20,
    brightness: 10,
    threshold: 0,
    fontSize: 12,
    colorMode: 'monochrome',
    backgroundColor: '#000000',
    lineSpacing: 1.1,
    invert: false
  },
  dense: {
    name: 'Dense',
    characterSet: '$@B%8&WM#*oahkbdpqwmZO0QLCJUYXzcvunxrjft/\\|()1{}[]?-_+~<>i!lI;:,"^`\'. ',
    outputWidth: 150,
    contrast: 10,
    brightness: -10,
    threshold: 0,
    fontSize: 8,
    colorMode: 'monochrome',
    backgroundColor: '#ffffff',
    lineSpacing: 1,
    invert: true
  },
  cinematic: {
    name: 'Cinematic',
    characterSet: ' .:-=+*#%@',
    outputWidth: 150,
    contrast: 30,
    brightness: -20,
    threshold: 0,
    fontSize: 8,
    colorMode: 'colored',
    backgroundColor: '#050505',
    lineSpacing: 1.1,
    invert: true
  },
  photorealistic: {
    name: 'Photorealistic',
    characterSet: '@%#*+=-:. ',
    outputWidth: 400,
    contrast: 20,
    brightness: 0,
    threshold: 0,
    fontSize: 3,
    colorMode: 'colored',
    backgroundColor: '#000000',
    lineSpacing: 1,
    invert: false
  }
} as const;
