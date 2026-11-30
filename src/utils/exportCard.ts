import { toJpeg, toPng } from 'html-to-image';
import { ExportFormat } from '../types';

export interface ExportCardOptions {
  element: HTMLElement;
  filename: string;
  format: ExportFormat;
}

/**
 * Exports only the target postcard DOM node at high resolution (3x pixel ratio)
 * after ensuring web fonts (including Bengali scripts) are fully loaded.
 */
export async function exportCardAsImage({
  element,
  filename,
  format,
}: ExportCardOptions): Promise<void> {
  if (document.fonts && document.fonts.ready) {
    await document.fonts.ready;
  }

  // Wait one animation frame for layout stability
  await new Promise<void>((resolve) => requestAnimationFrame(() => resolve()));

  const commonOptions = {
    pixelRatio: 3,
    quality: 0.96,
    cacheBust: false,
    backgroundColor: '#0B0806',
    style: {
      transform: 'scale(1)',
      transformOrigin: 'top left',
    },
  };

  let dataUrl: string;
  if (format === 'jpg') {
    dataUrl = await toJpeg(element, commonOptions);
  } else {
    dataUrl = await toPng(element, commonOptions);
  }

  const link = document.createElement('a');
  const safeName = filename.replace(/[^a-zA-Z0-9-_]/g, '-').toLowerCase() || 'our-memorycard';
  link.download = `${safeName}.${format}`;
  link.href = dataUrl;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}
