import assert from 'node:assert/strict';
import { test } from 'node:test';
import { resolveUserSettings, type UserSettings } from '../user-preferences';

const defaults: UserSettings = {
  mode: 'auto',
  theme: 'light',
  isDarkTheme: false,
  collapsed: false,
  colorPrimary: '#345af0'
};
test('partial first-login preferences keep a selectable theme and sidebar state', () => {
  const state = resolveUserSettings(defaults, { hideAddResourceModal: false });
  assert.deepEqual(state, {
    ...defaults,
    hideAddResourceModal: false,
    colorLink: undefined
  });
  for (const raw of [null, false, [], 42, 'broken'])
    assert.equal(resolveUserSettings(defaults, raw), defaults);
});
test('legacy explicit theme and organization colors survive a new session', () => {
  const saved = resolveUserSettings(defaults, {
    theme: 'realDark',
    colorPrimary: '#556688',
    colorLink: '#4477ff',
    collapsed: true
  });
  assert.equal(saved.mode, 'realDark');
  assert.equal(saved.isDarkTheme, true);
  assert.equal(saved.colorLink, '#4477ff');
  assert.equal(saved.colorPrimary, '#556688');
  assert.equal(saved.collapsed, true);
});
test('following the system is independent of the last effective palette', () => {
  const saved = resolveUserSettings(defaults, {
    mode: 'auto',
    theme: 'realDark',
    isDarkTheme: false
  });
  assert.equal(saved.mode, 'auto');
  assert.equal(saved.theme, 'realDark');
  assert.equal(saved.isDarkTheme, true);
  assert.equal(
    resolveUserSettings(defaults, { mode: 'light', theme: 'realDark' })
      .isDarkTheme,
    false
  );
  assert.equal(
    resolveUserSettings(defaults, { mode: 'old', theme: 'unknown' }).mode,
    'auto'
  );
});
