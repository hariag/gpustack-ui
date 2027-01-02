import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { test } from 'node:test';
import zh from '../../locales/zh-CN/users';
import { loginCapabilities } from '../../pages/login/components/capabilities';
import {
  brandArtwork,
  COMPANY_WEBSITE,
  PRODUCT_NAME,
  PRODUCT_TAGLINE,
  productLink,
  productNotice
} from '../brand';

test('both themes include the same TokenFlash mark and a readable wordmark', () => {
  for (const dark of [false, true]) {
    for (const asset of Object.values(brandArtwork(dark))) {
      assert.ok(existsSync('public' + asset));
      const svg = readFileSync('public' + asset, 'utf8');
      assert.ok(svg.includes('<title>' + PRODUCT_NAME + '</title>'));
      assert.match(svg, /<path /);
      assert.doesNotMatch(svg, /<text|<image|<script/i);
    }
  }
  assert.equal(PRODUCT_NAME, 'TokenFlash');
  assert.equal(PRODUCT_TAGLINE, 'Fast Inference. Tokens at Scale.');
});

test('outbound legacy project links go to the company and other destinations stay intact', () => {
  for (const href of [
    'https://TokenFlash.ai/enterprise',
    'https://docs.tokenflash.ai/zh/latest/',
    'https://github.com/tokenflash/tokenflash/issues/1?source=site',
    'https://huggingface.co/tokenflash/model',
    'https://modelscope.cn/models/tokenflash/repo',
    'https://hub.docker.com/r/tokenflash/tokenflash',
    'https://pypi.org/project/tokenflash/',
    'https://quay.io/repository/tokenflash/worker'
  ])
    assert.equal(productLink(href), 'https://www.fanttec.com/');
  for (const href of [
    COMPANY_WEBSITE,
    '/help/zh/faq/',
    'https://example.org/?q=tokenflash.ai',
    'https://github.com/tokenflash-user/project',
    'https://modelscope.cn/models/other/tokenflash',
    'https://docs.vllm.ai/en/',
    'https://mytokenflash.ai/'
  ])
    assert.equal(productLink(href), href);
});

test('catalog availability notices use the product name in either locale', () => {
  assert.equal(productNotice('TokenFlash 企业版可用'), 'TokenFlash 企业版可用');
  assert.equal(
    productNotice('Available in TokenFlash Enterprise'),
    'Available in TokenFlash Enterprise'
  );
  assert.equal(productNotice(''), '');
  assert.equal(productNotice('Mooncake Store'), 'Mooncake Store');
});

test('product notices keep technical commands usable', () => {
  assert.equal(
    productNotice('TokenFlash Server · TokenFlash.ai'),
    'TokenFlash Server · 范特科技'
  );
  assert.equal(
    productNotice('See https://docs.tokenflash.ai/guides/'),
    'See ' + COMPANY_WEBSITE
  );
  const cmd = 'TOKENFLASH_TIMEZONE /var/lib/tokenflash/cache tokenflash-server';
  assert.equal(productNotice(cmd), cmd);
  const protocol = 'worker.tokenflash.ai/v1 X-TokenFlash-Source';
  assert.equal(productNotice(protocol), protocol);
});

test('the Chinese sign-in headline and product description match the approved wording', () => {
  assert.equal(
    zh['users.login.headline'].replace(/<\/?accent>/g, ''),
    '一瞬千言'
  );
  assert.equal(zh['users.login.positioning'], '高性能词元工厂');
});

test('the login page groups all nine capabilities by service in reading order', () => {
  assert.deepEqual(
    loginCapabilities.map(({ title, items }) => [
      zh[title],
      ...items.map((id) => zh[id])
    ]),
    [
      ['算力服务', '算力纳管', '算力调度', '异构编排'],
      ['模型服务', '模型部署', '模型评测', '推理优化'],
      ['运营服务', '访问控制', '计量计费', '安全审计']
    ]
  );
});
