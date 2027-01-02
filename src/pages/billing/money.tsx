import {
  queryCurrentExchangeRate,
  type BillingExchangeRate,
  type BillingValuation,
  type BillingValue
} from '@/services/enterprise/apis';
import { useIntl } from '@umijs/max';
import { Tooltip } from 'antd';
import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode
} from 'react';
import { amountLabel, currencyOf, postedAmount, quoteAmount } from './currency';
import { fxCopy } from './fx-copy';

type RatesState = {
  rate?: BillingExchangeRate;
  ready: boolean;
  failed: boolean;
};
type Exchange = RatesState & {
  refresh: () => void;
  apply: (rate: BillingExchangeRate) => void;
};
const RatesContext = createContext<Exchange>({
  ready: true,
  failed: false,
  refresh: () => {},
  apply: () => {}
});
export const useExchange = () => useContext(RatesContext);

export function ExchangeProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<RatesState>({
    ready: false,
    failed: false
  });
  const seq = useRef(0);
  function apply(rate: BillingExchangeRate) {
    ++seq.current;
    setState((old) =>
      old.rate && old.rate.id > rate.id
        ? old
        : { ready: true, rate, failed: false }
    );
  }
  function refresh() {
    const id = ++seq.current;
    void queryCurrentExchangeRate()
      .then((rate) => {
        if (id !== seq.current) return;
        if (!rate?.id || !rate?.rates) throw new Error('Invalid rate sheet');
        apply(rate);
      })
      .catch(() => {
        if (id === seq.current) setState({ ready: true, failed: true });
      });
  }
  useEffect(() => {
    refresh();
    window.addEventListener('focus', refresh);
    return () => {
      ++seq.current;
      window.removeEventListener('focus', refresh);
    };
  }, []);
  return (
    <RatesContext.Provider value={{ ...state, apply, refresh }}>
      {children}
    </RatesContext.Provider>
  );
}

type MoneyProps = {
  value: BillingValue;
  currency: string;
  unit?: boolean;
} & (
  | {
      kind: 'posted';
      snapshot?: BillingValuation | null;
      settledAt?: string | null;
    }
  | { kind: 'current' }
);
export function Money(props: MoneyProps) {
  const { value, currency, unit } = props;
  const { locale } = useIntl();
  const { rate } = useExchange();
  const f = fxCopy(locale);
  const target = currencyOf(locale);
  const original = currency + ' ' + String(value);
  const labels = [f('source') + ' · ' + original];
  let text: string;
  let reference = false;
  if (props.kind === 'posted') {
    const {
      code,
      value: amount,
      missing
    } = postedAmount(value, currency, locale, props.snapshot, unit);
    text = amountLabel(amount, code, locale, unit);
    if (props.settledAt)
      labels.push(
        f('chargedAt') +
          ' · ' +
          new Date(props.settledAt).toLocaleString(locale)
      );
    if (props.snapshot?.versions.length)
      labels.push(f('posted') + ' · v' + props.snapshot.versions.join(', v'));
    if (missing) labels.push(f('missing'));
    if (code !== currency && amount != null) labels.push(code + ' ' + amount);
  } else {
    const preview = quoteAmount(value, currency, target, rate);
    reference = preview != null && currency !== target;
    text = amountLabel(
      preview ?? value,
      preview == null ? currency : target,
      locale,
      unit
    );
    if (reference && rate) labels.push(f('preview') + ' · v' + rate.id);
    if (preview == null && currency !== target) labels.push(f('unavailable'));
  }
  return (
    <Tooltip
      title={labels.map((item) => (
        <div key={item}>{item}</div>
      ))}
    >
      <span
        style={{ whiteSpace: 'nowrap', fontVariantNumeric: 'tabular-nums' }}
      >
        {reference ? '≈ ' : ''}
        {text}
      </span>
    </Tooltip>
  );
}
