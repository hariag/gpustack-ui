import type { VideoQuantityProvenance } from '../config/types';

type Field = 'count' | 'duration' | 'resolution';

// A historical or synchronous row without a source is not a known fallback.
// A failed/no-output row has no quantity to qualify.
export function videoQuantitySource(
  value: VideoQuantityProvenance | null | undefined,
  hasQuantity: boolean
) {
  const valid =
    value &&
    ['upstream_reported', 'request_fallback'].includes(value.count_basis) &&
    [
      'upstream_reported',
      'request_fallback',
      'reported_duration_request_count',
      'request_duration_reported_count',
      'unknown'
    ].includes(value.duration_basis) &&
    ['upstream_reported', 'request_fallback', 'unknown'].includes(
      value.resolution_basis
    ) &&
    typeof value.count_at_limit === 'boolean' &&
    typeof value.duration_at_limit === 'boolean';
  if (!valid || !value) {
    return hasQuantity
      ? { summary: 'unrecorded' as const, fields: [], limits: [] }
      : null;
  }
  const fields: { field: Field; basis: string }[] = [
    { field: 'count', basis: value.count_basis },
    { field: 'duration', basis: value.duration_basis },
    { field: 'resolution', basis: value.resolution_basis }
  ];
  const hasFallback = fields.some(
    ({ basis }) =>
      basis === 'request_fallback' ||
      basis === 'reported_duration_request_count' ||
      basis === 'request_duration_reported_count'
  );
  const hasUnknown = fields.some(({ basis }) => basis === 'unknown');
  return {
    summary: hasFallback ? 'estimated' : hasUnknown ? 'incomplete' : 'reported',
    fields,
    limits: [
      ...(value.count_at_limit ? ['countLimit'] : []),
      ...(value.duration_at_limit ? ['durationLimit'] : [])
    ]
  };
}

// Counts are stored as integers and durations as integer milliseconds.
// Beyond JS safe integer precision, a localized full decimal would claim
// digits that were already lost when the browser parsed the response.
export function approximateVideoQuantity(
  value: number | null | undefined,
  unit: 'count' | 'seconds'
): string | undefined {
  const scale = unit === 'seconds' ? 1000 : 1;
  if (
    value == null ||
    !Number.isFinite(value) ||
    value <= Number.MAX_SAFE_INTEGER / scale
  ) {
    return undefined;
  }
  return `≈${value.toExponential(2).replace('e+', 'e')}`;
}
