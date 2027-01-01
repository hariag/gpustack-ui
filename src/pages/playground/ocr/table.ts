export interface OcrCell {
  text: string;
  rows: number;
  cols: number;
  header: boolean;
}

type OcrSection = string | OcrCell[][];

function span(value: string | null) {
  const n = Number(value);
  return Number.isInteger(n) && n > 0 && n <= 100 ? n : 1;
}

// MinerU can emit XML-compatible HTML tables in its Markdown. Read text and
// bounded spans only. Never attach model-supplied nodes or attributes to the UI.
function readTable(source: string): OcrCell[][] | undefined {
  if (source.length > 500000 || typeof DOMParser === 'undefined') return;
  const normalized = source
    .replace(/&nbsp;/gi, ' ')
    .replace(/<br\s*\/?>/gi, '\n')
    .replace(/&(?!amp;|lt;|gt;|apos;|quot;|#\d+;|#x[\da-f]+;)/gi, '&amp;');
  const doc = new DOMParser().parseFromString(normalized, 'application/xml');
  if (
    doc.documentElement.localName.toLowerCase() !== 'table' ||
    doc.querySelector('parsererror, table table')
  )
    return;
  const rows = Array.from(doc.querySelectorAll('tr'));
  if (!rows.length || rows.length > 1000) return;
  const data = rows.map((row) =>
    Array.from(row.children)
      .filter((node) => ['td', 'th'].includes(node.localName))
      .map((node) => ({
        text: node.textContent?.trim() || '',
        rows: span(node.getAttribute('rowspan')),
        cols: span(node.getAttribute('colspan')),
        header: node.localName === 'th'
      }))
  );
  if (data.some((row) => !row.length || row.length > 150)) return;
  return data;
}

export function ocrPreviewSections(text: string): OcrSection[] {
  const result: OcrSection[] = [];
  // Leave fenced examples intact, including their Markdown delimiters.
  const pattern =
    /```[\s\S]*?```|~~~[\s\S]*?~~~|<table\b[^>]*>[\s\S]*?<\/table\s*>/gi;
  let offset = 0;
  for (const match of text.matchAll(pattern)) {
    if (!match[0].startsWith('<')) continue;
    const rows = readTable(match[0]);
    if (!rows) continue;
    const before = text.slice(offset, match.index);
    if (before.trim()) result.push(before);
    result.push(rows);
    offset = (match.index ?? 0) + match[0].length;
  }
  if (offset < text.length) result.push(text.slice(offset));
  return result;
}
