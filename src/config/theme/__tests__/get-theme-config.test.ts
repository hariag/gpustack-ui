import { theme } from 'antd';
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { COLOR_PRIMARY } from '../constants';
import getThemeConfig from '../get-theme-config';

test('applies custom colorLink independently from colorPrimary in light and dark themes', () => {
  for (const mode of ['light', 'realDark'] as const) {
    const config = getThemeConfig({
      theme: mode,
      colorPrimary: '#2BE613',
      colorLink: '#F44308'
    });

    assert.equal(config.token?.colorPrimary, '#2BE613');
    assert.equal(config.token?.colorLink, '#F44308');

    const defaultToken = theme.getDesignToken(
      getThemeConfig({
        theme: mode,
        colorPrimary: '#2BE613'
      })
    );
    const customToken = theme.getDesignToken(config);

    assert.notEqual(customToken.colorLink, defaultToken.colorLink);
    assert.notEqual(customToken.colorLink, customToken.colorPrimary);
    assert.notEqual(customToken.colorLinkHover, defaultToken.colorLinkHover);
  }
});

test('light and dark palettes have stable, separate component variable keys', () => {
  const light = getThemeConfig({ theme: 'light' }).cssVar;
  const dark = getThemeConfig({ theme: 'realDark' }).cssVar;
  assert.ok(light && typeof light === 'object' && light.key);
  assert.ok(dark && typeof dark === 'object' && dark.key);
  assert.notEqual(light.key, dark.key);
  assert.deepEqual(getThemeConfig({ theme: 'light' }).cssVar, light);
});

test('keeps the default TokenFlash link and primary colors when overrides are empty', () => {
  const config = getThemeConfig({
    theme: 'light',
    colorPrimary: '',
    colorLink: ''
  });

  assert.equal(config.token?.colorPrimary, COLOR_PRIMARY);
  assert.equal(theme.getDesignToken(config).colorLink, '#254ed0');
});
