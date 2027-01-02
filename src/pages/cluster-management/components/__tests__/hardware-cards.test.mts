import { JSDOM } from 'jsdom';
import assert from 'node:assert/strict';
import { mock, test } from 'node:test';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { styled } from 'styled-components';

mock.module('styled-components', { defaultExport: styled });
const { default: TemplateCard } = await import(
  new URL(
    './lib/components/templates/card.es.js',
    import.meta.resolve('@tokenflash/core-ui')
  ).href
);
mock.module('@tokenflash/core-ui', {
  namedExports: { TemplateCard, IconFont: () => null }
});
mock.module('@ant-design/icons', {
  namedExports: { CheckOutlined: () => null }
});
mock.module('@umijs/max', {
  namedExports: {
    useIntl: () => ({ formatMessage: ({ id }: { id: string }) => id })
  }
});
mock.module('antd', {
  namedExports: { Tooltip: ({ children }: any) => children }
});
const { default: Catalog } = await import('../provider-catalog');

for (const language of ['zh-CN', 'en-US', 'ja-JP', 'ko-KR']) {
  test(
    language + ' hardware cards announce their type and selection state',
    async () => {
      const { default: messages } = await import(
        `@/locales/${language}/clusters.ts`
      );
      const cpu = messages['clusters.addworker.cpuNode'];
      assert.ok(cpu.startsWith('CPU '));
      assert.ok(
        messages['clusters.addworker.noWorkerSelected.error'].includes(cpu)
      );
      const dataList = [
        { key: 'nvidia', label: 'NVIDIA', hiddenTitle: true },
        { key: 'cpu', label: cpu, hiddenTitle: true },
        { key: 'amd', label: 'AMD', hiddenTitle: true, disabled: true }
      ];
      for (const selected of [[], ['cpu'], ['nvidia', 'cpu']]) {
        const html = renderToStaticMarkup(
          createElement(Catalog, {
            dataList,
            current: selected,
            clickable: true,
            height: 60
          })
        );
        const dom = new JSDOM(html);
        const buttons = Array.from(
          dom.window.document.querySelectorAll('[role=button]')
        );
        assert.equal(buttons.length, 2);
        for (const [i, button] of buttons.entries()) {
          assert.equal(button.getAttribute('aria-label'), dataList[i].label);
          assert.equal(
            button.getAttribute('aria-pressed'),
            String(selected.includes(dataList[i].key))
          );
          assert.equal(button.getAttribute('tabindex'), '0');
        }
        dom.window.close();
      }
    }
  );
}
