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
