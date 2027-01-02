import type { ComputeQuoteTarget } from '@/services/enterprise/apis';
import type { InstanceTypeItem } from '../config/types';

export function quoteTarget(
  item: InstanceTypeItem
): ComputeQuoteTarget | undefined {
  const ids = (item.status?.tiers ?? []).flatMap((tier) =>
    (tier.candidates ?? []).map((c) => Number(c.cluster))
  );
  if (!ids.length || !ids.every((id) => Number.isSafeInteger(id) && id > 0))
    return;
  const clusters = [...new Set(ids)].sort((a, b) => a - b);
  if (clusters.length > 128 || !item.name || item.name.length > 191) return;
  return { name: item.name, clusters, accelerated: !!item.spec?.acceleratable };
}

export function quoteSet(items: InstanceTypeItem[]) {
  const targets = new Map<string, ComputeQuoteTarget>();
  for (const item of items) {
    const target = quoteTarget(item);
    if (target) targets.set(JSON.stringify(target), target);
  }
  return Array.from(targets.keys()).sort();
}
