import assert from 'node:assert/strict';
import { test } from 'node:test';
import { visibleGroup } from '../sider-menu-accordion';

const items = [
  { key: 'home', path: '/dashboard' },
  { key: 'play', children: [{ path: '/chat' }] },
  { key: 'models', children: [{ path: '/list', subMenu: ['/item'] }] },
  { path: '/gateway', children: [{ path: '/gateway/routes' }] }
];

test('only one group is expanded, including when the old group owns the current page', () => {
  assert.equal(visibleGroup(items, '/dashboard'), null);
  assert.equal(visibleGroup(items, '/chat'), 'play');
  assert.equal(visibleGroup(items, '/chat', 'models'), 'models');
  assert.equal(visibleGroup(items, '/list', '/gateway'), '/gateway');
  assert.equal(visibleGroup(items, '/list', null), null);
});
test('navigation follows the current child and stale group keys cannot reveal hidden links', () => {
  assert.equal(visibleGroup(items, '/item'), 'models');
  assert.equal(visibleGroup(items.slice(0, 2), '/chat', 'models'), 'play');
  assert.equal(visibleGroup(items.slice(0, 2), '/item', 'models'), null);
  assert.equal(visibleGroup([], '/item'), null);
});
