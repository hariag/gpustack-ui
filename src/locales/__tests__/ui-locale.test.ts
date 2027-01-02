import assert from 'node:assert/strict';
import { test } from 'node:test';
import langConfigMap from '../lang-config-map';
import { getUiLocale, isUiLocale, resolveUiLocale } from '../ui-locale';

test('the console offers Simplified Chinese, Japanese and English in order', () => {
  assert.deepEqual(Object.keys(langConfigMap), ['zh-CN', 'ja-JP', 'en-US']);
  assert.deepEqual(
    Object.values(langConfigMap).map((item) => item.label),
    ['简体中文', '日本語', 'English']
  );
  assert.equal(isUiLocale('de-DE'), false);
  assert.equal(isUiLocale('constructor'), false);
  assert.equal(isUiLocale('ja-JP'), true);
});

test('a supported saved preference takes precedence over the browser', () => {
  assert.equal(resolveUiLocale('ja-JP', ['en-US']), 'ja-JP');
  assert.equal(resolveUiLocale('zh-Hans', ['ja-JP']), 'zh-CN');
  assert.equal(resolveUiLocale('EN_gb', ['ja-JP']), 'en-US');
});

test('an unavailable language follows browser preferences before the default', () => {
  assert.equal(resolveUiLocale('de-DE', ['fr', 'ja']), 'ja-JP');
  assert.equal(resolveUiLocale(null, ['zh-TW']), 'zh-CN');
  assert.equal(resolveUiLocale('', []), 'en-US');
  assert.equal(resolveUiLocale('not-a-locale', ['de-DE']), 'en-US');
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
