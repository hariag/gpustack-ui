import { JSDOM } from 'jsdom';
import assert from 'node:assert/strict';
import test from 'node:test';
import { ocrPreviewSections } from '../table';

test('MinerU preview keeps prose, table text and spans without importing HTML nodes', () => {
  const { window } = new JSDOM('');
  const initial = Object.getOwnPropertyDescriptor(globalThis, 'DOMParser');
  Object.defineProperty(globalThis, 'DOMParser', {
    value: window.DOMParser,
    configurable: true
  });
  try {
    const markup =
      '<table><tr><th colspan="2">范特 & TokenFlash</th></tr><tr><td rowspan="999999" style="color:red">01</td><td>词元<br>工厂</td></tr></table>';
    const result = ocrPreviewSections('说明\n' + markup + '\n结束');
    assert.deepEqual(result, [
      '说明\n',
      [
        [{ text: '范特 & TokenFlash', rows: 1, cols: 2, header: true }],
        [
          { text: '01', rows: 1, cols: 1, header: false },
          { text: '词元\n工厂', rows: 1, cols: 1, header: false }
        ]
      ],
      '\n结束'
    ]);
    const raw = '```html\n' + markup + '\n```';
    assert.deepEqual(ocrPreviewSections(raw), [raw]);
    const broken = '<table><tr><td>未完成</tr></table>';
    assert.deepEqual(ocrPreviewSections(broken), [broken]);
    assert.deepEqual(ocrPreviewSections('简单文档'), ['简单文档']);
  } finally {
    if (initial) Object.defineProperty(globalThis, 'DOMParser', initial);
    else Reflect.deleteProperty(globalThis, 'DOMParser');
    window.close();
  }
});
