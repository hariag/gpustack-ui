import assert from 'node:assert/strict';
import { test } from 'node:test';
import {
  atBeijing,
  baseScale,
  beijing,
  CARD,
  cleanTerm,
  demoScenario,
  fromOffer,
  getPeak,
  IMAGE,
  includedQuantity,
  lang,
  MACHINE,
  makeTerm,
  priceError,
  quantity,
  REQUEST,
  rightsFor,
  SCENARIOS,
  STORAGE,
  TOKENS,
  unit,
  windowText
} from '../tariffs';

const zh = lang('zh-CN');
const owner = {
  kind: 'organization',
  id: 11,
  name: 'qa',
  role: 'owner'
} as const;
test('pricing controls never rely on broad organization privileges', () => {
  assert.deepEqual(rightsFor(false, owner), {
    write: false,
    manage: true,
    org: 11
  });
  assert.deepEqual(rightsFor(false, { ...owner, role: 'member' }), {
    write: false,
    manage: false,
    org: 11
  });
  assert.deepEqual(rightsFor(true, { kind: 'personal', name: 'me', id: 10 }), {
    write: false,
    manage: false,
    org: undefined
  });
  assert.deepEqual(rightsFor(true, { kind: 'platform_all' }), {
    write: true,
    manage: true,
    org: undefined
  });
  assert.deepEqual(rightsFor(true, owner), {
    write: true,
    manage: true,
    org: 11
  });
});
test('price unit changes never keep a token multiplier on cards or images', () => {
  assert.deepEqual(
    [MACHINE, CARD, REQUEST, IMAGE, STORAGE, ...TOKENS].map(baseScale),
    [3600, 3600, 1, 1, 3686400, 1000000, 1000000, 1000000]
  );
  assert.equal(unit(MACHINE, 3600, zh), '台时');
  assert.equal(unit(CARD, '3600.00000000', zh), '卡时');
  assert.equal(unit(IMAGE, 1, zh), '张');
  assert.equal(quantity('0.00000001'), '0.00000001');
  assert.equal(quantity('4000000.10'), '4,000,000.1');
});
test('explicit Beijing wall clock and weekday rule support midnight', () => {
  assert.equal(
    atBeijing(beijing('2027-01-31T16:00:00Z')),
    '2027-02-01T00:00:00+08:00'
  );
  assert.equal(
    windowText({ ...getPeak(5), start_hour: 22, end_hour: 6 }, zh),
    '周一至周五 22:00 – 次日 06:00'
  );
});
test('offers exclude account ids, usage history and hidden disabled values', () => {
  const rate = {
    ...makeTerm(REQUEST, '0.1'),
    id: 100,
    currency: 'CNY',
    enabled: false,
    scope_type: 'platform' as const,
    scope_id: 0,
    effective_from: '2027-01-01T00:00:00Z'
  };
  const trial = fromOffer(rate);
  assert.deepEqual(trial.items, [cleanTerm(rate)]);
  assert.equal(trial.events[0].requests, 1);
  assert.equal('id' in trial.items[0], false);
  assert.equal('scope_id' in trial.items[0], false);
  assert.equal('included_units' in trial.items[0], false);
});
test('conflicting billing bases are rejected per target, while three token prices can coexist', () => {
  const def = (m: string) => makeTerm(m, 1);
  assert.ok(priceError([def(CARD), def(MACHINE)], false, zh));
  assert.ok(priceError([def(REQUEST), def(IMAGE)], false, zh));
  assert.ok(priceError([def(REQUEST), def(TOKENS[0])], false, zh));
  assert.ok(priceError([def(CARD)], true, zh));
  assert.equal(
    priceError([def(REQUEST), makeTerm(IMAGE, 1, 'paint')], false, zh),
    ''
  );
  assert.equal(priceError(TOKENS.map(def), false, zh), '');
});
test('scenario amounts are calculated only by the server, no client totals or account access', () => {
  for (const id of SCENARIOS) {
    const scenario = demoScenario(id);
    assert.equal(
      priceError(scenario.items, scenario.monthly_fee != null, zh),
      ''
    );
    assert.equal('total_amount' in scenario, false);
    assert.equal('owner_principal_id' in scenario, false);
  }
  assert.deepEqual(
    demoScenario('requests').events,
    demoScenario('images').events
  );
  assert.deepEqual(
    demoScenario('machine').events,
    demoScenario('cards').events
  );
  const [busy, quiet] = demoScenario('peak').events;
  assert.deepEqual(quiet, demoScenario('tokens').events[0]);
  assert.deepEqual({ ...busy, at: quiet.at }, quiet);
  assert.notEqual(busy.at, quiet.at);
});

test('the sample rate cards keep real unit scales and separate the illustrative package', () => {
  assert.equal(demoScenario('machine').items[0].unit_price, '33.36');
  assert.equal(demoScenario('cards').items[0].unit_price, '6.90');
  assert.equal(demoScenario('requests').items[0].unit_scale, 1000);
  assert.equal(demoScenario('requests').items[0].unit_price, 5);
  assert.equal(demoScenario('images').items[0].unit_price, '0.10');
  const peak = demoScenario('peak');
  assert.deepEqual(
    peak.items.map((i) => i.unit_price),
    ['1', '0.02', '4']
  );
  assert.deepEqual(
    peak.items.map((i) => i.peak?.unit_price),
    ['2', '0.04', '8']
  );
  assert.ok(
    peak.items.every(
      (i) =>
        i.unit_scale === 1000000 &&
        i.peak?.start_hour === 14 &&
        i.peak.end_hour === 18
    )
  );
  const plan = demoScenario('plan');
  assert.equal(plan.monthly_fee, 39);
  const allowance = plan.items[0];
  assert.equal(
    Number(allowance.included_units) * Number(allowance.unit_scale),
    10000
  );
  assert.equal(includedQuantity(allowance, zh), '10,000 次');
  assert.equal(includedQuantity({ ...allowance, unit_scale: 1 }, zh), '');
  assert.equal(
    includedQuantity(
      {
        ...allowance,
        unit_scale: 1000000,
        meter_type: TOKENS[0],
        included_units: '123456789.00000001'
      },
      zh
    ),
    '123,456,789,000,000.01 Token'
  );
  assert.equal(
    includedQuantity(
      {
        ...allowance,
        unit_scale: 100,
        meter_type: IMAGE,
        included_units: '1.25'
      },
      zh
    ),
    '125 张'
  );
  assert.equal(plan.events[0].requests, 14000);
});
