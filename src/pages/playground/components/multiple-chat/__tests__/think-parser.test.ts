import assert from 'node:assert/strict';
import { test } from 'node:test';
import { localMetricReply } from '../../../config/inference-examples';
import parse from '../think-parser';

test('a completed calculation fully replaces a longer streamed envelope', () => {
  const raw =
    '<think>stage</think><tool_call>{"name":"cache_hit_rate","arguments":{"cached_tokens":128,"input_tokens":512}}</tool_call>';
  const ready = localMetricReply(raw, new Set(['cache_hit_rate']));
  assert.ok(ready);
  assert.match(parse(raw.slice(0, -15)).result, /^<tool_call>/);
  const snapshot = parse(ready);
  assert.equal(snapshot.thought, '');
  assert.equal(snapshot.isThinking, false);
  assert.equal(
    snapshot.result,
    '**25%**\n\n`cache_hit_rate` · 128 ÷ 512 × 100'
  );
  assert.equal(parse('Done').result, 'Done');
  assert.equal(parse('').result, '');
});
test('opening or closing delimiters may straddle any two updates', () => {
  const raw = 'left<think>one</think>mid<think>two</think>right';
  for (let i = 1; i < raw.length; i++) {
    parse(raw.slice(0, i));
    assert.deepEqual(parse(raw), {
      thought: 'onetwo',
      result: 'leftmidright',
      isThinking: false
    });
  }
  assert.deepEqual(parse('before<think>stage'), {
    thought: 'stage',
    result: 'before',
    isThinking: true
  });
  assert.deepEqual(parse('stage</think>after'), {
    thought: 'stage',
    result: 'after',
    isThinking: false
  });
});
test('ordinary text and tool-like content stay literal in the renderer', () => {
  const text = 'x < 5 & <tag>文档</tag>\n<tool_call>not JSON</tool_call>';
  assert.deepEqual(parse(text), {
    thought: '',
    result: text,
    isThinking: false
  });
});
