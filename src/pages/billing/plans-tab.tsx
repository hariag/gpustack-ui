import {
  activateBillingPlan,
  createBillingPlan,
  deleteBillingPlan,
  endBillingPlan,
  queryBillingPlans,
  type BillingPlan,
  type ContractItem
} from '@/services/enterprise/apis';
import {
  CalculatorOutlined,
  PlusOutlined,
  ReloadOutlined
} from '@ant-design/icons';
import {
  Alert,
  App,
  Button,
  Col,
  DatePicker,
  Flex,
  Form,
  Input,
  InputNumber,
  Modal,
  Popconfirm,
  Progress,
  Row,
  Select,
  Space,
  Spin,
  Table,
  Tag,
  Typography
} from 'antd';
import type { Dayjs } from 'dayjs';
import { useCallback, useEffect, useState } from 'react';
import { BillingEmpty } from './billing-overview';
import { displayAmount } from './billing-utils';
import {
  currencyOptions,
  decimalProps,
  failureText,
  need,
  orgName,
  orgOptions,
  PlanTerms,
  useBillableOrgs,
  usePricing,
  useTargets
} from './price-fields';
import { PriceDisplay } from './rates-tab';
import {
  beijing,
  cleanTerm,
  makeTerm,
  periodNow,
  priceError,
  quantity,
  REQUEST,
  unit
} from './tariffs';
import css from './tariffs.module.less';

function PlanBenefits({ plan }: { plan: BillingPlan }) {
  const { t, l } = usePricing();
  return (
    <Table
      size="middle"
      pagination={false}
      dataSource={plan.items}
      rowKey={(row) => JSON.stringify([row.meter_type, row.target_key])}
      scroll={{ x: 720 }}
      columns={[
        {
          title: t('meter_type'),
          dataIndex: 'meter_type',
          render: (v) => t(v)
        },
        {
          title: t('target'),
          dataIndex: 'target_key',
          render: (v) => (
            <div className={css.truncate} title={v}>
              {v === '*' ? t('wildcard') : v}
            </div>
          )
        },
        {
          title: l('每月额度', 'Monthly allowance'),
          dataIndex: 'included_units',
          render: (v, item) =>
            quantity(v ?? 0) + ' ' + unit(item.meter_type, item.unit_scale, l)
        },
        {
          title: l('本月已抵扣', 'Used this month'),
          render: (_, item, index) => {
            const used = plan.used_units?.[index] ?? 0;
            const cap = Number(item.included_units);
            if (
              !cap ||
              !plan.enabled ||
              plan.current_month < plan.first_month ||
              (plan.last_month && plan.current_month > plan.last_month)
            )
              return '—';
            return (
              <div>
                <span>
                  {quantity(used)} / {quantity(cap)}
                </span>
                <Progress
                  size="small"
                  showInfo={false}
                  percent={Math.min(100, (100 * Number(used)) / cap)}
                  style={{ maxWidth: 170, display: 'block' }}
                />
              </div>
            );
          }
        },
        {
          title: l('超额单价', 'Overage pricing'),
          render: (_, item) => (
            <PriceDisplay item={item} currency={plan.currency} />
          )
        }
      ]}
    />
  );
}

export function PlansTab({ onTry }: { onTry: (row?: BillingPlan) => void }) {
  const { l, t, org, write } = usePricing();
  const { message, modal } = App.useApp();
  const orgs = useBillableOrgs();
  const [rows, setRows] = useState<BillingPlan[]>([]);
  const [failed, setFailed] = useState(false);
  const [pending, setPending] = useState(false);
  const [edit, setEdit] = useState(false);
  const [ending, setEnding] = useState<BillingPlan>();
  const [last, setLast] = useState<Dayjs | null>(null);
  const [busy, setBusy] = useState(false);
  const targets = useTargets(edit);
  const [form] = Form.useForm();
  const current = periodNow();
  const load = useCallback(async () => {
    setPending(true);
    try {
      setRows((await queryBillingPlans()) || []);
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
  function open() {
    form.resetFields();
    form.setFieldsValue({
      owner: org,
      first: beijing().add(1, 'month').startOf('month'),
      currency: 'CNY',
      items: [makeTerm(REQUEST)]
    });
    setEdit(true);
  }
  async function apply(op: () => Promise<unknown>) {
    if (busy) return;
    setBusy(true);
    try {
      await op();
      setEdit(false);
      setEnding(undefined);
      message.success(l('已更新套餐', 'Subscription updated'));
      await load();
    } catch (e) {
      message.error(failureText(e, l));
    } finally {
      setBusy(false);
    }
  }
  async function draft() {
    try {
      await form.validateFields();
    } catch {
      return;
    }
    const v = form.getFieldsValue(true);
    const items: ContractItem[] = v.items.map((it: ContractItem) =>
      cleanTerm(it, true)
    );
    const err = priceError(items, true, l);
    if (err) {
      message.error(err);
      return;
    }
    const first = v.first.format('YYYY-MM');
    const end = v.last?.format('YYYY-MM') || null;
    if (first < current || (end && end < first)) {
      message.error(
        l(
          '请检查起止月份，最早可从本月开始。',
          'Check the term. The earliest start is this month.'
        )
      );
      return;
    }
    await apply(() =>
      createBillingPlan({
        name: v.name.trim(),
        owner_principal_id: v.owner,
        currency: v.currency,
        monthly_fee: v.monthly_fee,
        first_month: first,
        last_month: end,
        items
      })
    );
  }
  function activate(plan: BillingPlan) {
    modal.confirm({
      title: l('确认启用包月套餐？', 'Activate subscription?'),
      width: 780,
      content: (
        <div className={css.stack}>
          <strong>
            {orgName(orgs, plan.owner_principal_id)} · {plan.name} ·{' '}
            {plan.currency} {displayAmount(plan.monthly_fee)} /{' '}
            {l('月', 'month')}
          </strong>
          <PlanBenefits plan={plan} />
          <Alert
            showIcon
            type="warning"
            title={
              plan.first_month === current
                ? l(
                    '本月起立即收取全月套餐费，已生效月份不能撤销。',
                    'The full monthly fee posts immediately. Active months cannot be removed.'
                  )
                : l(
                    '从 ' +
                      plan.first_month +
                      ' 起每月收取固定费，超出额度另收。',
                    'Monthly charges start in ' +
                      plan.first_month +
                      ', plus overage.'
                  )
            }
          />
        </div>
      ),
      okText: l('确认启用', 'Activate'),
      onOk: () => apply(() => activateBillingPlan(plan.id))
    });
  }
  const status = (p: BillingPlan) => {
    if (!p.enabled) return <Tag>{t('draft')}</Tag>;
    if (current < p.first_month)
      return <Tag color="blue">{l('待生效', 'Scheduled')}</Tag>;
    if (p.last_month && current > p.last_month)
      return <Tag>{l('已结束', 'Ended')}</Tag>;
    return <Tag color="green">{l('生效中', 'Active')}</Tag>;
  };
  return (
    <div className={css.stack}>
      <Flex align="center" justify="space-between" wrap gap={16}>
        <Typography.Text type="secondary">
          {l(
            '按组织收取月费，成员共享额度。每月 1 日零时重置，超出部分按约定单价计费。',
            'Organization allowances reset at midnight on the first day of each month (UTC+08). Overage is billed separately.'
          )}
        </Typography.Text>
        <Space>
          <Button
            aria-label={t('refresh')}
            icon={<ReloadOutlined />}
            loading={pending}
            onClick={() => void load()}
          />
          <Button icon={<CalculatorOutlined />} onClick={() => onTry()}>
            {l('套餐试算', 'Preview a plan')}
          </Button>
          {write && (
            <Button type="primary" icon={<PlusOutlined />} onClick={open}>
              {l('新增套餐', 'New subscription')}
            </Button>
          )}
        </Space>
      </Flex>
      {failed ? (
        <Alert title={t('loadError')} type="error" />
      ) : (
        <Spin spinning={pending}>
          {!rows.length ? (
            <div className={css.empty}>
              <BillingEmpty
                title={l('暂无包月套餐', 'No subscriptions')}
                hint={
                  write
                    ? l(
                        '先创建草稿，核对费用和额度后再启用。',
                        'Create a draft and check its terms before activation.'
                      )
                    : l(
                        '当前组织还没有已启用的套餐。',
                        'No subscription has been activated for this organization.'
                      )
                }
              />
            </div>
          ) : (
            <div className={css.stack}>
              {rows.map((p) => {
                const scheduled = p.first_month > current;
                return (
                  <section key={p.id} className={css.panel}>
                    <Flex
                      align="center"
                      justify="space-between"
                      wrap
                      gap={12}
                      className={css.planHead}
                    >
                      <div>
                        <Space wrap>
                          <h3>{p.name}</h3>
                          {status(p)}
                          <b className={css.price}>
                            {p.currency} {displayAmount(p.monthly_fee)} /{' '}
                            {l('月', 'month')}
                          </b>
                        </Space>
                        <div className={css.dim}>
                          {orgName(orgs, p.owner_principal_id)} ·{' '}
                          {p.first_month} {l('至', 'to')}{' '}
                          {p.last_month || l('长期', 'ongoing')}
                        </div>
                      </div>
                      <Space>
                        <Button
                          size="small"
                          type="link"
                          onClick={() => onTry(p)}
                        >
                          {l('试算', 'Try')}
                        </Button>
                        {write && !p.enabled && (
                          <Button
                            type="primary"
                            size="small"
                            loading={busy}
                            onClick={() => activate(p)}
                          >
                            {l('启用套餐', 'Activate')}
                          </Button>
                        )}
                        {write && (!p.enabled || scheduled) && (
                          <Popconfirm
                            title={l(
                              '确定删除未生效的套餐？',
                              'Remove this pending subscription?'
                            )}
                            onConfirm={() =>
                              apply(() => deleteBillingPlan(p.id))
                            }
                          >
                            <Button type="text" danger size="small">
                              {l('删除', 'Delete')}
                            </Button>
                          </Popconfirm>
                        )}
                        {write &&
                          p.enabled &&
                          !scheduled &&
                          (!p.last_month || current < p.last_month) && (
                            <Button
                              onClick={() => {
                                setEnding(p);
                                setLast(beijing());
                              }}
                              size="small"
                            >
                              {l('设置终止月份', 'Set end month')}
                            </Button>
                          )}
                      </Space>
                    </Flex>
                    <PlanBenefits plan={p} />
                  </section>
                );
              })}
            </div>
          )}
        </Spin>
      )}
      {write && (
        <Modal
          title={l('新增包月套餐', 'New subscription')}
          open={edit}
          forceRender
          width={760}
          onOk={() => void draft()}
          confirmLoading={busy}
          onCancel={() => setEdit(false)}
          okText={l('保存草稿', 'Save draft')}
          styles={{
            body: {
              maxHeight: '72vh',
              overflow: 'auto',
              padding: '8px 8px 4px 0'
            }
          }}
        >
          <Form
            form={form}
            className={css.form}
            colon={false}
            layout="vertical"
          >
            <Row gutter={16}>
              <Col span={12}>
                <Form.Item
                  name="name"
                  label={l('套餐名称', 'Plan name')}
                  rules={[{ required: true, whitespace: true, max: 128 }]}
                >
                  <Input maxLength={128} />
                </Form.Item>
              </Col>
              <Col span={12}>
                <Form.Item name="owner" label={t('organization')} rules={need}>
                  <Select
                    disabled={Boolean(org)}
                    options={orgOptions(orgs)}
                    showSearch={{ optionFilterProp: 'label' }}
                    placeholder={l('选择组织', 'Select organization')}
                  />
                </Form.Item>
              </Col>
              <Col span={7}>
                <Form.Item
                  name="monthly_fee"
                  label={t('monthly_fee')}
                  rules={need}
                >
                  <InputNumber {...decimalProps} />
                </Form.Item>
              </Col>
              <Col span={5}>
                <Form.Item
                  name="currency"
                  label={l('币种', 'Currency')}
                  rules={need}
                >
                  <Select options={currencyOptions} />
                </Form.Item>
              </Col>
              <Col span={6}>
                <Form.Item
                  name="first"
                  label={l('生效月份', 'First month')}
                  rules={need}
                >
                  <DatePicker
                    picker="month"
                    allowClear={false}
                    disabledDate={(d) => d.format('YYYY-MM') < current}
                  />
                </Form.Item>
              </Col>
              <Col span={6}>
                <Form.Item name="last" label={l('最后计费月', 'Last month')}>
                  <DatePicker
                    picker="month"
                    placeholder={l('持续订阅', 'Ongoing')}
                    disabledDate={(d) => d.format('YYYY-MM') < current}
                  />
                </Form.Item>
              </Col>
            </Row>
            <div className={css.note}>
              {l(
                '按自然月收取全额月费，未用额度不结转。每项额度按所选单位填写，未包含的项目使用匹配的单价。',
                'Each calendar month incurs the full fee. Included units expire at month end. Other meters follow applicable prices.'
              )}
            </div>
            <PlanTerms targets={targets} />
          </Form>
        </Modal>
      )}
      <Modal
        open={Boolean(ending)}
        title={l('最后计费月', 'Final billed month')}
        onCancel={() => setEnding(undefined)}
        okButtonProps={{ disabled: !last }}
        confirmLoading={busy}
        onOk={() =>
          ending &&
          last &&
          apply(() => endBillingPlan(ending.id, last.format('YYYY-MM')))
        }
      >
        <p>
          {ending?.name} ·{' '}
          {l(
            '选定月份仍收取全月费用，次月停止续费。',
            'The selected month is charged in full, then renewals stop.'
          )}
        </p>
        <DatePicker
          picker="month"
          value={last}
          onChange={setLast}
          allowClear={false}
          disabledDate={(d) =>
            d.format('YYYY-MM') < current ||
            Boolean(
              ending?.last_month && d.format('YYYY-MM') > ending.last_month
            )
          }
        />
      </Modal>
    </div>
  );
}
