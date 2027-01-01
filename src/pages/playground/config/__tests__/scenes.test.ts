import assert from 'node:assert/strict';
import test from 'node:test';
import { decisionSamples, embeddingSamples, rerankerSamples } from '../samples';
import { sceneOptions, suggestScene } from '../scenes';

test('all console languages have editable examples with distinct image and motion directions', () => {
  for (const lang of ['zh-CN', 'en-US', 'ja-JP', 'ru-RU', 'tr-TR']) {
    assert.equal(new Set(embeddingSamples[lang]).size, 5);
    assert.equal(new Set(rerankerSamples[lang].documents).size, 3);
    const decision = decisionSamples[lang];
    assert.equal(decision.criteria.length, 3);
    assert.ok(decision.state.messages[0].content && decision.instructions);
    const images = sceneOptions(lang, 'image');
    const videos = sceneOptions(lang, 'video');
    assert.deepEqual(
      images.map((i) => i.label),
      videos.map((i) => i.label)
    );
    assert.equal(new Set([...images, ...videos].map((i) => i.prompt)).size, 6);
    const draft = 'My original draft';
    assert.ok(suggestScene(lang, 'image', draft).startsWith(draft + '\n'));
    assert.notEqual(
      suggestScene(lang, 'video', videos[0].prompt),
      videos[0].prompt
    );
  }
});
