import { renderPDFPages } from '@/utils/pdf-renderer';
import { useEffect, useState } from 'react';
import type { OCRProfileDefinition } from '../config/ocr';
import {
  getOCRPreviewPageNumbers,
  isOCRFileSupported,
  OCR_PREVIEW_PAGE_LIMIT
} from '../config/ocr';

export type Preview = { src: string; page: number };

export const isPDF = (file?: File) =>
  file?.name.toLowerCase().endsWith('.pdf') || false;

export function invalidFiles(files: File[], profile?: OCRProfileDefinition) {
  if (
    files.some(
      (file) => !isOCRFileSupported(profile?.id || 'unlimited', file.name)
    )
  )
    return 'error.format';
  if (
    files.length > OCR_PREVIEW_PAGE_LIMIT ||
    files.reduce((sum, f) => sum + f.size, 0) > 32 * 1024 ** 2 ||
    (files.some(isPDF) && files.length > 1)
  )
    return profile?.id === 'mineru' ? 'imageLimit' : 'fileLimit';
  return undefined;
}

async function readImage(
  file: File,
  signal: AbortSignal
): Promise<Preview['src']> {
  const src = await new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(reader.error);
    reader.onabort = () => reject(new DOMException('Cancelled', 'AbortError'));
    reader.onload = () => resolve(String(reader.result));
    signal.addEventListener('abort', () => reader.abort(), { once: true });
    reader.readAsDataURL(file);
  });
  signal.throwIfAborted();
  const image = new Image();
  image.src = src;
  await image.decode();
  if (image.naturalWidth * image.naturalHeight > 20000000)
    throw new Error('Image too large');
  return src;
}

export function usePreview(files: File[], range: string) {
  const [state, setState] = useState<{
    source: File[];
    range: string;
    pages: Preview[];
    failed?: boolean;
  }>();
  useEffect(() => {
    const controller = new AbortController();
    const { signal } = controller;
    const prepare = async () => {
      const pages: Preview[] = [];
      if (isPDF(files[0])) {
        const pdf = await renderPDFPages(
          files[0],
          (n) => getOCRPreviewPageNumbers(range, n),
          signal
        );
        pdf.forEach((page) =>
          pages.push({ src: page.dataUrl, page: page.pageNumber })
        );
      } else {
        for (const [index, file] of files.entries()) {
          signal.throwIfAborted();
          pages.push({ src: await readImage(file, signal), page: index + 1 });
        }
      }
      if (!signal.aborted)
        setState({ source: files, range, pages, failed: !pages.length });
    };
    if (!files.length) return;
    const timer = setTimeout(
      () =>
        prepare().catch(() => {
          if (!signal.aborted)
            setState({ source: files, range, pages: [], failed: true });
        }),
      isPDF(files[0]) ? 250 : 0
    );
    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [files, range]);
  const ready = state?.source === files && state.range === range;
  return {
    pages: ready ? state.pages : [],
    failed: ready && state.failed,
    preparing: !!files.length && !ready
  };
}
