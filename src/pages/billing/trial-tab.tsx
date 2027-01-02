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
import { useIntl } from '@umijs/max';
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
import { convertTrial } from './currency';
import { fxCopy } from './fx-copy';
import { Money, useExchange } from './money';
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
  machine: [
    '整机租用',
    'Machine rental',
    'マシンのレンタル',
    '머신 임대',
    DatabaseOutlined
  ],
  cards: [
    '多卡卡时',
    'Card hours',
    '複数 GPU の稼働時間',
    '다중 GPU 시간',
    AppstoreOutlined
  ],
  requests: [
    '按次计费',
    'Requests',
    'リクエスト単位',
    '요청당 과금',
    ApiOutlined
  ],
  images: ['按张计费', 'Images', '画像単位', '이미지당 과금', PictureOutlined],
  tokens: [
    'Token 用量',
    'Tokens',
    'トークン使用量',
    '토큰 사용량',
    ThunderboltOutlined
  ],
  peak: [
    '忙闲分时',
    'Time of use',
    '時間帯別料金',
    '시간대별 요금',
    ClockCircleOutlined
  ],
  plan: [
    '包月套餐',
    'Subscription',
    '月額プラン',
    '월정액 요금제',
    FieldTimeOutlined
  ]
} as const;

const descriptions = (l: Translate) => ({
  machine: l(
    '4 张 A10、32 核、128 GiB 内存，按公开时价合并估算整机，不含磁盘和带宽。卡数不再另计。',
    'Composite hourly estimate for 4 A10s, 32 vCPUs and 128 GiB RAM. Disk and bandwidth excluded.',
    'A10 4 基、32 コア、メモリ 128 GiB の公開時間単価を合算したマシン料金の概算です。ディスクと帯域幅は含みません。GPU の台数には別途課金しません。',
    'A10 4개, 32코어, 메모리 128GiB의 공개 시간당 단가를 합산한 머신 예상 요금입니다. 디스크와 대역폭은 제외하며 GPU 수에 따른 추가 요금은 없습니다.'
  ),
  cards: l(
    '按 A10 计算，支持多卡和切分卡。卡时等于卡数乘以运行小时数，不含 CPU 和内存费用。',
    'A10 card hours equal elapsed hours multiplied by the card count. Excludes CPU and memory.',
    'A10 を基準に、複数の GPU や分割 GPU に対応します。GPU 時間は GPU の数と稼働時間の積です。CPU とメモリの料金は含みません。',
    'A10 기준으로 여러 GPU와 분할 GPU를 지원합니다. GPU 시간은 GPU 수에 실행 시간을 곱한 값입니다. CPU 및 메모리 비용은 제외합니다.'
  ),
  requests: l(
    '参考 DeepSeek Search API，只对成功的请求计费。一次请求返回多个结果也只收一次。',
    'DeepSeek Search API example. A successful request counts once, regardless of result count.',
    'DeepSeek Search API を参考に、成功したリクエストにのみ課金します。複数の結果を返しても 1 回分です。',
    'DeepSeek Search API를 참고하여 성공한 요청만 과금합니다. 한 요청에 결과가 여러 개여도 한 건으로 계산합니다.'
  ),
  images: l(
    '参考 Z-Image-Turbo 关闭提示词改写的单价，按实际出图张数收费，失败不计费。',
    'Z-Image-Turbo with prompt rewriting off. Only delivered images count.',
    'Z-Image-Turbo でプロンプトの書き換えを無効にした場合の単価を参考に、実際に生成された画像の枚数で課金します。失敗分は除外します。',
    'Z-Image-Turbo에서 프롬프트 재작성을 끈 경우의 단가를 참고하여 실제 생성된 이미지 수에 따라 과금합니다. 실패한 작업은 제외합니다.'
  ),
  tokens: l(
    'DeepSeek Flash 闲时价。输入总量包含缓存命中，按未命中输入、命中输入和输出分别计算。',
    'DeepSeek Flash off-peak example. Total input includes cache hits. Uncached input, cached input and output have separate prices.',
    'DeepSeek Flash のオフピーク料金です。総入力にはキャッシュヒット分が含まれます。入力のヒット分とミス分、出力を別々に計算します。',
    'DeepSeek Flash 비피크 요금입니다. 총 입력에는 캐시 적중량이 포함됩니다. 캐시 미적중 입력, 캐시 적중 입력, 출력을 각각 계산합니다.'
  ),
  peak: l(
    '对比 DeepSeek Flash 同等用量在 17:30 和 18:30 的费用。仅模拟工作日下午 14–18 时忙段，按北京时间完成时刻计价。',
    'DeepSeek Flash at 17:30 and 18:30. Models only the weekday afternoon peak from 14:00 to 18:00, using Beijing completion time.',
    'DeepSeek Flash で同じ量を使用した場合の 17:30 と 18:30 の料金を比較します。試算では平日 14～18 時をピーク時間帯とし、北京時間の完了時刻で判定します。',
    'DeepSeek Flash의 동일 사용량에 대해 17:30과 18:30의 요금을 비교합니다. 예시에서만 평일 14~18시를 피크 시간대로 가정하며 베이징 시간 기준 완료 시각으로 계산합니다.'
  ),
  plan: l(
    '示例套餐包含每月 1 万次组织共享额度，超出部分按千次计费，次月重置。',
    'Sample plan with 10,000 shared calls per month. Overage is priced per 1,000 calls. The allowance resets monthly.',
    '組織全体で毎月 1 万回まで利用できるプランの例です。超過分は 1,000 回単位で課金し、翌月に利用枠をリセットします。',
    '조직이 공유하는 월 1만 건의 기본 제공량을 포함한 예시 요금제입니다. 초과분은 1,000건 단위로 과금하며 다음 달에 제공량이 초기화됩니다.'
  ),
  custom: l(
    '仅采用选中的价格和本次模拟用量，不读取真实账单、已用额度或其他价格。',
    'Only this offer and simulated usage apply. Existing balances, usage and other rates are excluded.',
    '選択した価格と今回入力した使用量のみで試算します。実際の請求書、消化済みの利用枠、他の価格は参照しません。',
    '선택한 가격과 이번 모의 사용량만으로 계산합니다. 실제 청구서, 이미 사용한 제공량, 다른 가격은 조회하지 않습니다.'
  )
});

function TrialReference({ scenario }: { scenario: Scenario | 'custom' }) {
  const { l } = usePricing();
  if (scenario === 'custom' || scenario === 'plan') return null;
  const [name, url] =
    scenario === 'machine' || scenario === 'cards'
      ? [
          l(
            '阿里云 ACS 中国内地',
            'Alibaba Cloud ACS · Mainland China',
            'Alibaba Cloud ACS（中国本土）',
            'Alibaba Cloud ACS 중국 본토'
          ),
          'https://help.aliyun.com/zh/cs/product-overview/product-billing-rules'
        ]
      : scenario === 'images'
        ? [
            l(
              '阿里云百炼',
              'Alibaba Cloud Model Studio',
              'Alibaba Cloud Model Studio',
              'Alibaba Cloud Model Studio'
            ),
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
      {name} ·{' '}
      {l('示例参考价', 'Reference only', '試算用の参考価格', '예시 참고 가격')}{' '}
      · 2027-01-01 ↗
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
    seconds: l('时长（秒）', 'Duration (s)', '時間（秒）', '시간(초)'),
    cards: l('卡数', 'Cards', 'GPU 数', 'GPU 수'),
    mib: l('容量（MiB）', 'Capacity (MiB)', '容量（MiB）', '용량(MiB)'),
    requests: l('请求次数', 'Requests', 'リクエスト数', '요청 수'),
    images: l(
      '实际张数',
      'Delivered images',
      '実際の画像枚数',
      '실제 이미지 수'
    ),
    input_tokens: l('输入总量', 'Total input', '総入力', '총 입력량'),
    cached_tokens: l(
      '缓存命中',
      'Cache hits',
      'キャッシュヒット',
      '캐시 적중량'
    ),
    output_tokens: l('输出量', 'Output', '出力量', '출력량'),
    video_seconds: l('视频秒数', 'Video (s)', '動画の秒数', '동영상 길이(초)'),
    audio_seconds: l('音频秒数', 'Audio (s)', '音声の秒数', '오디오 길이(초)'),
    tts_characters: l('合成字符', 'Characters', '合成文字数', '합성 문자 수')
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
            {l('用量', 'Usage', '使用量', '사용량')} {index + 1}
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
                aria-label={l(
                  '请求成功',
                  'Successful request',
                  'リクエスト成功',
                  '요청 성공'
                )}
                checkedChildren={l('成功', 'Success', '成功', '성공')}
                unCheckedChildren={l('失败', 'Failed', '失敗', '실패')}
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
              {l('复制用量', 'Duplicate', '使用量を複製', '사용량 복제')}
            </Button>
          )}
          {remove && (
            <Button
              danger
              type="text"
              size="small"
              aria-label={l(
                '移除此条用量',
                'Remove usage',
                'この使用量を削除',
                '이 사용량 항목 제거'
              )}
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
                ? l('完成时间', 'Completed at', '完了日時', '완료 시간')
                : l(
                    '起租时间',
                    'Starts at',
                    'レンタル開始日時',
                    '임대 시작 시간'
                  )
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
            − {suffix(row.included_quantity)}{' '}
            {l('已抵扣', 'included', '利用枠の適用分', '차감됨')}
          </span>
        )}
      </div>
      <span className={css.dim}>
        {quantity(row.billable_quantity)}
        {Number(row.unit_scale) !== 1
          ? ' ÷ ' + quantity(row.unit_scale)
          : ''} ×{' '}
        <Money kind="current" currency={currency} value={row.unit_price} unit />{' '}
        / {basis}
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
          {l('预计费用', 'Estimated cost', '概算料金', '예상 요금')}
          <span>
            <CheckCircleOutlined />{' '}
            {l(
              '仅试算 · 不入账',
              'Preview only',
              '試算のみ・請求対象外',
              '모의 계산 전용 · 실제 청구되지 않음'
            )}
          </span>
        </div>
        <div className={css.totalNum}>
          {result ? (
            <Money
              kind="current"
              currency={result.currency}
              value={result.total_amount}
            />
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
                  result.excluded,
                '料金明細 ' +
                  result.lines.length +
                  ' 件、失敗した使用記録 ' +
                  result.excluded +
                  ' 件を除外',
                '요금 상세 ' +
                  result.lines.length +
                  '건, 실패한 사용 기록 ' +
                  result.excluded +
                  '건 제외'
              )
            : pending
              ? l('正在试算…', 'Calculating…', '試算中…', '계산 중…')
              : l(
                  '输入已修改，请重新试算。',
                  'Values changed. Calculate again.',
                  '入力内容が変更されました。もう一度試算してください。',
                  '입력값이 변경되었습니다. 다시 계산하세요.'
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
              result.unmatched + ' unmatched events are excluded.',
              '単価に一致しない使用記録 ' +
                result.unmatched +
                ' 件は合計に含まれていません。',
              '단가와 일치하지 않는 사용 기록 ' +
                result.unmatched +
                '건은 합계에서 제외되었습니다.'
            )}
          />
        )}
        <h3>{l('费用构成', 'Charge details', '料金の内訳', '요금 구성')}</h3>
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
                  title: l(
                    '用量与计算',
                    'Usage and pricing',
                    '使用量と計算式',
                    '사용량 및 계산식'
                  ),
                  render: (_, row) => (
                    <AmountDetail row={row} currency={result.currency} />
                  )
                },
                {
                  title: l('小计', 'Amount', '小計', '소계'),
                  dataIndex: 'amount',
                  align: 'right',
                  render: (v) => (
                    <b>
                      <Money
                        kind="current"
                        value={v}
                        currency={result.currency}
                      />
                    </b>
                  )
                }
              ]}
            />
          ) : (
            <div className={css.blank}>
              <CalculatorOutlined />
              {result
                ? l(
                    '没有可计费用量',
                    'No billable usage',
                    '課金対象の使用量はありません',
                    '과금 대상 사용량이 없습니다.'
                  )
                : l(
                    '试算后显示明细',
                    'Run a preview for details',
                    '試算後に明細が表示されます',
                    '계산 후 상세 내역이 표시됩니다.'
                  )}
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
  const { rate, ready } = useExchange();
  const { locale } = useIntl();
  const f = fxCopy(locale);
  const { displayCurrency } = usePricing();
  if (!ready) return <Spin />;
  const source =
    scenario === 'custom'
      ? initial.offer!
      : convertTrial(demoScenario(scenario), displayCurrency, rate);
  return (
    <div className={css.stack}>
      <div
        role="group"
        aria-label={l('试算场景', 'Scenarios', '試算シナリオ', '계산 시나리오')}
        className={css.scenarios}
      >
        {SCENARIOS.map((key) => {
          const [cn, en, ja, ko, Icon] = scenarioNames[key];
          return (
            <button
              aria-label={l(cn, en, ja, ko)}
              key={key}
              type="button"
              aria-pressed={key === scenario}
              onClick={() => setScenario(key)}
            >
              <Icon />
              {l(cn, en, ja, ko)}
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
            {l('所选价格', 'Selected offer', '選択した価格', '선택한 가격')}
          </button>
        )}
      </div>
      {!rate && <Alert showIcon type="warning" title={f('unavailable')} />}
      <TrialForm
        key={scenario + '-' + reset + '-' + displayCurrency}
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
  const { rate } = useExchange();
  const { locale } = useIntl();
  const [basis, setBasis] = useState(rate?.id);
  const currentCurrency = useRef(source.currency);
  function changeCurrency(next: string) {
    const prev = currentCurrency.current;
    if (prev === next) return;
    const input = {
      ...form.getFieldsValue(true),
      currency: prev
    } as TrialRequest;
    const result = convertTrial(input, next, rate);
    if (result.currency !== next) {
      form.setFieldValue('currency', prev);
      message.warning(fxCopy(locale)(rate ? 'precision' : 'unavailable'));
      return;
    }
    currentCurrency.current = next;
    form.setFieldsValue({
      items: result.items,
      monthly_fee: result.monthly_fee,
      currency: next
    });
    setBasis(rate?.id);
    changed();
  }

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
        l(
          '缓存命中量不能超过输入总量',
          'Cache hits cannot exceed total input',
          'キャッシュヒット数は総入力を超えることはできません',
          '캐시 적중량은 총 입력량을 초과할 수 없습니다.'
        )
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
              ? l(
                  '所选价格试算',
                  'Offer preview',
                  '選択した価格で試算',
                  '선택한 가격으로 계산'
                )
              : l(
                  '示例试算',
                  'Sample estimate',
                  '例を使って試算',
                  '예시로 계산'
                )}
          </h3>
          <Space>
            <Button type="text" icon={<ReloadOutlined />} onClick={reset}>
              {l('重置', 'Reset', 'リセット', '초기화')}
            </Button>
            <Button
              type="primary"
              loading={pending}
              icon={<CalculatorOutlined />}
              onClick={() => void preview()}
            >
              {l('计算费用', 'Calculate', '料金を計算', '요금 계산')}
            </Button>
          </Space>
        </Flex>
        <p className={css.dim}>
          {descriptions(l)[scenario]}
          <TrialReference scenario={scenario} />
          {basis && (
            <span>{' · ' + fxCopy(locale)('preview') + ' v' + basis}</span>
          )}
          {plan &&
            l(
              ' 试算从首笔用量所在月算到最后一笔，期间无用量的月份也收月费。',
              ' The estimate includes every month from the first to the last usage, including idle months.',
              ' 最初の利用月から最後の利用月までが試算対象です。期間中に利用のない月も月額料金が発生します。',
              ' 최초 사용 월부터 마지막 사용 월까지 계산합니다. 이 기간 중 사용량이 없는 달에도 월 요금이 부과됩니다.'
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
                aria-label={l('币种', 'Currency', '通貨', '통화')}
                onChange={changeCurrency}
                disabled={!rate}
                style={{ width: 102 }}
                options={currencyOptions}
              />
            </Form.Item>
            <Switch
              size="small"
              aria-label={l(
                '包月模式',
                'Monthly plan',
                '月額モード',
                '월정액 모드'
              )}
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
              {plan
                ? t('monthly_fee')
                : l('包月套餐', 'Subscription', '月額プラン', '월정액 요금제')}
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
                ? l('模拟用量', 'Sample usage', '試算用の使用量', '모의 사용량')
                : l(
                    '仅为示例，非平台定价',
                    'Sample rates only',
                    '参考例です。実際のプラットフォーム料金とは異なります',
                    '예시이며 플랫폼의 실제 가격과 다릅니다.'
                  )}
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
            <strong>
              {l('模拟用量', 'Usage scenario', '試算用の使用量', '모의 사용량')}
            </strong>
            <span className={css.dim}>
              {l('北京时间', 'UTC+08', '北京時間', '베이징 시간')}
            </span>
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
            {l('计算费用', 'Calculate', '料金を計算', '요금 계산')}
          </Button>
        </Form>
      </section>
      <TrialOutput result={result} pending={pending} failed={failed} />
    </div>
  );
}
