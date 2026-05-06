import type { AsciiSettings } from '../types';

export interface AsciiResult {
  text: string;
  lines: AsciiLine[];
}

export interface AsciiLine {
  chars: AsciiChar[];
}

export interface AsciiChar {
  char: string;
  color?: string;
}

export async function generateAscii(
  imageSource: string,
  settings: AsciiSettings
): Promise<AsciiResult> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'Anonymous';
    img.onload = () => {
      try {
        const canvas = document.createElement('canvas');
        const ctx = canvas.getContext('2d', { willReadFrequently: true });
        if (!ctx) throw new Error('Could not get canvas context');

        // Calculate dimensions
        const aspectRatio = img.height / img.width;
        // Characters are generally roughly twice as tall as they are wide in monospace,
        // so we adjust the height to maintain the visual aspect ratio.
        const charAspectRatio = 0.5;
        const width = settings.outputWidth;
        const height = Math.floor(width * aspectRatio * charAspectRatio);

        canvas.width = width;
        canvas.height = height;

        // Draw image
        ctx.drawImage(img, 0, 0, width, height);
        
        const imageData = ctx.getImageData(0, 0, width, height);
        const data = imageData.data;

        // Apply contrast and brightness
        const factor = (259 * (settings.contrast + 255)) / (255 * (259 - settings.contrast));

        for (let i = 0; i < data.length; i += 4) {
          data[i] = clamp(factor * (data[i] - 128) + 128 + settings.brightness);
          data[i + 1] = clamp(factor * (data[i + 1] - 128) + 128 + settings.brightness);
          data[i + 2] = clamp(factor * (data[i + 2] - 128) + 128 + settings.brightness);
        }

        ctx.putImageData(imageData, 0, 0);

        // Generate ASCII
        const chars = settings.invert
          ? settings.characterSet.split('').reverse().join('')
          : settings.characterSet;
        const charsLen = chars.length;

        let resultText = '';
        const lines: AsciiLine[] = [];

        for (let y = 0; y < height; y++) {
          let lineText = '';
          const lineChars: AsciiChar[] = [];

          for (let x = 0; x < width; x++) {
            const offset = (y * width + x) * 4;
            const r = data[offset];
            const g = data[offset + 1];
            const b = data[offset + 2];
            const a = data[offset + 3];

            if (a < 128) {
              lineText += ' ';
              lineChars.push({ char: ' ' });
              continue;
            }

            // Calculate luminance
            const luminance = 0.299 * r + 0.587 * g + 0.114 * b;
            
            // Apply threshold if any (if luminance is below threshold, use the darkest char, else light)
            // But we already have contrast/brightness. To make threshold useful, we can use it to force a step function
            // Or use it to shift the mapping. Let's make it map characters based on threshold cutoff.
            let charIndex;
            if (settings.threshold < 255 && settings.threshold > 0) {
              if (luminance < settings.threshold) {
                charIndex = 0;
              } else {
                charIndex = charsLen - 1;
              }
            } else {
              // Standard mapping
              charIndex = Math.floor((luminance / 255) * (charsLen - 1));
            }

            const char = chars[charIndex] || ' ';

            lineText += char;

            if (settings.colorMode === 'colored') {
              lineChars.push({
                char,
                color: `rgb(${r},${g},${b})`
              });
            } else {
              lineChars.push({ char });
            }
          }
          
          resultText += lineText + '\n';
          lines.push({ chars: lineChars });
        }

        resolve({
          text: resultText,
          lines
        });
      } catch (err) {
        reject(err);
      }
    };
    img.onerror = () => reject(new Error('Failed to load image'));
    img.src = imageSource;
  });
}

function clamp(value: number): number {
  return Math.max(0, Math.min(255, value));
}

export function downloadFile(content: string, filename: string, type: string) {
  const blob = new Blob([content], { type });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
