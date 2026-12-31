export interface RenderedPDFPage {
  pageNumber: number;
  dataUrl: string;
  width: number;
  height: number;
}

// Keep PDF content in the browser. Only submit rasterized, explicitly selected pages.
export async function renderPDFPages(
  file: File,
  select: (count: number) => number[],
  signal: AbortSignal
): Promise<RenderedPDFPage[]> {
  const pdf = await import('pdfjs-dist');
  signal.throwIfAborted();
  pdf.GlobalWorkerOptions.workerSrc = new URL(
    'pdfjs-dist/build/pdf.worker.mjs',
    import.meta.url
  ).href;
  const data = await file.arrayBuffer();
  signal.throwIfAborted();
  const task = pdf.getDocument({
    data,
    isEvalSupported: false,
    useSystemFonts: true
  });
  const abort = () => void task.destroy();
  signal.addEventListener('abort', abort, { once: true });
  try {
    const doc = await task.promise;
    const output: RenderedPDFPage[] = [];
    for (const pageNumber of select(doc.numPages)) {
      signal.throwIfAborted();
      const page = await doc.getPage(pageNumber);
      const size = page.getViewport({ scale: 1 });
      // Bound working memory even with unusually large physical page dimensions.
      const scale = Math.min(1.75, 2400 / Math.max(size.width, size.height));
      const viewport = page.getViewport({ scale });
      const canvas = document.createElement('canvas');
      canvas.width = Math.ceil(viewport.width);
      canvas.height = Math.ceil(viewport.height);
      try {
        const context = canvas.getContext('2d');
        if (!context) throw new Error('Canvas unavailable');
        await page.render({ canvasContext: context, viewport }).promise;
        output.push({
          pageNumber,
          dataUrl: canvas.toDataURL('image/png'),
          width: canvas.width,
          height: canvas.height
        });
      } finally {
        page.cleanup();
        canvas.width = canvas.height = 0;
      }
    }
    return output;
  } finally {
    signal.removeEventListener('abort', abort);
    await task.destroy();
  }
}
