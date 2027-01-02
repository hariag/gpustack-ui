import assert from 'node:assert/strict';
import { test } from 'node:test';
import enAssistant from '../en-US/assistant';
import jaAssistant from '../ja-JP/assistant';
import koAssistant from '../ko-KR/assistant';
import langConfigMap from '../lang-config-map';
import { getUiLocale, isUiLocale, resolveUiLocale } from '../ui-locale';
import zhAssistant from '../zh-CN/assistant';

test('the console offers Simplified Chinese, Japanese, Korean and English in order', () => {
  assert.deepEqual(Object.keys(langConfigMap), [
    'zh-CN',
    'ja-JP',
    'ko-KR',
    'en-US'
  ]);
  assert.deepEqual(
    Object.values(langConfigMap).map((item) => item.label),
    ['简体中文', '日本語', '한국어', 'English']
  );
  assert.equal(isUiLocale('de-DE'), false);
  assert.equal(isUiLocale('constructor'), false);
  assert.equal(isUiLocale('ja-JP'), true);
});

test('saved choices accept regional and legacy locale spellings', () => {
  assert.equal(resolveUiLocale('ja-JP'), 'ja-JP');
  assert.equal(resolveUiLocale('zh-Hans'), 'zh-CN');
  assert.equal(resolveUiLocale('EN_gb'), 'en-US');
  assert.equal(resolveUiLocale('ko_KR'), 'ko-KR');
});

test('a new profile or retired locale opens in Simplified Chinese', () => {
  for (const tag of ['de-DE', null, '', 'not-a-locale']) {
    assert.equal(resolveUiLocale(tag), 'zh-CN');
  }
});

test('stale saved locale is migrated once and read-only storage is tolerated', () => {
  const previous = Object.getOwnPropertyDescriptor(globalThis, 'window');
  let saved = 'es-ES';
  const updated: string[] = [];
  const storage = {
    getItem: () => saved,
    setItem: (key: string, value: string) => {
      assert.equal(key, 'umi_locale');
      saved = value;
      updated.push(value);
    }
  };
  try {
    Object.defineProperty(globalThis, 'window', {
      configurable: true,
      value: { localStorage: storage }
    });
    const tag = getUiLocale();
    assert.ok(isUiLocale(tag));
    assert.equal(getUiLocale(), tag);
    assert.deepEqual(updated, [tag]);
    saved = 'fr';
    storage.setItem = () => {
      throw new Error('read-only');
    };
    assert.equal(getUiLocale(), tag);
    storage.getItem = () => {
      throw new Error('unavailable');
    };
    assert.equal(getUiLocale(), tag);
  } finally {
    if (previous) Object.defineProperty(globalThis, 'window', previous);
    else Reflect.deleteProperty(globalThis, 'window');
  }
});

test('the assistant offers the same four languages and automatic replies', () => {
  for (const labels of [zhAssistant, jaAssistant, koAssistant, enAssistant]) {
    assert.ok(labels['assistant.hub.auto']);
    assert.equal(labels['assistant.hub.zh'], '中文');
    assert.equal(labels['assistant.hub.ja'], '日本語');
    assert.equal(labels['assistant.hub.ko'], '한국어');
    assert.equal(labels['assistant.hub.en'], 'English');
  }
});
