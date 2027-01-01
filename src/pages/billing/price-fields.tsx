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
          lang(locale)('组织列表加载失败', 'Unable to load organizations')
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
              'Unable to load suggestions. Enter a target manually.'
            )
          );
      });
    return () => {
      live = false;
    };
  }, [open, scope, write, message]);
  return targets;
}

export const currencyOptions = ['CNY', 'USD', 'EUR'].map((value) => ({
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
    'This target has a conflicting charging mode':
      '同一对象在该时段已有互斥计费方式，请调整生效日期或计费对象。',
    'A price already starts at that time':
      '该时刻已有相同计费项，请检查生效时间。',
    'This organization already has a subscription for that month':
      '所选月份已有生效套餐，请调整起止月份。',
    'Subscriptions cannot start in a past month': '套餐起始月份不能早于本月。',
    'Charges exist for this month. Choose a future month.':
      '本月已有入账费用，请从未来月份开始。',
    'Only a closed billing month can be issued': '账期结束后才能签发账单。',
    'The quoted amount is outside the supported range':
      '金额超出计算范围，请检查数量和单价。'
  };
  if (typeof detail === 'string' && detail.length < 240)
    return l(messages[detail] || detail, detail);
  return l(
    '操作失败，请检查配置后重试',
    'Unable to continue. Check the configuration and try again.'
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
          ? l('闲时单价', 'Off-peak price')
          : plan
            ? l('超额单价', 'Overage price')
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
                        ? l('模型名称', 'Model')
                        : l('规格 SKU', 'SKU')
                    }
                    tooltip={l(
                      '可输入精确名称或 SKU。星号匹配此类型的所有对象。',
                      'Enter an exact name or SKU. An asterisk matches all targets.'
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
                              'Select a model or type a name'
                            )
                          : l(
                              '选择规格或输入 SKU',
                              'Select a type or enter a SKU'
                            )
                      }
                    />
                  </Form.Item>
                </Col>
              )}
              <Col span={compact ? 6 : plan ? 8 : 12}>
                <Form.Item
                  name={field('unit_scale')}
                  label={l('计价单位', 'Price unit')}
                  rules={need}
                >
                  <Select options={options} />
                </Form.Item>
              </Col>
              {plan && (
                <Col span={compact ? 5 : 8}>
                  <Form.Item
                    name={field('included_units')}
                    label={l('每月额度', 'Included units')}
                    extra={
                      allowance
                        ? l('折合 ', 'Includes ') + allowance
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
                    placeholder={l('请输入单价', 'Enter a price')}
                  />
                </Form.Item>
              </Col>
            </Row>
            <div className={css.scheduleToggle}>
              <Space size={8}>
                <Switch
                  size="small"
                  aria-label={l('忙闲分时', 'Peak pricing')}
                  checked={Boolean(peak)}
                  onChange={(value) => {
                    form.setFieldValue(
                      [...path, 'peak'],
                      value ? getPeak() : null
                    );
                    onChange?.();
                  }}
                />
                <span>{l('忙闲分时', 'Peak pricing')}</span>
                {peak && (
                  <span className={css.dim}>
                    {l('北京时间 · 其余为闲时', 'UTC+08 · Otherwise off-peak')}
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
                  {l('移除', 'Remove')}
                </Button>
              )}
            </div>
            {peak && (
              <div className={css.peak}>
                <Row gutter={12}>
                  <Col span={8}>
                    <Form.Item
                      label={l('开始', 'Start')}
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
                          ? l('次日结束', 'Next day')
                          : l('结束', 'End')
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
                          ? l('忙时超额单价', 'Peak overage price')
                          : l('忙时单价', 'Peak price')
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
                  label={l('忙时起始日', 'Peak starts on')}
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
      {l('添加计费项', 'Add a meter')}
    </Button>
  );
}
