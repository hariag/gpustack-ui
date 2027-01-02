import {
  createPricingRate,
  deletePricingRate,
  queryPricingRates,
  updatePricingRate,
  type ContractItem,
  type PricingRateItem
} from '@/services/enterprise/apis';
import {
  CalculatorOutlined,
  PlusOutlined,
  ReloadOutlined
} from '@ant-design/icons';
import { Table as SealTable } from '@tokenflash/core-ui';
import {
  Alert,
  App,
  Button,
  Col,
  DatePicker,
  Flex,
  Form,
  Modal,
  Popconfirm,
  Row,
  Select,
  Space,
  Switch,
  Tag,
  Typography
} from 'antd';
import { useCallback, useEffect, useState } from 'react';
import { BillingEmpty } from './billing-overview';
import { Money } from './money';
import {
  currencyOptions,
  failureText,
  need,
  orgName,
  orgOptions,
  PriceFields,
  useBillableOrgs,
  usePricing,
  useTargets
} from './price-fields';
import {
  atBeijing,
  beijing,
  cleanTerm,
  makeTerm,
  METER_TYPES,
  priceError,
  REQUEST,
  unit,
  windowText
} from './tariffs';
import css from './tariffs.module.less';

export function PriceDisplay({
  item,
  currency
}: {
  item: ContractItem;
  currency: string;
}) {
  const { l, t } = usePricing();
  const suffix = unit(item.meter_type, item.unit_scale, l);
  return (
    <div className={css.cost}>
      <div>
        {item.peak ? t('off_peak') + ' ' : ''}
        <Money
          kind="current"
          value={item.unit_price}
          currency={currency}
          unit
        />{' '}
        / {suffix}
      </div>
      {item.peak && (
        <>
          <div>
            {t('peak')}{' '}
            <Money
              kind="current"
              value={item.peak.unit_price}
              currency={currency}
              unit
            />{' '}
            / {suffix}
          </div>
          <span className={css.dim}>{windowText(item.peak, l)}</span>
        </>
      )}
    </div>
  );
}
export function RatesTab({
  onTry
}: {
  onTry: (row?: PricingRateItem) => void;
}) {
  const { l, t, write, org, displayCurrency } = usePricing();
  const orgs = useBillableOrgs();
  const { message, modal } = App.useApp();
  const [rows, setRows] = useState<PricingRateItem[]>([]);
  const [failed, setFailed] = useState(false);
  const [pending, setPending] = useState(false);
  const [saving, setSaving] = useState(false);
  const [editor, setEditor] = useState<PricingRateItem | null | undefined>();
  const [meter, setMeter] = useState<string>();
  const [form] = Form.useForm();
  const open = editor !== undefined;
  const targets = useTargets(open);
  const load = useCallback(async () => {
    setPending(true);
    try {
      setRows((await queryPricingRates()) || []);
      setFailed(false);
    } catch {
      setFailed(true);
    } finally {
      setPending(false);
    }
  }, []);
  useEffect(() => {
    void load();
  }, [load]);
  function edit(row?: PricingRateItem) {
    setEditor(row || null);
    form.resetFields();
    form.setFieldsValue({
      scope_type: row?.scope_type ?? (org ? 'organization' : 'platform'),
      scope_id: row?.scope_id || org,
      currency: row?.currency || displayCurrency,
      items: row
        ? [{ ...cleanTerm(row), unit_scale: Number(row.unit_scale) }]
        : [makeTerm(REQUEST)],
      start: row
        ? beijing(row.effective_from)
        : beijing().add(1, 'hour').startOf('hour'),
      end: row?.effective_to ? beijing(row.effective_to) : null,
      enabled: row?.enabled ?? false
    });
  }
  async function save() {
    try {
      await form.validateFields();
    } catch {
      return;
    }
    const v = form.getFieldsValue(true);
    const terms = cleanTerm(v.items[0]);
    const error = priceError([terms], false, l);
    if (error) {
      message.error(error);
      return;
    }
    if (v.end && !v.end.isAfter(v.start)) {
      message.error(
        l(
          '结束时间须晚于生效时间',
          'End time must be after the start',
          '終了日時は適用開始日時より後にしてください',
          '종료 시간은 적용 시작 시간보다 늦어야 합니다.'
        )
      );
      return;
    }
    const apply = async () => {
      setSaving(true);
      try {
        const mutable = {
          unit_price: terms.unit_price,
          unit_scale: terms.unit_scale,
          peak: terms.peak,
          enabled: v.enabled,
          effective_to: v.end ? atBeijing(v.end) : null
        };
        if (editor) await updatePricingRate(editor.id, mutable);
        else
          await createPricingRate({
            ...terms,
            ...mutable,
            currency: v.currency,
            scope_type: v.scope_type,
            scope_id: v.scope_type === 'organization' ? v.scope_id : 0,
            effective_from: atBeijing(v.start)
          });
        message.success(
          l(
            '已保存计费单价',
            'Price saved',
            '課金単価を保存しました',
            '과금 단가를 저장했습니다.'
          )
        );
        setEditor(undefined);
        await load();
      } catch (e) {
        message.error(failureText(e, l));
      } finally {
        setSaving(false);
      }
    };
    if (v.enabled || editor?.enabled) {
      modal.confirm({
        title: l(
          '确认更改生效价格？',
          'Confirm the price change?',
          '適用中の価格を変更しますか？',
          '적용 중인 가격을 변경하시겠습니까?'
        ),
        content: (
          <Space direction="vertical">
            <span>
              {v.scope_type === 'platform'
                ? t('platform')
                : orgName(orgs, v.scope_id)}{' '}
              · {t(terms.meter_type)} · {terms.target_key}
            </span>
            <PriceDisplay item={terms} currency={v.currency} />
            <span>
              {v.enabled
                ? l(
                    '生效期间的未入账用量将按此规则结算。',
                    'This rate applies to unsettled usage in this interval.',
                    '適用期間内の未計上の使用量は、このルールで精算されます。',
                    '적용 기간 중 아직 반영되지 않은 사용량은 이 규칙에 따라 정산됩니다.'
                  )
                : l(
                    '停用后，新用量将按其他匹配价格结算。',
                    'Other matching rates may apply after disabling.',
                    '無効にすると、以降の使用量には条件に一致する他の価格が適用されます。',
                    '비활성화하면 이후 사용량은 조건에 맞는 다른 가격으로 정산됩니다.'
                  )}
            </span>
          </Space>
        ),
        onOk: apply
      });
    } else await apply();
  }
  const data = meter ? rows.filter((r) => r.meter_type === meter) : rows;
  function state(row: PricingRateItem) {
    if (!row.enabled)
      return <Tag>{l('未启用', 'Disabled', '無効', '비활성화됨')}</Tag>;
    if (row.effective_to && Date.parse(row.effective_to) <= Date.now())
      return <Tag>{l('已到期', 'Expired', '期限切れ', '만료됨')}</Tag>;
    if (Date.parse(row.effective_from) > Date.now())
      return (
        <Tag color="blue">
          {l('待生效', 'Scheduled', '適用開始前', '적용 예정')}
        </Tag>
      );
    return (
      <Tag color="green">{l('生效中', 'Active', '適用中', '적용 중')}</Tag>
    );
  }
  return (
    <div className={css.stack}>
      <Flex justify="space-between" align="center" gap={12} wrap>
        <Flex align="center" gap={12}>
          <Select
            allowClear
            value={meter}
            style={{ minWidth: 178 }}
            onChange={setMeter}
            placeholder={l(
              '全部计费项',
              'All meters',
              'すべての課金項目',
              '모든 과금 항목'
            )}
            options={METER_TYPES.map((value) => ({ value, label: t(value) }))}
          />
          <span className={css.dim}>
            {l(
              '组织价优先于平台价，指定对象优先于通配。按北京时间结算。',
              'Organization prices take precedence, then exact matches. UTC+08.',
              '組織価格をプラットフォーム価格より優先し、個別指定をワイルドカードより優先します。精算は北京時間に基づきます。',
              '조직 가격이 플랫폼 가격보다 우선하며 개별 대상 지정이 와일드카드보다 우선합니다. 베이징 시간을 기준으로 정산합니다.'
            )}
          </span>
        </Flex>
        <Space>
          <Button
            aria-label={t('refresh')}
            loading={pending}
            onClick={() => void load()}
            icon={<ReloadOutlined />}
          />
          <Button icon={<CalculatorOutlined />} onClick={() => onTry()}>
            {l('费用试算', 'Cost preview', '料金の試算', '예상 비용 계산')}
          </Button>
          {write && (
            <Button
              type="primary"
              icon={<PlusOutlined />}
              onClick={() => edit()}
            >
              {l('新增单价', 'Add price', '単価を追加', '단가 추가')}
            </Button>
          )}
        </Space>
      </Flex>
      {failed ? (
        <Alert
          type="error"
          title={t('loadError')}
          action={<Button onClick={() => void load()}>{t('retry')}</Button>}
        />
      ) : (
        <SealTable
          rowKey="id"
          loading={pending}
          dataSource={data}
          scroll={{ x: true }}
          empty={
            <BillingEmpty
              title={t('rateEmpty')}
              hint={
                write
                  ? t('rateHint')
                  : l(
                      '当前范围没有可用价格。',
                      'No prices are available for this scope.',
                      '現在の範囲で利用できる価格はありません。',
                      '현재 범위에서 사용할 수 있는 가격이 없습니다.'
                    )
              }
            />
          }
          pagination={{ hideOnSinglePage: true, pageSize: 15 }}
          columns={[
            {
              title: t('meter_type'),
              dataIndex: 'meter_type',
              render: (v: string) => (
                <Typography.Text strong>{t(v)}</Typography.Text>
              )
            },
            {
              title: t('scope'),
              dataIndex: 'scope_type',
              render: (v: string, r: PricingRateItem) =>
                v === 'platform' ? t('platform') : orgName(orgs, r.scope_id)
            },
            {
              title: t('target'),
              dataIndex: 'target_key',
              render: (v: string) => (
                <span className={css.truncate} title={v}>
                  {v === '*' ? t('wildcard') : v}
                </span>
              )
            },
            {
              title: l(
                '单价与时段',
                'Rate and schedule',
                '単価と時間帯',
                '단가 및 시간대'
              ),
              dataIndex: 'unit_price',
              render: (_: unknown, r: PricingRateItem) => (
                <PriceDisplay item={r} currency={r.currency} />
              )
            },
            {
              title: l('生效区间', 'Effective period', '適用期間', '적용 기간'),
              dataIndex: 'effective_from',
              render: (v: string, r: PricingRateItem) => (
                <div>
                  {beijing(v).format('YYYY-MM-DD HH:mm')}
                  <div className={css.dim}>
                    {r.effective_to
                      ? beijing(r.effective_to).format('YYYY-MM-DD HH:mm')
                      : l('长期有效', 'No expiry', '無期限', '무기한')}
                  </div>
                </div>
              )
            },
            {
              title: l('状态', 'Status', '状態', '상태'),
              dataIndex: 'enabled',
              render: (_: unknown, r: PricingRateItem) => state(r)
            },
            {
              title: l('操作', 'Actions', '操作', '작업'),
              key: 'actions',
              dataIndex: 'id',
              render: (_: number, r: PricingRateItem) => (
                <Space size={0}>
                  <Button type="link" size="small" onClick={() => onTry(r)}>
                    {l('试算', 'Try', '試算', '예상 비용 계산')}
                  </Button>
                  {write && (!org || org === r.scope_id) && (
                    <>
                      <Button type="link" size="small" onClick={() => edit(r)}>
                        {l('编辑', 'Edit', '編集', '편집')}
                      </Button>
                      <Popconfirm
                        title={l(
                          '确认删除此价格？',
                          'Delete this price?',
                          'この価格を削除しますか？',
                          '이 가격을 삭제하시겠습니까?'
                        )}
                        description={l(
                          '已入账明细保持不变。',
                          'Posted charges are preserved.',
                          '計上済みの明細は変更されません。',
                          '이미 반영된 내역은 변경되지 않습니다.'
                        )}
                        onConfirm={async () => {
                          try {
                            await deletePricingRate(r.id);
                            await load();
                          } catch (e) {
                            message.error(failureText(e, l));
                          }
                        }}
                      >
                        <Button type="link" size="small" danger>
                          {l('删除', 'Delete', '削除', '삭제')}
                        </Button>
                      </Popconfirm>
                    </>
                  )}
                </Space>
              )
            }
          ]}
        />
      )}
      {write && (
        <Modal
          forceRender
          open={open}
          width={680}
          title={
            editor
              ? l('编辑单价', 'Edit price', '単価を編集', '단가 편집')
              : l('新增单价', 'Add price', '単価を追加', '단가 추가')
          }
          onCancel={() => setEditor(undefined)}
          confirmLoading={saving}
          onOk={() => void save()}
          okText={l('保存', 'Save', '保存', '저장')}
          styles={{
            body: {
              maxHeight: '72vh',
              overflow: 'auto',
              padding: '8px 6px 4px 0'
            }
          }}
        >
          <Form
            form={form}
            colon={false}
            layout="vertical"
            className={css.form}
          >
            <Row gutter={12}>
              <Col span={8}>
                <Form.Item label={t('scope')} name="scope_type" rules={need}>
                  <Select
                    disabled={Boolean(editor || org)}
                    options={['platform', 'organization'].map((value) => ({
                      label: t(value),
                      value
                    }))}
                  />
                </Form.Item>
              </Col>
              <Col span={9}>
                <Form.Item noStyle shouldUpdate>
                  {() =>
                    form.getFieldValue('scope_type') === 'organization' ? (
                      <Form.Item
                        label={t('organization')}
                        name="scope_id"
                        rules={need}
                      >
                        <Select
                          disabled={Boolean(org || editor)}
                          showSearch={{ optionFilterProp: 'label' }}
                          options={orgOptions(orgs)}
                          placeholder={l(
                            '选择组织',
                            'Select organization',
                            '組織を選択',
                            '조직 선택'
                          )}
                        />
                      </Form.Item>
                    ) : (
                      <Form.Item label={t('organization')}>
                        <Select
                          disabled
                          placeholder={l(
                            '全部组织',
                            'All organizations',
                            'すべての組織',
                            '모든 조직'
                          )}
                        />
                      </Form.Item>
                    )
                  }
                </Form.Item>
              </Col>
              <Col span={7}>
                <Form.Item
                  name="currency"
                  label={l('币种', 'Currency', '通貨', '통화')}
                  rules={need}
                >
                  <Select
                    disabled={Boolean(editor)}
                    options={currencyOptions}
                  />
                </Form.Item>
              </Col>
            </Row>
            <PriceFields
              index={0}
              plan={false}
              immutable={Boolean(editor)}
              targets={targets}
            />
            <p className={css.dim}>
              {l(
                '同一对象和时段只采用一种计费方式。整机与卡时互斥，按次与按量互斥。',
                'Choose one mode per target and period. Machine or card hours, requests or volume.',
                '同じ対象と時間帯には 1 つの課金方式のみ適用できます。マシン単位と GPU 時間単位、リクエスト単位と使用量単位はそれぞれ併用できません。',
                '같은 대상과 시간대에는 한 가지 과금 방식만 적용됩니다. 머신 단위와 GPU 시간 단위, 요청 건수와 사용량 기반 과금은 각각 함께 적용할 수 없습니다.'
              )}
            </p>
            <Row gutter={12}>
              <Col span={12}>
                <Form.Item
                  name="start"
                  label={l(
                    '生效时间 · 北京时间',
                    'Starts · UTC+08',
                    '適用開始日時（北京時間）',
                    '적용 시작 시간 · 베이징 시간'
                  )}
                  rules={need}
                >
                  <DatePicker
                    disabled={Boolean(editor)}
                    showTime={{ format: 'HH:mm' }}
                    format="YYYY-MM-DD HH:mm"
                    allowClear={false}
                  />
                </Form.Item>
              </Col>
              <Col span={12}>
                <Form.Item
                  name="end"
                  label={l(
                    '结束时间 · 北京时间',
                    'Ends · UTC+08',
                    '終了日時（北京時間）',
                    '종료 시간 · 베이징 시간'
                  )}
                >
                  <DatePicker
                    showTime={{ format: 'HH:mm' }}
                    format="YYYY-MM-DD HH:mm"
                    placeholder={l('长期有效', 'No expiry', '無期限', '무기한')}
                  />
                </Form.Item>
              </Col>
            </Row>
            <Space>
              <Form.Item name="enabled" noStyle valuePropName="checked">
                <Switch aria-label={t('enabled')} />
              </Form.Item>
              <span>
                {l(
                  '启用此价格',
                  'Enable this price',
                  'この価格を有効化',
                  '이 가격 활성화'
                )}
              </span>
            </Space>
          </Form>
        </Modal>
      )}
    </div>
  );
}
