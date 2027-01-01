import assert from 'node:assert/strict';
import { test } from 'node:test';
import { resolveLoginBranding } from '../utils/branding';

test('default branding preserves origin/new-ui split layout and artwork', () => {
  const result = resolveLoginBranding(
    {
      product_name: 'TokenFlash',
      product_tagline: 'AI Platform',
      company_name: 'FANTTEC',
      login_layout: 'split',
      login_title: null,
      login_subtitle: null,
      show_login_footer: true,
      assets: {}
    },
    false,
    {
      productName: 'TokenFlash',
      tagline: 'AI Platform',
      wordmark: '/default-wordmark-light.svg'
    }
  );

  assert.equal(result.isCentered, false);
  assert.equal(result.showDefaultArtwork, true);
  assert.equal(result.showFooter, true);
  assert.equal(result.logoSrc, '/default-wordmark-light.svg');
  assert.equal(result.loginBg, null);
  assert.equal(result.loginTitle, null);
  assert.equal(result.loginSubtitle, null);
});

test('custom branding activates centered layout, dark logo, background, and copy', () => {
  const result = resolveLoginBranding(
    {
      product_name: 'Acme AI',
      product_tagline: 'Private Cloud',
      company_name: 'Acme',
      login_layout: 'centered',
      login_title: 'Welcome to Acme',
      login_subtitle: 'Enterprise Inference',
      show_login_footer: false,
      assets: {
        logo_dark: '/v2/branding/assets/logo_dark',
        login_bg: '/v2/branding/assets/login_bg'
      }
    },
    true,
    {
      productName: 'TokenFlash',
      tagline: 'AI Platform',
      wordmark: '/default-wordmark-dark.svg'
    }
  );

  assert.equal(result.isCentered, true);
  assert.equal(result.showDefaultArtwork, false);
  assert.equal(result.showFooter, false);
  assert.equal(result.logoSrc, '/v2/branding/assets/logo_dark');
  assert.equal(result.loginBg, '/v2/branding/assets/login_bg');
  assert.equal(result.productName, 'Acme AI');
  assert.equal(result.tagline, 'Private Cloud');
  assert.equal(result.loginTitle, 'Welcome to Acme');
  assert.equal(result.loginSubtitle, 'Enterprise Inference');
});
