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
  const atomWrites: Array<{ atom: any; value: any }> = [];
  runInNewContext(outputText, {
    exports,
    window: dom.window,
    document: dom.window.document,
    require: (id: string) => {
      if (id === '@/atoms/utils') {
        return {
          __esModule: true,
          setAtomStorage: (atom: any, value: any) => {
            atomWrites.push({ atom, value });
          }
        };
      }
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
  return {
    exports,
    window: dom.window,
    document: dom.window.document,
    atomWrites
  };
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
    document.documentElement.style.getPropertyValue('--tokenflash-brand-primary'),
    '#ff0000'
  );
  assert.equal(
    document.documentElement.style.getPropertyValue('--tokenflash-brand-link'),
    '#00ff00'
  );
  assert.equal(
    document.documentElement.style.getPropertyValue('--tokenflash-brand-accent'),
    '#0000ff'
  );
  assert.equal(
    document.getElementById('tokenflash-branding-css')?.textContent,
    '.brand { color: red; }'
  );
  assert.ok(
    document
      .querySelector('link[rel*="icon"]')
      ?.getAttribute('href')
      ?.endsWith('/v2/branding/assets/favicon')
  );
});

test('refreshBranding commits merged remote branding into brandingAtom', async () => {
  const { exports, atomWrites } = loadBranding({
    remote: { product_name: 'RemoteBrand', color_primary: '#123456' }
  });
  const merged = await exports.refreshBranding();
  assert.equal(merged.product_name, 'RemoteBrand');
  assert.equal(atomWrites.length, 1);
  assert.equal(atomWrites[0].atom, exports.brandingAtom);
  assert.equal(atomWrites[0].value.product_name, 'RemoteBrand');
});

test('applyBrandingToDocument resets deleted custom favicon back to default mark', () => {
  const { exports, document } = loadBranding();
  exports.applyBrandingToDocument({
    ...exports.DEFAULT_BRANDING,
    assets: { favicon: '/v2/branding/assets/favicon?v=abc123' }
  });
  assert.ok(
    document
      .querySelector('link[rel*="icon"]')
      ?.getAttribute('href')
      ?.includes('/v2/branding/assets/favicon?v=abc123')
  );

  exports.applyBrandingToDocument({
    ...exports.DEFAULT_BRANDING,
    assets: { favicon: null }
  });
  assert.equal(
    document.querySelector('link[rel*="icon"]')?.getAttribute('href'),
    '/static/tokenflash/mark.svg'
  );
});
