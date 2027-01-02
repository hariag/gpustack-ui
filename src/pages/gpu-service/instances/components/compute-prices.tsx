import { ExchangeProvider, Money } from '@/pages/billing/money';
import { lang, unit } from '@/pages/billing/tariffs';
import {
  queryComputePrices,
  type ComputeQuote,
  type ComputeQuoteTarget
} from '@/services/enterprise/apis';
import { tenantScopeAtom } from '@/tenant/atoms';
import { useIntl } from '@umijs/max';
import { Tag } from 'antd';
import { useAtomValue } from 'jotai';
import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode
} from 'react';
import type { InstanceTypeItem } from '../config/types';
import { quoteSet, quoteTarget } from '../utils/quote-target';

const Quotes = createContext(new Map<string, ComputeQuote>());
type Prices = { key: string; values: Map<string, ComputeQuote> };

// Both the list and the selected card share this scoped quote, independently
// of search text and the order in which cluster availability is refreshed.
export function ComputePrices({
  items,
  owner,
  children
}: {
  items: InstanceTypeItem[];
  owner?: number | null;
  children: ReactNode;
}) {
  const scope = useAtomValue(tenantScopeAtom);
  const principal = scope.kind === 'platform_all' ? owner : scope.id;
  const targets = JSON.stringify(principal ? quoteSet(items) : []);
  const key = JSON.stringify([scope, principal, targets]);
  const [state, setState] = useState<Prices>();
  useEffect(() => {
    const ids: string[] = JSON.parse(targets);
    if (!ids.length || !principal) return;
    let seq = 0;
    const refresh = async () => {
      const current = ++seq;
      const values = new Map<string, ComputeQuote>();
      for (let i = 0; i < ids.length; i += 100) {
        const chunk = ids.slice(i, i + 100);
        const data: ComputeQuoteTarget[] = chunk.map((id) => JSON.parse(id));
        const prices = await queryComputePrices(data, principal).catch(
          () => null
        );
        if (current !== seq) return;
        if (Array.isArray(prices) && prices.length === chunk.length) {
          prices.forEach((price, index) => {
            if (price && price.unit_price != null)
              values.set(chunk[index], price);
          });
        }
      }
      setState({ key, values });
    };
    void refresh();
    window.addEventListener('focus', refresh);
    const tick = window.setInterval(() => {
      if (!document.hidden) void refresh();
    }, 60000);
    return () => {
      ++seq;
      window.removeEventListener('focus', refresh);
      window.clearInterval(tick);
    };
  }, [key, targets, principal]);
  return (
    <ExchangeProvider>
      <Quotes.Provider value={state?.key === key ? state.values : new Map()}>
        {children}
      </Quotes.Provider>
    </ExchangeProvider>
  );
}

export function InstancePrice({ item }: { item: InstanceTypeItem }) {
  const l = lang(useIntl().locale);
  const prices = useContext(Quotes);
  const target = quoteTarget(item);
  const rate = target && prices.get(JSON.stringify(target));
  if (!rate) return null;
  const band =
    rate.time_band === 'peak'
      ? l('忙时', 'Peak', 'ピーク', '피크')
      : rate.time_band === 'off_peak'
        ? l('闲时', 'Off-peak', 'オフピーク', '비피크')
        : '';
  const prefix = [
    band,
    rate.is_overage ? l('超额', 'Overage', '超過分', '초과분') : ''
  ]
    .filter(Boolean)
    .join(' · ');
  return (
    <Tag
      color="blue"
      style={{
        margin: 0,
        fontWeight: 400,
        whiteSpace: 'normal',
        overflowWrap: 'anywhere'
      }}
    >
      {prefix && prefix + ' · '}
      <Money
        kind="current"
        value={rate.unit_price}
        currency={rate.currency}
        unit
      />{' '}
      / {unit(rate.meter_type, rate.unit_scale, l)}
    </Tag>
  );
}
