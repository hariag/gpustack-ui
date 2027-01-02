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
import { Money } from './money';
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
          title: l(
            '每月额度',
            'Monthly allowance',
            '月間の利用枠',
            '월 기본 제공량'
          ),
          dataIndex: 'included_units',
          render: (v, item) =>
            quantity(v ?? 0) + ' ' + unit(item.meter_type, item.unit_scale, l)
        },
        {
          title: l(
            '本月已抵扣',
            'Used this month',
            '今月の利用枠消化分',
            '이번 달 차감량'
          ),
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
          title: l('超额单价', 'Overage pricing', '超過単価', '초과 단가'),
          render: (_, item) => (
            <PriceDisplay item={item} currency={plan.currency} />
          )
        }
      ]}
    />
  );
}

export function PlansTab({ onTry }: { onTry: (row?: BillingPlan) => void }) {
  const { l, t, org, write, displayCurrency } = usePricing();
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
      currency: displayCurrency,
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
      message.success(
        l(
          '已更新套餐',
          'Subscription updated',
          'プランを更新しました',
          '요금제를 업데이트했습니다.'
        )
      );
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
          'Check the term. The earliest start is this month.',
          '開始月と終了月を確認してください。開始月には今月以降を指定できます。',
          '시작 월과 종료 월을 확인하세요. 이번 달부터 시작할 수 있습니다.'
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
      title: l(
        '确认启用包月套餐？',
        'Activate subscription?',
        '月額プランを有効にしますか？',
        '월정액 요금제를 활성화하시겠습니까?'
      ),
      width: 780,
      content: (
        <div className={css.stack}>
          <strong>
            {orgName(orgs, plan.owner_principal_id)} · {plan.name} ·{' '}
            <Money
              kind="current"
              value={plan.monthly_fee}
              currency={plan.currency}
            />{' '}
            / {l('月', 'month', '月', '월')}
          </strong>
          <PlanBenefits plan={plan} />
          <Alert
            showIcon
            type="warning"
            title={
              plan.first_month === current
                ? l(
                    '本月起立即收取全月套餐费，已生效月份不能撤销。',
                    'The full monthly fee posts immediately. Active months cannot be removed.',
                    '今月分の月額料金が直ちに全額請求されます。適用済みの月は取り消せません。',
                    '이번 달 월 요금 전액이 즉시 청구됩니다. 이미 적용된 달은 취소할 수 없습니다.'
                  )
                : l(
                    '从 ' +
                      plan.first_month +
                      ' 起每月收取固定费，超出额度另收。',
                    'Monthly charges start in ' +
                      plan.first_month +
                      ', plus overage.',
                    plan.first_month +
                      ' から毎月定額料金が発生し、利用枠を超えた分は別途請求されます。',
                    plan.first_month +
                      '부터 매월 고정 요금이 부과되며 초과 사용분은 별도로 청구됩니다.'
                  )
            }
          />
        </div>
      ),
      okText: l('确认启用', 'Activate', '有効にする', '활성화'),
      onOk: () => apply(() => activateBillingPlan(plan.id))
    });
  }
  const status = (p: BillingPlan) => {
    if (!p.enabled) return <Tag>{t('draft')}</Tag>;
    if (current < p.first_month)
      return (
        <Tag color="blue">
          {l('待生效', 'Scheduled', '適用開始前', '적용 예정')}
        </Tag>
      );
    if (p.last_month && current > p.last_month)
      return <Tag>{l('已结束', 'Ended', '終了済み', '종료됨')}</Tag>;
    return (
      <Tag color="green">{l('生效中', 'Active', '適用中', '적용 중')}</Tag>
    );
  };
  return (
    <div className={css.stack}>
      <Flex align="center" justify="space-between" wrap gap={16}>
        <Typography.Text type="secondary">
          {l(
            '按组织收取月费，成员共享额度。每月 1 日零时重置，超出部分按约定单价计费。',
            'Organization allowances reset at midnight on the first day of each month (UTC+08). Overage is billed separately.',
            '月額料金は組織ごとに請求され、利用枠はメンバー全員で共有します。毎月 1 日の午前 0 時に利用枠がリセットされ、超過分には契約単価が適用されます。',
            '조직 단위로 월 요금을 청구하며 구성원이 기본 제공량을 공유합니다. 매월 1일 0시에 초기화되며 초과분은 약정 단가로 과금됩니다.'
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
            {l(
              '套餐试算',
              'Preview a plan',
              'プランを試算',
              '요금제 예상 비용 계산'
            )}
          </Button>
          {write && (
            <Button type="primary" icon={<PlusOutlined />} onClick={open}>
              {l('新增套餐', 'New subscription', 'プランを追加', '요금제 추가')}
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
                title={l(
                  '暂无包月套餐',
                  'No subscriptions',
                  '月額プランはありません',
                  '월정액 요금제가 없습니다.'
                )}
                hint={
                  write
                    ? l(
                        '先创建草稿，核对费用和额度后再启用。',
                        'Create a draft and check its terms before activation.',
                        '下書きを作成し、料金と利用枠を確認してから有効にしてください。',
                        '먼저 초안을 만들고 요금과 기본 제공량을 확인한 후 활성화하세요.'
                      )
                    : l(
                        '当前组织还没有已启用的套餐。',
                        'No subscription has been activated for this organization.',
                        'この組織に有効なプランはありません。',
                        '현재 조직에 활성화된 요금제가 없습니다.'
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
                            <Money
                              kind="current"
                              value={p.monthly_fee}
                              currency={p.currency}
                            />{' '}
                            / {l('月', 'month', '月', '월')}
                          </b>
                        </Space>
                        <div className={css.dim}>
                          {orgName(orgs, p.owner_principal_id)} ·{' '}
                          {p.first_month} {l('至', 'to', '～', '~')}{' '}
                          {p.last_month ||
                            l('长期', 'ongoing', '無期限', '무기한')}
                        </div>
                      </div>
                      <Space>
                        <Button
                          size="small"
                          type="link"
                          onClick={() => onTry(p)}
                        >
                          {l('试算', 'Try', '試算', '예상 비용 계산')}
                        </Button>
                        {write && !p.enabled && (
                          <Button
                            type="primary"
                            size="small"
                            loading={busy}
                            onClick={() => activate(p)}
                          >
                            {l(
                              '启用套餐',
                              'Activate',
                              'プランを有効化',
                              '요금제 활성화'
                            )}
                          </Button>
                        )}
                        {write && (!p.enabled || scheduled) && (
                          <Popconfirm
                            title={l(
                              '确定删除未生效的套餐？',
                              'Remove this pending subscription?',
                              '適用開始前のプランを削除しますか？',
                              '적용 전 요금제를 삭제하시겠습니까?'
                            )}
                            onConfirm={() =>
                              apply(() => deleteBillingPlan(p.id))
                            }
                          >
                            <Button type="text" danger size="small">
                              {l('删除', 'Delete', '削除', '삭제')}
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
                              {l(
                                '设置终止月份',
                                'Set end month',
                                '終了月を設定',
                                '종료 월 설정'
                              )}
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
          title={l(
            '新增包月套餐',
            'New subscription',
            '月額プランを追加',
            '월정액 요금제 추가'
          )}
          open={edit}
          forceRender
          width={760}
          onOk={() => void draft()}
          confirmLoading={busy}
          onCancel={() => setEdit(false)}
          okText={l('保存草稿', 'Save draft', '下書きを保存', '초안 저장')}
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
                  label={l('套餐名称', 'Plan name', 'プラン名', '요금제 이름')}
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
                    placeholder={l(
                      '选择组织',
                      'Select organization',
                      '組織を選択',
                      '조직 선택'
                    )}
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
                  label={l('币种', 'Currency', '通貨', '통화')}
                  rules={need}
                >
                  <Select options={currencyOptions} />
                </Form.Item>
              </Col>
              <Col span={6}>
                <Form.Item
                  name="first"
                  label={l(
                    '生效月份',
                    'First month',
                    '適用開始月',
                    '적용 시작 월'
                  )}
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
                <Form.Item
                  name="last"
                  label={l(
                    '最后计费月',
                    'Last month',
                    '最終請求月',
                    '마지막 청구 월'
                  )}
                >
                  <DatePicker
                    picker="month"
                    placeholder={l(
                      '持续订阅',
                      'Ongoing',
                      '自動更新',
                      '구독 유지'
                    )}
                    disabledDate={(d) => d.format('YYYY-MM') < current}
                  />
                </Form.Item>
              </Col>
            </Row>
            <div className={css.note}>
              {l(
                '按自然月收取全额月费，未用额度不结转。每项额度按所选单位填写，未包含的项目使用匹配的单价。',
                'Each calendar month incurs the full fee. Included units expire at month end. Other meters follow applicable prices.',
                '暦月ごとに月額料金を全額請求します。未使用枠の繰り越しはありません。各利用枠は選択した単位で入力してください。プラン対象外の項目には、条件に一致する単価を適用します。',
                '달력 기준으로 매월 월 요금 전액을 청구하며 남은 제공량은 이월되지 않습니다. 항목별 제공량은 선택한 단위로 입력하세요. 요금제에 포함되지 않은 항목에는 조건에 맞는 단가가 적용됩니다.'
              )}
            </div>
            <PlanTerms targets={targets} />
          </Form>
        </Modal>
      )}
      <Modal
        open={Boolean(ending)}
        title={l(
          '最后计费月',
          'Final billed month',
          '最終請求月',
          '마지막 청구 월'
        )}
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
            'The selected month is charged in full, then renewals stop.',
            '選択した月は月額料金を全額請求し、翌月から更新を停止します。',
            '선택한 달에는 월 요금 전액이 청구되고 다음 달부터 구독이 갱신되지 않습니다.'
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
