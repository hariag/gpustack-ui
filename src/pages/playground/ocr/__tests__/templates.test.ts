import assert from 'node:assert/strict';
import test from 'node:test';
import en from '../../../../locales/en-US/playground';
import ja from '../../../../locales/ja-JP/playground';
import ko from '../../../../locales/ko-KR/playground';
import zh from '../../../../locales/zh-CN/playground';
import {
  buildVLMChatRequest,
  getOCRPreviewPageNumbers
} from '../../config/ocr';

test('OCR templates are localized and preserve the image token for inference', () => {
  const texts = new Set<string>();
  for (const lang of [en, ja, ko, zh]) {
    for (const id of ['plain', 'markdown', 'tables', 'json'] as const) {
      const text = lang[`playground.ocr.prompt.${id}`];
      assert.ok(text.trim().length > 12);
      assert.ok(!texts.has(text));
      texts.add(text);
      const { body } = buildVLMChatRequest({
        model: 'ocr-test',
        profile: 'deepseek',
        taskPrompt: text,
        images: ['data:image/png;base64,AA==']
      });
      assert.equal(body.messages[0].content[0].text, '<image>\n' + text);
    }
    assert.match(lang['playground.ocr.fileLimit'], /32\s?MiB/);
    assert.match(lang['playground.ocr.imageLimit'], /32\s?MiB/);
  }
  assert.equal(texts.size, 16);
  assert.deepEqual(getOCRPreviewPageNumbers('1-3,5', 9), [1, 2, 3, 5]);
});
