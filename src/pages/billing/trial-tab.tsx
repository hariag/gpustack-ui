import {
  previewBilling,
  type BillingValue,
  type ContractItem,
  type TrialEvent,
  type TrialRequest,
  type TrialResult
} from '@/services/enterprise/apis';
import {
  ApiOutlined,
  AppstoreOutlined,
  CalculatorOutlined,
  CheckCircleOutlined,
  ClockCircleOutlined,
  CopyOutlined,
  DatabaseOutlined,
  DeleteOutlined,
  FieldTimeOutlined,
  PictureOutlined,
  ReloadOutlined,
  ThunderboltOutlined
} from '@ant-design/icons';
import {
  Alert,
  App,
  Button,
  Col,
  DatePicker,
  Flex,
  Form,
  InputNumber,
  Row,
  Select,
  Space,
  Spin,
  Switch,
  Table,
  Tag
} from 'antd';
import type { Dayjs } from 'dayjs';
import { useEffect, useRef, useState } from 'react';
import { displayAmount } from './billing-utils';
import {
  currencyOptions,
  decimalProps,
  failureText,
  need,
  PriceFields,
  usePricing
} from './price-fields';
import {
  atBeijing,
  beijing,
  cleanTerm,
  demoScenario,
  priceError,
  quantity,
  SCENARIOS,
  unit,
  type Scenario,
  type Translate
} from './tariffs';
import css from './tariffs.module.less';

const scenarioNames = {
  machine: ['整机租用', 'Machine rental', DatabaseOutlined],
  cards: ['多卡卡时', 'Card hours', AppstoreOutlined],
  requests: ['按次计费', 'Requests', ApiOutlined],
  images: ['按张计费', 'Images', PictureOutlined],
  tokens: ['Token 用量', 'Tokens', ThunderboltOutlined],
  peak: ['忙闲分时', 'Time of use', ClockCircleOutlined],
  plan: ['包月套餐', 'Subscription', FieldTimeOutlined]
} as const;

const descriptions = (l: Translate) => ({
  machine: l(
    '4 张 A10、32 核、128 GiB 内存，按公开时价合并估算整机，不含磁盘和带宽。卡数不再另计。',
    'Composite hourly estimate for 4 A10s, 32 vCPUs and 128 GiB RAM. Disk and bandwidth excluded.'
  ),
  cards: l(
    '按 A10 计算，支持多卡和切分卡。卡时等于卡数乘以运行小时数，不含 CPU 和内存费用。',
    'A10 card hours equal elapsed hours multiplied by the card count. Excludes CPU and memory.'
  ),
  requests: l(
    '参考 DeepSeek Search API，只对成功的请求计费。一次请求返回多个结果也只收一次。',
    'DeepSeek Search API example. A successful request counts once, regardless of result count.'
  ),
  images: l(
    '参考 Z-Image-Turbo 关闭提示词改写的单价，按实际出图张数收费，失败不计费。',
    'Z-Image-Turbo with prompt rewriting off. Only delivered images count.'
  ),
  tokens: l(
    'DeepSeek Flash 闲时价。输入总量包含缓存命中，按未命中输入、命中输入和输出分别计算。',
    'DeepSeek Flash off-peak example. Total input includes cache hits. Uncached input, cached input and output have separate prices.'
  ),
  peak: l(
    '对比 DeepSeek Flash 同等用量在 17:30 和 18:30 的费用。仅模拟工作日下午 14–18 时忙段，按北京时间完成时刻计价。',
    'DeepSeek Flash at 17:30 and 18:30. Models only the weekday afternoon peak from 14:00 to 18:00, using Beijing completion time.'
  ),
  plan: l(
    '演示套餐，非厂商报价。每月 39 元含 1 万次，超额每千次 5 元。组织共享，次月重置。',
    'Illustrative plan, not a vendor offer. CNY 39 per month for 10,000 shared calls. Extra calls cost CNY 5 per 1,000.'
  ),
  custom: l(
    '仅采用选中的价格和本次模拟用量，不读取真实账单、已用额度或其他价格。',
    'Only this offer and simulated usage apply. Existing balances, usage and other rates are excluded.'
  )
});

function TrialReference({ scenario }: { scenario: Scenario | 'custom' }) {
  const { l } = usePricing();
  if (scenario === 'custom' || scenario === 'plan') return null;
  const [name, url] =
    scenario === 'machine' || scenario === 'cards'
      ? [
          l('阿里云 ACS 中国内地', 'Alibaba Cloud ACS · Mainland China'),
          'https://help.aliyun.com/zh/cs/product-overview/product-billing-rules'
        ]
      : scenario === 'images'
        ? [
            l('阿里云百炼', 'Alibaba Cloud Model Studio'),
            'https://help.aliyun.com/zh/model-studio/model-pricing'
          ]
        : [
            'DeepSeek',
            'https://api-docs.deepseek.com/zh-cn/quick_start/pricing/'
          ];
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className={css.priceSource}
    >
      {name} · {l('示例参考价', 'Reference only')} · 2027-01-01 ↗
    </a>
  );
}

type FormEvent = Omit<TrialEvent, 'at'> & { at: Dayjs };
function EventFields({
  event,
  index,
  copy,
  remove
}: {
  event: FormEvent;
  index: number;
  copy?: () => void;
  remove?: () => void;
}) {
  const { l } = usePricing();
  const fields: Partial<Record<keyof TrialEvent, string>> = {
    seconds: l('时长（秒）', 'Duration (s)'),
    cards: l('卡数', 'Cards'),
    mib: l('容量（MiB）', 'Capacity (MiB)'),
    requests: l('请求次数', 'Requests'),
    images: l('实际张数', 'Delivered images'),
    input_tokens: l('输入总量', 'Total input'),
    cached_tokens: l('缓存命中', 'Cache hits'),
    output_tokens: l('输出量', 'Output'),
    video_seconds: l('视频秒数', 'Video (s)'),
    audio_seconds: l('音频秒数', 'Audio (s)'),
    tts_characters: l('合成字符', 'Characters')
  };
  const path = (key: keyof TrialEvent) => ['events', index, key];
  const visible = Object.keys(fields).filter(
    (key) => key in event
  ) as (keyof TrialEvent)[];
  return (
    <div className={css.event}>
      <Flex
        align="center"
        gap={8}
        className={css.eventHead}
        justify="space-between"
      >
        <Space size={8}>
          <b>
            {l('用量', 'Usage')} {index + 1}
          </b>
          {event.target_key !== '*' && (
            <span className={css.truncate} title={event.target_key}>
              {event.target_key}
            </span>
          )}
          {event.kind === 'model' && (
            <Form.Item
              name={path('successful')}
              noStyle
              valuePropName="checked"
            >
              <Switch
                aria-label={l('请求成功', 'Successful request')}
                checkedChildren={l('成功', 'Success')}
                unCheckedChildren={l('失败', 'Failed')}
              />
            </Form.Item>
          )}
        </Space>
        <Space size={2}>
          {copy && (
            <Button
              type="text"
              size="small"
              icon={<CopyOutlined />}
              onClick={copy}
            >
              {l('复制用量', 'Duplicate')}
            </Button>
          )}
          {remove && (
            <Button
              danger
              type="text"
              size="small"
              aria-label={l('移除此条用量', 'Remove usage')}
              icon={<DeleteOutlined />}
              onClick={remove}
            />
          )}
        </Space>
      </Flex>
      <Row gutter={12}>
        <Col span={visible.length === 3 ? 9 : 10}>
          <Form.Item
            label={
              event.kind === 'model'
                ? l('完成时间', 'Completed at')
                : l('起租时间', 'Starts at')
            }
            name={path('at')}
            rules={need}
          >
            <DatePicker
              allowClear={false}
              showTime
              format="YYYY-MM-DD HH:mm:ss"
            />
          </Form.Item>
        </Col>
        {visible.map((key) => {
          const whole = !['cards', 'video_seconds', 'audio_seconds'].includes(
            key
          );
          return (
            <Col
              key={key}
              span={visible.length === 1 ? 14 : visible.length === 3 ? 5 : 7}
            >
              <Form.Item name={path(key)} label={fields[key]} rules={need}>
                <InputNumber
                  min={['seconds', 'requests'].includes(key) ? 1 : 0}
                  max={
                    key === 'seconds'
                      ? 2678400
                      : key === 'cards'
                        ? 100000
                        : undefined
                  }
                  precision={whole ? 0 : undefined}
                  controls={false}
                  style={{ width: '100%' }}
                />
              </Form.Item>
            </Col>
          );
        })}
      </Row>
    </div>
  );
}

function toForm(request: TrialRequest) {
  return {
    ...request,
    items: request.items.map((it) => ({
      ...it,
      unit_scale: Number(it.unit_scale)
    })),
    events: request.events.map((e) => ({ ...e, at: beijing(e.at) }))
  };
}

function AmountDetail({
  row,
  currency
}: {
  row: TrialResult['lines'][number];
  currency: string;
}) {
  const { l } = usePricing();
  const raw = unit(row.meter_type, 1, l);
  const basis = unit(row.meter_type, row.unit_scale, l);
  const suffix = (value: BillingValue) => quantity(value) + ' ' + raw;
  return (
    <div className={css.formula}>
      <div>
        {suffix(row.raw_quantity)}
        {Number(row.included_quantity) > 0 && (
          <span className={css.included}>
            {' '}
            − {suffix(row.included_quantity)} {l('已抵扣', 'included')}
          </span>
        )}
      </div>
      <span className={css.dim}>
        {quantity(row.billable_quantity)}
        {Number(row.unit_scale) !== 1
          ? ' ÷ ' + quantity(row.unit_scale)
          : ''} × {currency} {quantity(row.unit_price)} / {basis}
      </span>
    </div>
  );
}
function TrialOutput({
  result,
  pending,
  failed
}: {
  result?: TrialResult;
  pending: boolean;
  failed?: string;
}) {
  const { l, t } = usePricing();
  return (
    <section className={css.receipt}>
      <div className={css.total}>
        <div className={css.totalLabel}>
          {l('预计费用', 'Estimated cost')}
          <span>
            <CheckCircleOutlined /> {l('仅试算 · 不入账', 'Preview only')}
          </span>
        </div>
        <div className={css.totalNum}>
          {result ? (
            <>
              <small>{result.currency}</small>{' '}
              {displayAmount(result.total_amount)}
            </>
          ) : pending ? (
            '…'
          ) : (
            '—'
          )}
        </div>
        <div className={css.totalFoot}>
          {result
            ? l(
                '共 ' +
                  result.lines.length +
                  ' 条计费明细，已排除 ' +
                  result.excluded +
                  ' 组失败用量',
                'Line items ' +
                  result.lines.length +
                  ' · Excluded failed events ' +
                  result.excluded
              )
            : pending
              ? l('正在试算…', 'Calculating…')
              : l(
                  '输入已修改，请重新试算。',
                  'Values changed. Calculate again.'
                )}
        </div>
      </div>
      <div className={css.result}>
        {failed && <Alert type="error" title={failed} showIcon />}
        {result && result.unmatched > 0 && (
          <Alert
            type="warning"
            showIcon
            title={l(
              '有 ' + result.unmatched + ' 组用量未匹配单价，未计入合计。',
              result.unmatched + ' unmatched events are excluded.'
            )}
          />
        )}
        <h3>{l('费用构成', 'Charge details')}</h3>
        <Spin spinning={pending}>
          {result?.lines.length ? (
            <Table
              size="middle"
              dataSource={result.lines.map((row, i) => ({ ...row, key: i }))}
              rowKey="key"
              pagination={{
                pageSize: 8,
                hideOnSinglePage: true,
                showSizeChanger: false
              }}
              scroll={{ x: 480 }}
              columns={[
                {
                  title: t('meter_type'),
                  render: (_, r) => (
                    <div>
                      <Space size={4} wrap>
                        <b>{t(r.meter_type)}</b>
                        {r.time_band !== 'standard' && (
                          <Tag
                            color={r.time_band === 'peak' ? 'orange' : 'blue'}
                            bordered={false}
                          >
                            {t(r.time_band)}
                          </Tag>
                        )}
                      </Space>
                      <div className={css.dim}>
                        {beijing(r.at).format('MM-DD HH:mm')}
                      </div>
                      {r.target_key !== '*' && (
                        <span className={css.truncate} title={r.target_key}>
                          {r.target_key}
                        </span>
                      )}
                    </div>
                  )
                },
                {
                  title: l('用量与计算', 'Usage and pricing'),
                  render: (_, row) => (
                    <AmountDetail row={row} currency={result.currency} />
                  )
                },
                {
                  title: l('小计', 'Amount'),
                  dataIndex: 'amount',
                  align: 'right',
                  render: (v) => <b>{displayAmount(v)}</b>
                }
              ]}
            />
          ) : (
            <div className={css.blank}>
              <CalculatorOutlined />
              {result
                ? l('没有可计费用量', 'No billable usage')
                : l('试算后显示明细', 'Run a preview for details')}
            </div>
          )}
        </Spin>
      </div>
    </section>
  );
}

export interface TrialSelection {
  offer?: TrialRequest;
  scenario?: Scenario;
  id: number;
}
export function TrialTab({ initial }: { initial: TrialSelection }) {
  const { l } = usePricing();
  const [scenario, setScenario] = useState<Scenario | 'custom'>(
    initial.offer ? 'custom' : initial.scenario || 'machine'
  );
  const [reset, setReset] = useState(0);
  const source =
    scenario === 'custom' ? initial.offer! : demoScenario(scenario);
  return (
    <div className={css.stack}>
      <div
        role="group"
        aria-label={l('试算场景', 'Scenarios')}
        className={css.scenarios}
      >
        {SCENARIOS.map((key) => {
          const [cn, en, Icon] = scenarioNames[key];
          return (
            <button
              aria-label={l(cn, en)}
              key={key}
              type="button"
              aria-pressed={key === scenario}
              onClick={() => setScenario(key)}
            >
              <Icon />
              {l(cn, en)}
            </button>
          );
        })}
        {initial.offer && (
          <button
            type="button"
            aria-pressed={scenario === 'custom'}
            onClick={() => setScenario('custom')}
          >
            <CalculatorOutlined />
            {l('所选价格', 'Selected offer')}
          </button>
        )}
      </div>
      <TrialForm
        key={scenario + '-' + reset}
        source={source}
        scenario={scenario}
        reset={() => setReset((v) => v + 1)}
      />
    </div>
  );
}

function TrialForm({
  source,
  scenario,
  reset
}: {
  source: TrialRequest;
  scenario: Scenario | 'custom';
  reset: () => void;
}) {
  const { l, t } = usePricing();
  const { message } = App.useApp();
  const [form] = Form.useForm();
  const [result, setResult] = useState<TrialResult>();
  const [pending, setPending] = useState(false);
  const [failed, setFailed] = useState('');
  const [plan, setPlan] = useState(source.monthly_fee != null);
  const version = useRef(0);
  const initial = toForm(source);
  const [events, setEvents] = useState<FormEvent[]>(initial.events);

  function changed() {
    ++version.current;
    setResult(undefined);
    setFailed('');
    setPending(false);
  }
  async function quote(data: TrialRequest) {
    const id = ++version.current;
    setFailed('');
    setResult(undefined);
    setPending(true);
    try {
      const res = await previewBilling(data);
      if (id === version.current) setResult(res);
    } catch (e) {
      if (id === version.current) setFailed(failureText(e, l));
    } finally {
      if (id === version.current) setPending(false);
    }
  }
  useEffect(() => {
    void quote(source);
    return () => {
      ++version.current;
    };
  }, []);
  async function preview() {
    try {
      await form.validateFields();
    } catch {
      return;
    }
    const value = form.getFieldsValue(true);
    const items: ContractItem[] = value.items.map((it: ContractItem) =>
      cleanTerm(it, plan)
    );
    const err = priceError(items, plan, l);
    if (err) {
      message.warning(err);
      return;
    }
    const inputs: TrialEvent[] = value.events.map((e: FormEvent) => ({
      ...e,
      at: atBeijing(e.at)
    }));
    if (inputs.some((e) => (e.cached_tokens ?? 0) > (e.input_tokens ?? 0))) {
      message.warning(
        l('缓存命中量不能超过输入总量', 'Cache hits cannot exceed total input')
      );
      return;
    }
    await quote({
      events: inputs,
      currency: value.currency,
      monthly_fee: plan ? value.monthly_fee : null,
      items
    });
  }
  function changeEvents(i: number, copy: boolean) {
    const current: FormEvent[] = form.getFieldValue('events');
    const next = copy
      ? [...current, { ...current[i] }]
      : current.filter((_, idx) => idx !== i);
    form.setFieldValue('events', next);
    setEvents(next);
    changed();
  }
  return (
    <div className={css.layout}>
      <section className={css.panel}>
        <Flex justify="space-between" align="center" gap={8}>
          <h3>
            {scenario === 'custom'
              ? l('所选价格试算', 'Offer preview')
              : l('示例试算', 'Sample estimate')}
          </h3>
          <Space>
            <Button type="text" icon={<ReloadOutlined />} onClick={reset}>
              {l('重置', 'Reset')}
            </Button>
            <Button
              type="primary"
              loading={pending}
              icon={<CalculatorOutlined />}
              onClick={() => void preview()}
            >
              {l('计算费用', 'Calculate')}
            </Button>
          </Space>
        </Flex>
        <p className={css.dim}>
          {descriptions(l)[scenario]}
          <TrialReference scenario={scenario} />
          {plan &&
            l(
              ' 试算从首笔用量所在月算到最后一笔，期间无用量的月份也收月费。',
              ' The estimate includes every month from the first to the last usage, including idle months.'
            )}
        </p>
        <Form
          form={form}
          colon={false}
          className={css.form}
          layout="vertical"
          initialValues={initial}
          onValuesChange={changed}
        >
          <Flex align="center" gap={12} wrap className={css.trialHead}>
            <Form.Item noStyle name="currency">
              <Select
                aria-label={l('币种', 'Currency')}
                style={{ width: 102 }}
                options={currencyOptions}
              />
            </Form.Item>
            <Switch
              size="small"
              aria-label={l('包月模式', 'Monthly plan')}
              checked={plan}
              onChange={(value) => {
                setPlan(value);
                changed();
                if (value) {
                  if (form.getFieldValue('monthly_fee') == null)
                    form.setFieldValue('monthly_fee', 39);
                  source.items.forEach((_, i) => {
                    const path = ['items', i, 'included_units'];
                    if (!Number(form.getFieldValue(path)))
                      form.setFieldValue(path, 1);
                  });
                }
              }}
            />
            <span>
              {plan ? t('monthly_fee') : l('包月套餐', 'Subscription')}
            </span>
            {plan && (
              <Form.Item name="monthly_fee" noStyle rules={need}>
                <InputNumber
                  {...decimalProps}
                  aria-label={t('monthly_fee')}
                  style={{ width: 112 }}
                />
              </Form.Item>
            )}
            <span className={css.dim}>
              {scenario === 'custom'
                ? l('模拟用量', 'Sample usage')
                : l('仅为示例，非平台定价', 'Sample rates only')}
            </span>
          </Flex>
          {source.items.map((it, index) => (
            <PriceFields
              key={index}
              index={index}
              plan={plan}
              compact
              onChange={changed}
            />
          ))}
          <Flex align="center" justify="space-between" className={css.subhead}>
            <strong>{l('模拟用量', 'Usage scenario')}</strong>
            <span className={css.dim}>{l('北京时间', 'UTC+08')}</span>
          </Flex>
          {events.map((event, i) => (
            <EventFields
              key={i}
              event={event}
              index={i}
              copy={
                events.length < 64 ? () => changeEvents(i, true) : undefined
              }
              remove={
                events.length > 1 ? () => changeEvents(i, false) : undefined
              }
            />
          ))}
          <Button
            type="primary"
            block
            loading={pending}
            onClick={() => void preview()}
          >
            {l('计算费用', 'Calculate')}
          </Button>
        </Form>
      </section>
      <TrialOutput result={result} pending={pending} failed={failed} />
    </div>
  );
}
