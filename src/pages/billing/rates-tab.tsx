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
import { displayAmount } from './billing-utils';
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
        {currency} {displayAmount(item.unit_price)} / {suffix}
      </div>
      {item.peak && (
        <>
          <div>
            {t('peak')} {currency} {displayAmount(item.peak.unit_price)} /{' '}
            {suffix}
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
  const { l, t, write, org } = usePricing();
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
      currency: row?.currency || 'CNY',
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
        l('结束时间须晚于生效时间', 'End time must be after the start')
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
        message.success(l('已保存计费单价', 'Price saved'));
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
        title: l('确认更改生效价格？', 'Confirm the price change?'),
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
                    'This rate applies to unsettled usage in this interval.'
                  )
                : l(
                    '停用后，新用量将按其他匹配价格结算。',
                    'Other matching rates may apply after disabling.'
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
    if (!row.enabled) return <Tag>{l('未启用', 'Disabled')}</Tag>;
    if (row.effective_to && Date.parse(row.effective_to) <= Date.now())
      return <Tag>{l('已到期', 'Expired')}</Tag>;
    if (Date.parse(row.effective_from) > Date.now())
      return <Tag color="blue">{l('待生效', 'Scheduled')}</Tag>;
    return <Tag color="green">{l('生效中', 'Active')}</Tag>;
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
            placeholder={l('全部计费项', 'All meters')}
            options={METER_TYPES.map((value) => ({ value, label: t(value) }))}
          />
          <span className={css.dim}>
            {l(
              '组织价优先于平台价，指定对象优先于通配。按北京时间结算。',
              'Organization prices take precedence, then exact matches. UTC+08.'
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
            {l('费用试算', 'Cost preview')}
          </Button>
          {write && (
            <Button
              type="primary"
              icon={<PlusOutlined />}
              onClick={() => edit()}
            >
              {l('新增单价', 'Add price')}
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
                      'No prices are available for this scope.'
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
              title: l('单价与时段', 'Rate and schedule'),
              dataIndex: 'unit_price',
              render: (_: unknown, r: PricingRateItem) => (
                <PriceDisplay item={r} currency={r.currency} />
              )
            },
            {
              title: l('生效区间', 'Effective period'),
              dataIndex: 'effective_from',
              render: (v: string, r: PricingRateItem) => (
                <div>
                  {beijing(v).format('YYYY-MM-DD HH:mm')}
                  <div className={css.dim}>
                    {r.effective_to
                      ? beijing(r.effective_to).format('YYYY-MM-DD HH:mm')
                      : l('长期有效', 'No expiry')}
                  </div>
                </div>
              )
            },
            {
              title: l('状态', 'Status'),
              dataIndex: 'enabled',
              render: (_: unknown, r: PricingRateItem) => state(r)
            },
            {
              title: l('操作', 'Actions'),
              key: 'actions',
              dataIndex: 'id',
              render: (_: number, r: PricingRateItem) => (
                <Space size={0}>
                  <Button type="link" size="small" onClick={() => onTry(r)}>
                    {l('试算', 'Try')}
                  </Button>
                  {write && (!org || org === r.scope_id) && (
                    <>
                      <Button type="link" size="small" onClick={() => edit(r)}>
                        {l('编辑', 'Edit')}
                      </Button>
                      <Popconfirm
                        title={l('确认删除此价格？', 'Delete this price?')}
                        description={l(
                          '已入账明细保持不变。',
                          'Posted charges are preserved.'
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
                          {l('删除', 'Delete')}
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
            editor ? l('编辑单价', 'Edit price') : l('新增单价', 'Add price')
          }
          onCancel={() => setEditor(undefined)}
          confirmLoading={saving}
          onOk={() => void save()}
          okText={l('保存', 'Save')}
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
                          placeholder={l('选择组织', 'Select organization')}
                        />
                      </Form.Item>
                    ) : (
                      <Form.Item label={t('organization')}>
                        <Select
                          disabled
                          placeholder={l('全部组织', 'All organizations')}
                        />
                      </Form.Item>
                    )
                  }
                </Form.Item>
              </Col>
              <Col span={7}>
                <Form.Item
                  name="currency"
                  label={l('币种', 'Currency')}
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
                'Choose one mode per target and period. Machine or card hours, requests or volume.'
              )}
            </p>
            <Row gutter={12}>
              <Col span={12}>
                <Form.Item
                  name="start"
                  label={l('生效时间 · 北京时间', 'Starts · UTC+08')}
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
                  label={l('结束时间 · 北京时间', 'Ends · UTC+08')}
                >
                  <DatePicker
                    showTime={{ format: 'HH:mm' }}
                    format="YYYY-MM-DD HH:mm"
                    placeholder={l('长期有效', 'No expiry')}
                  />
                </Form.Item>
              </Col>
            </Row>
            <Space>
              <Form.Item name="enabled" noStyle valuePropName="checked">
                <Switch aria-label={t('enabled')} />
              </Form.Item>
              <span>{l('启用此价格', 'Enable this price')}</span>
            </Space>
          </Form>
        </Modal>
      )}
    </div>
  );
}
