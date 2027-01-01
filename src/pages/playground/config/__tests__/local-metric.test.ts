import assert from 'node:assert/strict';
import { test } from 'node:test';
import { localMetricReply } from '../inference-examples';
const name = 'cache_hit_rate';
const active = new Set([name]);
const call = (name: string, args: unknown) =>
  '<tool_call>' + JSON.stringify({ name, arguments: args }) + '</tool_call>';
const valid = call(name, { input_tokens: 512, cached_tokens: 128 });

test('a text-only numeric example becomes a checked local answer', () => {
  assert.equal(
    localMetricReply(valid, active),
    '**25%**\n\n`cache_hit_rate` · 128 ÷ 512 × 100'
  );
  assert.match(localMetricReply('<think></think>\n' + valid, active)!, /25%/);
  assert.match(
    localMetricReply(
      call('mean_latency', { total_latency_ms: 360, requests: 3 }),
      new Set(['mean_latency'])
    )!,
    /120 ms/
  );
  assert.match(
    localMetricReply(
      call('token_throughput', { output_tokens: 480, generation_ms: 8000 }),
      new Set(['token_throughput'])
    )!,
    /60 tokens\/s/
  );
});
test('ignore disabled tools, non-numeric calls, mixed prose and invalid quantities', () => {
  assert.equal(localMetricReply(valid), undefined);
  assert.equal(localMetricReply(valid, new Set(['mean_latency'])), undefined);
  for (const text of [
    'prefix' + valid,
    valid + ' suffix',
    valid + valid,
    valid.slice(0, -1),
    '<think>' + valid,
    call(name, { input_tokens: 1, cached_tokens: 5 }),
    call(name, { input_tokens: 1, cached_tokens: 1, other: 1 }),
    call(name, [5, 1]),
    call('get_weather', {}),
    call('calculator', { expression: '1+1' }),
    call('search', {})
  ]) {
    assert.equal(
      localMetricReply(
        text,
        new Set([name, 'get_weather', 'calculator', 'search'])
      ),
      undefined
    );
  }
});
