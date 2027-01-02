import { JSDOM } from 'jsdom';
import assert from 'node:assert/strict';
import { mock, test } from 'node:test';
import { createElement, type ReactElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';

const local = (path: string) => new URL(path, import.meta.url).href;
const empty = () => null;
mock.module('@umijs/max', {
  namedExports: {
    useIntl: () => ({ formatMessage: ({ id }: { id: string }) => id })
  }
});
mock.module('@gpustack/core-ui', {
  namedExports: { AutoTooltip: empty, CopyButton: empty }
});
mock.module('@ant-design/icons', {
  namedExports: { ArrowRightOutlined: empty, QuestionCircleOutlined: empty }
});
mock.module(local('../../../maas-provider/components/provider-logo.tsx'), {
  namedExports: { default: empty, hasProviderLogo: empty }
});
mock.module(local('../../../usage/config/index.ts'), {
  namedExports: { USAGE_DETAILS_STATUS_OK: 200 }
});
mock.module(local('../../../usage/utils/media-usage.ts'), {
  namedExports: { formatDurationSeconds: String }
});
mock.module(local('../components/deleted-mark.tsx'), { defaultExport: empty });
mock.module(local('../styles/cells.module.less'), { defaultExport: {} });

// Check the actual trigger element and the Tooltip contract separately:
// tabIndex alone would still leave keyboard users with a hover-only tip.
let trigger: string | string[] | undefined;
mock.module('antd', {
  namedExports: {
    Flex: empty,
    Tag: empty,
    Tooltip: (props: {
      children: ReactElement;
      trigger?: string | string[];
    }) => {
      trigger = props.trigger;
      return props.children;
    }
  }
});

const { TokenCell } = await import('../hooks/use-columns.tsx');
const video = {
  operation: 'video_generation',
  input_tokens: 0,
  input_cached_tokens: 0,
  output_tokens: 0,
  image_count: 0,
  image_pixels: 0,
  video_count: 2,
  video_seconds: 12
} as const;

const render = (record: React.ComponentProps<typeof TokenCell>['record']) => {
  trigger = undefined;
  return JSDOM.fragment(
    renderToStaticMarkup(createElement(TokenCell, { record }))
  );
};

test('video source details are reachable by focus as well as hover', () => {
  const cell = render({
    ...video,
    video_quantity_provenance: {
      count_basis: 'request_fallback',
      duration_basis: 'reported_duration_request_count',
      resolution_basis: 'unknown',
      count_at_limit: true,
      duration_at_limit: false
    }
  });
  const targets = cell.querySelectorAll('[tabindex="0"]');
  assert.equal(targets.length, 1);
  assert.equal(
    targets[0].getAttribute('aria-label'),
    'gateway.audit.videoSource.estimated'
  );
  assert.ok(trigger?.includes('focus'));
  assert.ok(trigger?.includes('hover'));
});

test('no extra tab stop without a field breakdown', () => {
  for (const record of [
    video,
    { ...video, video_count: 0, video_seconds: null },
    {
      ...video,
      operation: 'chat_completion' as const,
      video_count: 0,
      video_seconds: null
    }
  ]) {
    assert.equal(render(record).querySelector('[tabindex="0"]'), null);
  }
});
