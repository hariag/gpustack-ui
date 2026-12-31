import { browserLink } from './access';
import type { McpRecipe } from './types';

// Treat the catalogue as untrusted text. Only explicit NVIDIA sources become
// links. Prompts stay in an indented code block even when they contain fences.
export function guideSource(source: string) {
  const href = browserLink(source);
  if (!href) return undefined;
  const url = new URL(href);
  if (url.port || url.search) return undefined;
  if (url.hostname === 'nvidia.com' || url.hostname.endsWith('.nvidia.com'))
    return href;
  if (
    url.hostname === 'github.com' &&
    /^\/(?:NVIDIA|NVIDIA-TAO|nvidia-cosmos)\//i.test(url.pathname)
  )
    return href;
  return undefined;
}

function prose(value: string) {
  return value
    .replace(/\s+/g, ' ')
    .trim()
    .replace(/[\\!#[\]()*_<>~|&]/g, '\\$&')
    .replace(/\x60/g, '\\\x60');
}

export function guideFile(item: McpRecipe, t: (key: string) => string) {
  const slug = item.slug
    .toLowerCase()
    .replace(/[^a-z0-9_-]+/g, '-')
    .slice(0, 75);
  const url = guideSource(item.source);
  const prompt = item.prompt
    .split(/\r\n?|\n/)
    .map((line) => '    ' + line)
    .join('\n');
  const markdown =
    [
      '# ' + prose(item.title),
      'TokenFlash · ' + prose(item.product) + ' · ' + t(item.kind),
      '> ' + t('guideNotice') + '\n> \n> ' + t('reference'),
      prose(item.summary),
      '## ' + t('requires'),
      item.prerequisites.map((value) => '- ' + prose(value)).join('\n') || '—',
      '## ' + t('steps'),
      item.steps
        .map((value, index) => index + 1 + '. ' + prose(value))
        .join('\n') || '—',
      '## ' + t('prompt'),
      prompt || '—',
      '## ' + t('official'),
      url ? '<' + url + '>' : '—'
    ].join('\n\n') + '\n';
  return {
    markdown,
    filename: 'TokenFlash-NVIDIA-' + (slug || 'guide') + '.md'
  };
}
