import {
  publishExchangeRates,
  queryExchangeRateHistory,
  type BillingExchangeHistory,
  type BillingExchangeRate,
  type PublishExchangeRates,
  type QuoteCode
} from '@/services/enterprise/apis';
import { ReloadOutlined, SwapOutlined } from '@ant-design/icons';
import { GSDrawer, useSubmitLock } from '@tokenflash/core-ui';
import { useIntl } from '@umijs/max';
import {
  Alert,
  App,
  Button,
  Col,
  Divider,
  Flex,
  Form,
  Input,
  Pagination,
  Row,
  Spin,
  Typography
} from 'antd';
import Decimal from 'decimal.js';
import { useRef, useState } from 'react';
import { currencyOf, quoteCodes } from './currency';
import css from './exchange.module.less';
import { fxCopy } from './fx-copy';
import { useExchange } from './money';
import { usePricing } from './price-fields';

type Edit = Record<QuoteCode, string> & { note: string };
const stamp = (rate: BillingExchangeRate, locale: string) =>
  new Date(rate.effective_at).toLocaleString(locale, { timeZoneName: 'short' });
const isRate = (raw: string) => {
  if (!/^\d{1,7}(?:\.\d{1,12})?$/.test(raw)) return false;
  const d = new Decimal(raw);
  return d.gte('0.000001') && d.lte('1000000');
};

export function RateTrigger({ onOpen }: { onOpen: () => void }) {
  const { locale } = useIntl();
  const { rate } = useExchange();
  const f = fxCopy(locale);
  return (
    <Button onClick={onOpen} icon={<SwapOutlined />} title={f('title')}>
      {f('rates')}
      {rate ? ' · v' + rate.id : ''}
    </Button>
  );
}

function RateHistory({ rows }: { rows: BillingExchangeHistory[] }) {
  const { locale } = useIntl();
  const f = fxCopy(locale);
  const [page, setPage] = useState(1);
  const size = 4;
  return (
    <Flex vertical gap={16}>
      <Typography.Text strong>{f('history')}</Typography.Text>
      {rows.slice((page - 1) * size, page * size).map((row) => (
        <Flex vertical gap={4} key={row.id} className={css.entry}>
          <Flex align="center" gap={8} wrap>
            <Typography.Text strong>v{row.id}</Typography.Text>
            <Typography.Text type="secondary">
              {stamp(row, locale)}
            </Typography.Text>
            <Typography.Text type="secondary">
              {f('publisher')} ·{' '}
              {row.published_by == null ? f('system') : '#' + row.published_by}
            </Typography.Text>
          </Flex>
          <Flex gap={12} wrap className={css.quotes}>
            {quoteCodes.map((code) => (
              <span key={code}>
                {code} {row.rates[code]}
              </span>
            ))}
          </Flex>
          <Typography.Text>
            {row.id === 1 ? f('bootstrap') + ' · ' : ''}
            {row.note}
          </Typography.Text>
        </Flex>
      ))}
      <Pagination
        hideOnSinglePage
        size="small"
        current={page}
        total={rows.length}
        pageSize={size}
        onChange={setPage}
        showSizeChanger={false}
      />
    </Flex>
  );
}

export function ExchangeDrawer({
  open,
  close
}: {
  open: boolean;
  close: () => void;
}) {
  const { write, scope } = usePricing();
  const admin = write && scope.kind === 'platform_all';
  const { locale } = useIntl();
  const f = fxCopy(locale);
  const { message } = App.useApp();
  const { rate, refresh, apply, failed } = useExchange();
  const { loading, guard, run, release } = useSubmitLock();
  const [form] = Form.useForm<Edit>();
  const [history, setHistory] = useState<BillingExchangeHistory[]>([]);
  const [pending, setPending] = useState<PublishExchangeRates>();
  const [fetching, setFetching] = useState(false);
  const [error, setError] = useState<'failed' | 'conflict' | 'unable'>();
  const seq = useRef(0);
  const head = admin ? history[0] : rate;
  const conflict =
    error === 'conflict' || Boolean(admin && rate && head && rate.id > head.id);
  async function load() {
    refresh();
    if (!admin) return;
    const id = ++seq.current;
    setFetching(true);
    setError(undefined);
    try {
      const rows = await queryExchangeRateHistory();
      if (seq.current !== id) return;
      if (!rows?.length) throw new Error('Empty rate history');
      setHistory(rows);
      apply(rows[0]);
      setPending(undefined);
      form.resetFields();
      form.setFieldsValue({ ...rows[0].rates, note: '' });
    } catch {
      if (seq.current === id) setError('failed');
    } finally {
      if (seq.current === id) setFetching(false);
    }
  }
  function cancel() {
    if (loading) return;
    ++seq.current;
    setHistory([]);
    setPending(undefined);
    setError(undefined);
    form.resetFields();
    close();
  }
  function review(values: Edit) {
    release();
    if (!admin || !head || conflict || loading || pending) return;
    const rates = Object.fromEntries(
      quoteCodes.map((k) => [k, new Decimal(values[k].trim()).toFixed()])
    ) as Record<QuoteCode, string>;
    if (!quoteCodes.some((k) => rates[k] !== head.rates[k])) {
      message.info(f('unchanged'));
      return;
    }
    setError(undefined);
    setPending({ expected_version: head.id, rates, note: values.note.trim() });
  }
  function publish() {
    if (!admin || !pending || conflict || loading) return;
    guard(
      () =>
        void run(async () => {
          try {
            const next = await publishExchangeRates(pending);
            apply(next);
            setHistory((rows) => [next, ...rows]);
            setPending(undefined);
            setError(undefined);
            form.resetFields();
            form.setFieldsValue({ ...next.rates, note: '' });
            message.success(f('success') + ' · v' + next.id);
          } catch (e: any) {
            const status = e?.response?.status ?? e?.status ?? e?.code;
            setError(Number(status) === 409 ? 'conflict' : 'unable');
            refresh();
          }
        })
    );
  }
  return (
    <GSDrawer
      open={open}
      onClose={cancel}
      width={660}
      title={f('title') + ' · ' + currencyOf(locale)}
      afterOpenChange={(visible) => {
        if (visible && open) void load();
      }}
    >
      <Flex vertical gap={16} className={css.sheet}>
        <Flex align="center" gap={8} justify="space-between" wrap>
          {head ? (
            <Flex align="center" gap={8} wrap>
              <Typography.Text strong>
                {f('active')} · v{head.id}
              </Typography.Text>
              <Typography.Text type="secondary">
                {stamp(head, locale)}
              </Typography.Text>
            </Flex>
          ) : (
            <span />
          )}
          <Button
            size="small"
            icon={<ReloadOutlined />}
            loading={fetching}
            disabled={loading}
            onClick={() => void load()}
          >
            {f('retry')}
          </Button>
        </Flex>
        <div className={css.explanation}>
          <div>{f('locked')}</div>
          <div>{f('reference')}</div>
        </div>
        {(error || conflict || (!admin && failed)) && (
          <Alert
            showIcon
            type="warning"
            title={f(conflict ? 'conflict' : error || 'unavailable')}
          />
        )}
        <Typography.Text strong>{f('heading')}</Typography.Text>
        {admin ? (
          <>
            <Spin spinning={fetching}>
              <Form<Edit>
                form={form}
                layout="vertical"
                colon={false}
                requiredMark={false}
                disabled={loading || fetching || !head || conflict || !!pending}
                scrollToFirstError
                onFinish={review}
                onFinishFailed={release}
              >
                <Row gutter={16}>
                  {quoteCodes.map((code) => (
                    <Col span={12} key={code}>
                      <Form.Item
                        name={code}
                        label={'1 ' + code}
                        rules={[
                          {
                            validator: async (_, s) => {
                              if (!s || !isRate(s.trim()))
                                throw new Error(f('invalid'));
                            }
                          }
                        ]}
                      >
                        <Input
                          suffix="CNY"
                          inputMode="decimal"
                          autoComplete="off"
                          maxLength={20}
                        />
                      </Form.Item>
                    </Col>
                  ))}
                </Row>
                <Form.Item
                  name="note"
                  label={f('note')}
                  rules={[
                    { required: true, whitespace: true, message: f('required') }
                  ]}
                >
                  <Input.TextArea
                    autoSize={{ minRows: 2, maxRows: 3 }}
                    maxLength={160}
                    showCount
                  />
                </Form.Item>
              </Form>
            </Spin>
            {pending && head && (
              <Alert
                showIcon
                type="warning"
                title={f('confirm')}
                description={
                  <Flex vertical gap={4}>
                    {quoteCodes
                      .filter((k) => head.rates[k] !== pending.rates[k])
                      .map((k) => (
                        <span key={k}>
                          {k} · {head.rates[k]} → {pending.rates[k]} CNY
                        </span>
                      ))}
                  </Flex>
                }
              />
            )}
            <Flex justify="end" gap={8}>
              <Button
                disabled={loading}
                onClick={
                  pending
                    ? () => {
                        setPending(undefined);
                        if (!conflict) setError(undefined);
                      }
                    : cancel
                }
              >
                {f(pending ? 'back' : 'close')}
              </Button>
              <Button
                type="primary"
                loading={loading}
                disabled={!head || fetching || conflict || error === 'failed'}
                onClick={pending ? publish : () => guard(() => form.submit())}
              >
                {f(pending ? 'publish' : 'check')}
              </Button>
            </Flex>
            {history.length > 0 && (
              <>
                <Divider style={{ margin: 0 }} />
                <RateHistory key={history[0].id} rows={history} />
              </>
            )}
          </>
        ) : (
          head &&
          quoteCodes.map((k) => (
            <Flex key={k} justify="space-between" className={css.entry}>
              <span>1 {k}</span>
              <span>{head.rates[k]} CNY</span>
            </Flex>
          ))
        )}
      </Flex>
    </GSDrawer>
  );
}
