// These examples only consume numbers supplied by the user. They have no
// network access, cluster credentials or permission to read platform data.
export const inferenceExamples = [
  {
    name: 'token_throughput',
    description:
      'Calculate generated tokens per second from output tokens and generation time in milliseconds. Example: 480 tokens in 8000 ms.',
    numerator: 'output_tokens',
    denominator: 'generation_ms',
    unit: 'tokens/s',
    multiplier: 1000
  },
  {
    name: 'cache_hit_rate',
    description:
      'Calculate the percentage of input tokens served from cache. Example: 128 cached out of 512 input tokens.',
    numerator: 'cached_tokens',
    denominator: 'input_tokens',
    unit: '%',
    multiplier: 100
  },
  {
    name: 'mean_latency',
    description:
      'Calculate mean request latency in milliseconds from the sum of request durations and the count. Example: 360 ms over 3 requests.',
    numerator: 'total_latency_ms',
    denominator: 'requests',
    unit: 'ms',
    multiplier: 1
  }
];

export function runInferenceExample(
  example: (typeof inferenceExamples)[number],
  args: Record<string, unknown>
) {
  const { name, numerator, denominator, multiplier, unit } = example;
  const quantity = args[numerator];
  const base = args[denominator];
  if (
    Object.keys(args).length !== 2 ||
    typeof quantity !== 'number' ||
    !Number.isSafeInteger(quantity) ||
    quantity < 0 ||
    typeof base !== 'number' ||
    !Number.isSafeInteger(base) ||
    base <= 0 ||
    (name === 'cache_hit_rate' && quantity > base)
  ) {
    return {
      ok: false,
      isBuiltin: true,
      output: JSON.stringify({
        error: `Invalid ${numerator} or ${denominator}`
      })
    };
  }
  return {
    ok: true,
    isBuiltin: true,
    output: JSON.stringify({
      result: Number(((quantity / base) * multiplier).toFixed(3)),
      unit
    })
  };
}

/**
 * Some local model servers stream an unparsed function envelope as text.
 * Only evaluate these three pure numeric examples. Do not pass model text
 * to the general tool dispatcher or initiate a follow-up network request.
 */
export function localMetricReply(
  content: string,
  active?: ReadonlySet<string>
): string | undefined {
  if (!active?.size || content.length > 16384) return;
  const text = content.trim();
  const endThought = text.indexOf('</think>');
  const start =
    text.startsWith('<think>') && endThought > 0 ? endThought + 8 : 0;
  const body = text.slice(start).trim();
  if (
    body.length > 512 ||
    !body.startsWith('<tool_call>') ||
    !body.endsWith('</tool_call>')
  )
    return;
  try {
    const message = JSON.parse(
      body.slice('<tool_call>'.length, -'</tool_call>'.length)
    );
    if (
      !message ||
      Object.keys(message).length !== 2 ||
      typeof message.name !== 'string' ||
      !active.has(message.name)
    )
      return;
    const example = inferenceExamples.find(
      (item) => item.name === message.name
    );
    const args = message.arguments;
    if (!example || !args || typeof args !== 'object' || Array.isArray(args))
      return;
    const result = runInferenceExample(example, args);
    if (!result.ok) return;
    const value = JSON.parse(result.output).result;
    if (!Number.isFinite(value)) return;
    const { name, numerator, denominator, unit, multiplier } = example;
    const output = String(value) + (unit === '%' ? '' : ' ') + unit;
    const calculation =
      args[numerator] +
      ' ÷ ' +
      args[denominator] +
      (multiplier === 1 ? '' : ' × ' + multiplier);
    return '**' + output + '**\n\n`' + name + '` · ' + calculation;
  } catch {
    return;
  }
}
