import type { ModelMetrics } from '../config/types';
import { finite, hasMetricSamples } from './metrics';

/** Collapse duplicate errors only when the engine query failed as a whole.
 * Optional metrics may be unsupported for an otherwise healthy model. */
export function runtimeQueryFailed(
  data?: Pick<ModelMetrics, 'available' | 'reason' | 'metrics'> | null
) {
  if (data?.available !== false || data.reason !== 'query_failed') return false;

  return Object.values(data.metrics || {}).every(
    (metric) =>
      ['query_error', 'unsupported', 'not_applicable'].includes(
        metric.status
      ) &&
      !hasMetricSamples(metric) &&
      !metric.summaries?.some(
        ({ value, lower_bound }) =>
          finite(value) != null || finite(lower_bound) != null
      )
  );
}
