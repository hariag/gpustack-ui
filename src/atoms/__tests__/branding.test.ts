import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { runInNewContext } from 'node:vm';
import { JSDOM } from 'jsdom';
import ts from 'typescript';

function loadBranding(options?: {
  injected?: Record<string, any>;
  remote?: Record<string, any>;
}) {
  const source = readFileSync(
    new URL('../branding.ts', import.meta.url),
    'utf8'
  );
  const { outputText } = ts.transpileModule(source, {
    compilerOptions: {
      module: ts.ModuleKind.CommonJS,
      esModuleInterop: true
    }
  });
  const dom = new JSDOM('<!doctype html><html><head></head><body></body></html>', {
    url: 'https://console.example.com'
  });
  if (options?.injected) {
    (dom.window as any).__TOKENFLASH_BRANDING__ = options.injected;
  }
  const exports: any = {};
  runInNewContext(outputText, {
    exports,
    window: dom.window,
    document: dom.window.document,
    require: (id: string) => {
      if (id === '@/constants/brand') {
        return {
          __esModule: true,
          COMPANY_WEBSITE: 'https://example.com',
          PRODUCT_NAME: 'DefaultProduct',
          PRODUCT_TAGLINE: 'DefaultTagline'
        };
      }
      if (id === '@/services/enterprise/apis') {
        return {
          __esModule: true,
          queryBranding: async () => options?.remote
        };
      }
      if (id === 'jotai') {
        return { __esModule: true, atom: (v: any) => ({ init: v }) };
      }
      throw new Error(`Unexpected import: ${id}`);
    }
  });
  return { exports, window: dom.window, document: dom.window.document };
}

test('readInitialBranding prefers window.__TOKENFLASH_BRANDING__', () => {
  const { exports } = loadBranding({
    injected: { product_name: 'AcmeAI', color_primary: '#112233' }
  });
  const branding = exports.readInitialBranding();
  assert.equal(branding.product_name, 'AcmeAI');
  assert.equal(branding.color_primary, '#112233');
  assert.equal(branding.company_name, 'FANTTEC');
});

test('applyBrandingToDocument updates title, favicon, CSS vars, and custom CSS', () => {
  const { exports, document } = loadBranding();
  exports.applyBrandingToDocument({
    ...exports.DEFAULT_BRANDING,
    product_name: 'MyBrand',
    color_primary: '#ff0000',
    color_link: '#00ff00',
    color_accent: '#0000ff',
    custom_css: '.brand { color: red; }',
    assets: { favicon: '/v2/branding/assets/favicon' }
  });
  assert.equal(document.title, 'MyBrand');
  assert.equal(
    document.documentElement.style.getPropertyValue('--gpustack-brand-primary'),
    '#ff0000'
  );
  assert.equal(
    document.documentElement.style.getPropertyValue('--gpustack-brand-link'),
    '#00ff00'
  );
  assert.equal(
    document.documentElement.style.getPropertyValue('--gpustack-brand-accent'),
    '#0000ff'
  );
  assert.equal(
    document.getElementById('gpustack-branding-css')?.textContent,
    '.brand { color: red; }'
  );
  assert.ok(
    document
      .querySelector('link[rel*="icon"]')
      ?.getAttribute('href')
      ?.endsWith('/v2/branding/assets/favicon')
  );
});
