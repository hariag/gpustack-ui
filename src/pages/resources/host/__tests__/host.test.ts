import assert from 'node:assert/strict';
import test from 'node:test';
import type { Item, Snapshot } from '../host';
import {
  bytes,
  csvText,
  isWindow,
  linkSpeed,
  numberText,
  percent,
  primary,
  sum,
  timestamp,
  used
} from '../host';

function item(key: string, metrics: Item['metrics']): Item {
  return { key, metrics, series: {}, cores: {}, labels: {} };
}

test('host charts accept only supported windows', () => {
  for (const window of ['15m', '1h', '6h', '24h', '7d'])
    assert.ok(isWindow(window));
  for (const invalid of [
    undefined,
    null,
    '',
    '30d',
    '-1h',
    '1h&worker=2',
    '15M'
  ])
    assert.equal(isWindow(invalid), false);
});

test('absent telemetry is distinct from zero and from small observed rates', () => {
  assert.equal(percent(0), '0%');
  assert.equal(percent(null), '—');
  assert.equal(numberText(NaN), '—');
  assert.equal(bytes(undefined, true), '—');
  assert.equal(bytes(-1), '—');
  assert.equal(bytes(0), '0 B');
  assert.equal(bytes(1024 ** 4), '1 TiB');
  assert.equal(bytes(2 * 1024 ** 2, true), '2 MiB/s');
  assert.equal(numberText(0.01), '<0.1');
  assert.equal(linkSpeed(0), '—');
  assert.equal(linkSpeed(Infinity), '—');
  assert.equal(linkSpeed(12500000), '100 Mbps');
  assert.equal(linkSpeed(1250000000), '10 Gbps');
  assert.equal(timestamp(null), '—');
  assert.equal(sum(0, 1), 1);
  assert.equal(sum(1, undefined), undefined);
});

test('usage is based on free space, without counting the reserved block pool as used', () => {
  assert.equal(
    used({
      filesystem_size_bytes: 100,
      filesystem_free_bytes: 30,
      filesystem_avail_bytes: 23
    }),
    70
  );
  assert.equal(used({ filesystem_size_bytes: 100 }), undefined);
  assert.equal(
    used({ filesystem_size_bytes: 100, filesystem_free_bytes: 101 }),
    0
  );
});

test('device selection keeps a valid choice and otherwise finds a useful fallback without sorting inventory', () => {
  const mounts = [
    item('/boot', {}),
    item('/', { usage: 60 }),
    item('/data', { usage: 86 })
  ];
  assert.equal(primary('storage', mounts)?.key, '/data');
  assert.equal(primary('storage', mounts, '/')?.key, '/');
  assert.equal(primary('storage', mounts, '/removed')?.key, '/data');
  assert.deepEqual(
    mounts.map((r) => r.key),
    ['/boot', '/', '/data']
  );
  const links = [
    item('eno1', { network_up: 0 }),
    item('eno2', { network_up: 1 })
  ];
  assert.equal(primary('network', links)?.key, 'eno2');
  assert.equal(primary('network', links, 'eno1')?.key, 'eno1');
  assert.equal(primary('cpu', []), undefined);
});

test('CSV includes UTC timestamps and all samples, escaping formula prefixes and quotes', () => {
  const row = item('  =unsafe,"id"', {});
  row.series = {
    usage: [
      [1, 0],
      [2, 78]
    ]
  };
  const body = csvText('+worker', {
    kind: 'network',
    items: [row]
  } as Snapshot);
  const lines = body.split('\r\n');
  assert.equal(lines.length, 3);
  assert.ok(lines[0].startsWith('\uFEFF"worker"'));
  assert.equal(
    lines[1],
    `"'+worker","network","'  =unsafe,""id""","usage","1970-01-01T00:00:01.000Z","0"`
  );
  assert.ok(lines[2].endsWith('"1970-01-01T00:00:02.000Z","78"'));
});
