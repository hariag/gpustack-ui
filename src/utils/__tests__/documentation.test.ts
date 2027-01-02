import assert from 'node:assert/strict';
import { test } from 'node:test';
import createProxyTable from '../../../config/proxy';
import { documentationPaths } from '../../constants/documentation';
import { getDocumentationUrl } from '../documentation';

for (const [locale, prefix] of [
  ['en-US', ''],
  ['zh-CN', 'zh/'],
  ['ja-JP', 'ja/'],
  ['ko-KR', 'ko/'],
  ['de-DE', ''],
  ['', '']
]) {
  test(`documentation follows ${locale || 'an unsupported empty locale'}`, () => {
    assert.equal(getDocumentationUrl('', locale), `/help/${prefix}`);
    assert.equal(
      getDocumentationUrl('user-guide/usage/?q=GPU%20memory#limits', locale),
      `/help/${prefix}user-guide/usage/?q=GPU%20memory#limits`
    );
  });
}

test('the development proxy serves bundled help pages from the API host', () => {
  const target = 'http://localhost:8080';
  const help = createProxyTable(target)['/help'] as {
    target: string;
    pathRewrite: (path: string) => string;
  };
  assert.equal(help?.target, target);
  const path = getDocumentationUrl(documentationPaths.resetPassword, 'zh-CN');
  assert.equal(help.pathRewrite(path), path);
});

test('relative documentation keeps page paths, queries, and fragments', () => {
  assert.equal(
    getDocumentationUrl(
      'troubleshooting/?h=reset#reset-admin-password',
      'ja-JP'
    ),
    '/help/ja/troubleshooting/?h=reset#reset-admin-password'
  );
  assert.equal(
    getDocumentationUrl('installation/air-gapped/#container-images', 'zh-CN'),
    '/help/zh/installation/air-gapped/#container-images'
  );
});

for (const path of [
  '12-factor-app/',
  '3d-models/',
  '2.3/upgrade/?q=GPU%20memory#overview',
  'v2-topic/'
]) {
  test(`documentation preserves numeric or version-like page path ${path}`, () => {
    for (const [locale, prefix] of [
      ['en-US', ''],
      ['zh-CN', 'zh/'],
      ['ja-JP', 'ja/'],
      ['ko-KR', 'ko/'],
      ['de-DE', '']
    ]) {
      assert.equal(getDocumentationUrl(path, locale), `/help/${prefix}${path}`);
    }
  });
}

test('shared documentation entries keep their page, query, and fragment', () => {
  for (const [name, path] of Object.entries(documentationPaths)) {
    assert.equal(getDocumentationUrl(path, 'ja-JP'), `/help/ja/${path}`, name);
  }
});

test('a documentation root preserves its query and fragment', () => {
  assert.equal(
    getDocumentationUrl('?q=GPU%20memory#overview', 'ja-JP'),
    '/help/ja/?q=GPU%20memory#overview'
  );
  assert.equal(getDocumentationUrl('#overview', 'zh-CN'), '/help/zh/#overview');
});

test('the help menu only offers maintained documentation entries', () => {
  assert.ok(!Object.hasOwn(documentationPaths, 'imageSelector'));
});
