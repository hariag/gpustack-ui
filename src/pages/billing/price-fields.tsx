import {
  queryBillingTargets,
  queryOrganizations,
  type BillingTarget,
  type ContractItem,
  type OrganizationItem
} from '@/services/enterprise/apis';
import { tenantScopeAtom } from '@/tenant/atoms';
import { DeleteOutlined, PlusOutlined } from '@ant-design/icons';
import { useAccess, useIntl } from '@umijs/max';
import {
  App,
  AutoComplete,
  Button,
  Checkbox,
  Col,
  Form,
  InputNumber,
  Row,
  Select,
  Space,
  Switch,
  Typography
} from 'antd';
import { useAtomValue } from 'jotai';
import { useEffect, useState } from 'react';
import { billingLabel } from './billing-labels';
import { currencies, currencyOf } from './currency';
import {
  getPeak,
  includedQuantity,
  kindOf,
  lang,
  makeTerm,
  METER_TYPES,
  REQUEST,
  rightsFor,
  scales,
  timeString,
  unit,
  weekNames,
  type Translate
} from './tariffs';
import css from './tariffs.module.less';

export function usePricing() {
  const { locale } = useIntl();
  const access = useAccess();
  const scope = useAtomValue(tenantScopeAtom);
  return {
    scope,
    displayCurrency: currencyOf(locale),
    ...rightsFor(Boolean(access.canSeeAdmin), scope),
    l: lang(locale),
    t: billingLabel(locale)
  };
}
export function useBillableOrgs() {
  const { scope, write } = usePricing();
  const [all, setAll] = useState<OrganizationItem[]>([]);
  const { message } = App.useApp();
  const { locale } = useIntl();
  useEffect(() => {
    if (!write || scope.kind !== 'platform_all') return;
    let live = true;
    async function load() {
      const orgs: OrganizationItem[] = [];
      for (let page = 1; live; page++) {
        const data = await queryOrganizations({ page, perPage: 100 });
        const batch = data?.items || [];
        orgs.push(...batch);
        if (!batch.length || orgs.length >= (data?.pagination?.total ?? 0))
          break;
      }
      if (live) setAll(orgs.filter((org) => !org.is_personal));
    }
    void load().catch(() => {
      if (live)
        message.error(
          lang(locale)(
            '组织列表加载失败',
            'Unable to load organizations',
            '組織一覧を読み込めませんでした',
            '조직 목록을 불러오지 못했습니다.'
          )
        );
    });
    return () => {
      live = false;
    };
  }, [scope, write, locale, message]);
  if (scope.kind === 'organization')
    return [
      { id: scope.id, name: scope.name, display_name: scope.displayName }
    ];
  return all;
}
export function useTargets(open: boolean) {
  const [targets, setTargets] = useState<BillingTarget[]>([]);
  const { write, scope, l } = usePricing();
  const { message } = App.useApp();
  useEffect(() => {
    if (!open || !write) return;
    let live = true;
    void queryBillingTargets()
      .then((rows) => {
        if (live) setTargets(rows || []);
      })
      .catch(() => {
        if (live)
          message.warning(
            l(
              '未能加载计费对象，可手动填写',
              'Unable to load suggestions. Enter a target manually.',
              '課金対象を読み込めませんでした。手入力できます',
              '과금 대상을 불러오지 못했습니다. 직접 입력할 수 있습니다.'
            )
          );
      });
    return () => {
      live = false;
    };
  }, [open, scope, write, message]);
  return targets;
}

export const currencyOptions = currencies.map((value) => ({
  label: value,
  value
}));
export const orgOptions = (rows: OrganizationItem[]) =>
  rows.map((row) => ({
    value: row.id,
    label: row.display_name ? row.display_name + ' · ' + row.name : row.name
  }));
export function orgName(rows: OrganizationItem[], id: number) {
  const org = rows.find((o) => o.id === id);
  return org?.display_name || org?.name || '#' + id;
}
export function failureText(error: any, l: Translate) {
  const detail =
    error?.response?.data?.message || error?.data?.message || error?.message;
  const messages: Record<string, string> = {
    'This target has a conflicting charging mode': l(
      '同一对象在该时段已有互斥计费方式，请调整生效日期或计费对象。',
      'This target has a conflicting charging mode',
      'この期間は同じ対象に併用できない課金方式がすでに設定されています。適用開始日または課金対象を変更してください。',
      '이 기간에 같은 대상에 대해 함께 사용할 수 없는 과금 방식이 이미 설정되어 있습니다. 적용 시작일 또는 과금 대상을 변경하세요.'
    ),
    'A price already starts at that time': l(
      '该时刻已有相同计费项，请检查生效时间。',
      'A price already starts at that time',
      '同じ開始日時の課金項目がすでに存在します。適用開始日時を確認してください。',
      '해당 시각에 동일한 과금 항목이 이미 있습니다. 적용 시작 시간을 확인하세요.'
    ),
    'This organization already has a subscription for that month': l(
      '所选月份已有生效套餐，请调整起止月份。',
      'This organization already has a subscription for that month',
      '選択した月にはすでに有効なプランがあります。開始月または終了月を変更してください。',
      '선택한 달에 이미 적용 중인 요금제가 있습니다. 시작 월 또는 종료 월을 변경하세요.'
    ),
    'Subscriptions cannot start in a past month': l(
      '套餐起始月份不能早于本月。',
      'Subscriptions cannot start in a past month',
      'プランの開始月は今月以降を指定してください。',
      '요금제 시작 월은 이번 달보다 이를 수 없습니다.'
    ),
    'Charges exist for this month. Choose a future month.': l(
      '本月已有入账费用，请从未来月份开始。',
      'Charges exist for this month. Choose a future month.',
      '今月分の料金がすでに計上されています。翌月以降を開始月に指定してください。',
      '이번 달에 이미 반영된 요금이 있습니다. 다음 달 이후로 시작 월을 지정하세요.'
    ),
    'Only a closed billing month can be issued': l(
      '账期结束后才能签发账单。',
      'Only a closed billing month can be issued',
      '請求書は請求期間の終了後にのみ発行できます。',
      '청구 기간이 끝나야 청구서를 발행할 수 있습니다.'
    ),
    'The quoted amount is outside the supported range': l(
      '金额超出计算范围，请检查数量和单价。',
      'The quoted amount is outside the supported range',
      '金額が計算可能な範囲を超えています。数量と単価を確認してください。',
      '금액이 계산 가능한 범위를 벗어났습니다. 수량과 단가를 확인하세요.'
    )
  };
  if (typeof detail === 'string' && detail.length < 240)
    return Object.hasOwn(messages, detail) ? messages[detail] : detail;
  return l(
    '操作失败，请检查配置后重试',
    'Unable to continue. Check the configuration and try again.',
    '操作に失敗しました。設定を確認してから、もう一度お試しください',
    '작업에 실패했습니다. 설정을 확인한 후 다시 시도하세요.'
  );
}
export const need = [{ required: true }];
export const decimalProps = {
  min: 0,
  max: 999999999999.9998,
  step: '0.01',
  stringMode: true,
  controls: false,
  style: { width: '100%' }
} as const;
const hours = Array.from({ length: 25 }, (_, value) => ({
  label: timeString(value),
  value
}));
interface FieldsProps {
  index: number;
  plan: boolean;
  targets?: BillingTarget[];
  immutable?: boolean;
  compact?: boolean;
  remove?: () => void;
  onChange?: () => void;
}
export const PriceFields = ({
  index,
  plan,
  targets = [],
  immutable,
  compact,
  remove,
  onChange
}: FieldsProps) => {
  const { t, l } = usePricing();
  const form = Form.useFormInstance();
  const path = ['items', index];
  const prefix = plan && !compact ? [index] : path;
  const field = (key: string) => [...prefix, key];
  return (
    <Form.Item noStyle shouldUpdate>
      {() => {
        const data: ContractItem =
          form.getFieldValue(path) || makeTerm(REQUEST);
        const meter = data.meter_type;
        const kind = kindOf(meter);
        const peak = data.peak;
        const allowance = plan && includedQuantity(data, l);
        const options = scales(meter, l).map(([value, label]) => ({
          label,
          value
        }));
        if (
          data.unit_scale &&
          !options.some((o) => o.value === Number(data.unit_scale))
        ) {
          options.push({
            value: Number(data.unit_scale),
            label: unit(meter, data.unit_scale, l)
          });
        }
        const suggestions = [
          { value: '*', label: t('wildcard') },
          ...targets
            .filter((row) => row.kind === kind)
            .map((row) => ({ label: row.name, value: row.key }))
        ];
        const meterOption = METER_TYPES.map((value) => ({
          value,
          label: t(value)
        }));
        const label = peak
          ? l('闲时单价', 'Off-peak price', 'オフピーク単価', '비피크 단가')
          : plan
            ? l('超额单价', 'Overage price', '超過単価', '초과 단가')
            : t('price');
        const reset = (next: string) => {
          const target = kindOf(next) === kind ? data.target_key : '*';
          form.setFieldValue(path, makeTerm(next, undefined, target));
        };
        const controlled = Boolean(compact || immutable);
        return (
          <div className={compact ? css.compact : css.term}>
            <Row gutter={[12, 0]} align="top">
              <Col span={compact ? 7 : 10}>
                <Form.Item
                  name={field('meter_type')}
                  label={t('meter_type')}
                  rules={need}
                >
                  <Select
                    disabled={controlled}
                    options={meterOption}
                    onChange={reset}
                  />
                </Form.Item>
              </Col>
              {!compact && (
                <Col span={14}>
                  <Form.Item
                    name={field('target_key')}
                    label={
                      kind === 'model'
                        ? l('模型名称', 'Model', 'モデル名', '모델 이름')
                        : l('规格 SKU', 'SKU', '構成 SKU', '사양 SKU')
                    }
                    tooltip={l(
                      '可输入精确名称或 SKU。星号匹配此类型的所有对象。',
                      'Enter an exact name or SKU. An asterisk matches all targets.',
                      '正確な名前または SKU を入力できます。アスタリスクはこの種類のすべての対象に一致します。',
                      '정확한 이름 또는 SKU를 입력할 수 있습니다. 별표는 이 유형의 모든 대상과 일치합니다.'
                    )}
                    rules={[{ required: true, whitespace: true, max: 191 }]}
                  >
                    <AutoComplete
                      disabled={controlled}
                      allowClear
                      options={suggestions}
                      showSearch={{
                        filterOption: (input, option) =>
                          !input ||
                          input === '*' ||
                          [option?.label, option?.value]
                            .join(' ')
                            .toLowerCase()
                            .includes(input.toLowerCase())
                      }}
                      placeholder={
                        kind === 'model'
                          ? l(
                              '选择模型或填写名称',
                              'Select a model or type a name',
                              'モデルを選択または名前を入力',
                              '모델 선택 또는 이름 입력'
                            )
                          : l(
                              '选择规格或输入 SKU',
                              'Select a type or enter a SKU',
                              '構成を選択または SKU を入力',
                              '사양 선택 또는 SKU 입력'
                            )
                      }
                    />
                  </Form.Item>
                </Col>
              )}
              <Col span={compact ? 6 : plan ? 8 : 12}>
                <Form.Item
                  name={field('unit_scale')}
                  label={l('计价单位', 'Price unit', '課金単位', '과금 단위')}
                  rules={need}
                >
                  <Select options={options} />
                </Form.Item>
              </Col>
              {plan && (
                <Col span={compact ? 5 : 8}>
                  <Form.Item
                    name={field('included_units')}
                    label={l(
                      '每月额度',
                      'Included units',
                      '月間の利用枠',
                      '월 기본 제공량'
                    )}
                    extra={
                      allowance
                        ? l('折合 ', 'Includes ', '換算すると ', '환산 시 ') +
                          allowance
                        : undefined
                    }
                    rules={need}
                  >
                    <InputNumber
                      {...decimalProps}
                      suffix={unit(meter, data.unit_scale, l)}
                      placeholder="0"
                    />
                  </Form.Item>
                </Col>
              )}
              <Col span={compact ? (plan ? 6 : 11) : plan ? 8 : 12}>
                <Form.Item
                  name={field('unit_price')}
                  label={label}
                  rules={need}
                >
                  <InputNumber
                    {...decimalProps}
                    placeholder={l(
                      '请输入单价',
                      'Enter a price',
                      '単価を入力してください',
                      '단가를 입력하세요.'
                    )}
                  />
                </Form.Item>
              </Col>
            </Row>
            <div className={css.scheduleToggle}>
              <Space size={8}>
                <Switch
                  size="small"
                  aria-label={l(
                    '忙闲分时',
                    'Peak pricing',
                    '時間帯別料金',
                    '시간대별 요금'
                  )}
                  checked={Boolean(peak)}
                  onChange={(value) => {
                    form.setFieldValue(
                      [...path, 'peak'],
                      value ? getPeak() : null
                    );
                    onChange?.();
                  }}
                />
                <span>
                  {l(
                    '忙闲分时',
                    'Peak pricing',
                    '時間帯別料金',
                    '시간대별 요금'
                  )}
                </span>
                {peak && (
                  <span className={css.dim}>
                    {l(
                      '北京时间 · 其余为闲时',
                      'UTC+08 · Otherwise off-peak',
                      '北京時間・他の時間帯はオフピーク',
                      '베이징 시간 · 나머지는 비피크 시간대'
                    )}
                  </span>
                )}
                {compact && data.target_key !== '*' && (
                  <Typography.Text
                    ellipsis={{ tooltip: true }}
                    style={{ maxWidth: 190 }}
                  >
                    {data.target_key}
                  </Typography.Text>
                )}
              </Space>
              {remove && (
                <Button
                  danger
                  type="text"
                  size="small"
                  icon={<DeleteOutlined />}
                  onClick={remove}
                >
                  {l('移除', 'Remove', '削除', '제거')}
                </Button>
              )}
            </div>
            {peak && (
              <div className={css.peak}>
                <Row gutter={12}>
                  <Col span={8}>
                    <Form.Item
                      label={l('开始', 'Start', '開始', '시작')}
                      name={[...prefix, 'peak', 'start_hour']}
                      rules={need}
                      preserve={false}
                    >
                      <Select options={hours.slice(0, -1)} />
                    </Form.Item>
                  </Col>
                  <Col span={8}>
                    <Form.Item
                      label={
                        Number(peak.start_hour) > Number(peak.end_hour)
                          ? l(
                              '次日结束',
                              'Next day',
                              '翌日終了',
                              '다음 날 종료'
                            )
                          : l('结束', 'End', '終了', '종료')
                      }
                      name={[...prefix, 'peak', 'end_hour']}
                      rules={need}
                      preserve={false}
                    >
                      <Select options={hours} />
                    </Form.Item>
                  </Col>
                  <Col span={8}>
                    <Form.Item
                      label={
                        plan
                          ? l(
                              '忙时超额单价',
                              'Peak overage price',
                              'ピーク時の超過単価',
                              '피크 시간대 초과 단가'
                            )
                          : l(
                              '忙时单价',
                              'Peak price',
                              'ピーク単価',
                              '피크 단가'
                            )
                      }
                      name={[...prefix, 'peak', 'unit_price']}
                      rules={need}
                      preserve={false}
                    >
                      <InputNumber {...decimalProps} />
                    </Form.Item>
                  </Col>
                </Row>
                <Form.Item
                  label={l(
                    '忙时起始日',
                    'Peak starts on',
                    'ピーク時間帯の開始曜日',
                    '피크 시간대 시작 요일'
                  )}
                  name={[...prefix, 'peak', 'weekdays']}
                  rules={[{ required: true, type: 'array', min: 1 }]}
                  preserve={false}
                >
                  <Checkbox.Group
                    options={weekNames(l).map((label, i) => ({
                      value: i + 1,
                      label
                    }))}
                  />
                </Form.Item>
              </div>
            )}
          </div>
        );
      }}
    </Form.Item>
  );
};

export function PlanTerms({ targets }: { targets: BillingTarget[] }) {
  return (
    <Form.List name="items">
      {(fields, { add, remove }) => (
        <div className={css.stack}>
          {fields.map((field) => (
            <PriceFields
              key={field.key}
              index={field.name}
              plan
              targets={targets}
              remove={fields.length > 1 ? () => remove(field.name) : undefined}
            />
          ))}
          {fields.length < 64 && <AddTerm add={() => add(makeTerm(REQUEST))} />}
        </div>
      )}
    </Form.List>
  );
}
function AddTerm({ add }: { add: () => void }) {
  const { l } = usePricing();
  return (
    <Button type="dashed" block icon={<PlusOutlined />} onClick={add}>
      {l('添加计费项', 'Add a meter', '課金項目を追加', '과금 항목 추가')}
    </Button>
  );
}
