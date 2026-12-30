import useCoolColors from '@/hooks/use-cool-colors';
import useUserSettings from '@/hooks/use-user-settings';
import { SectionTitle } from '@gpustack/core-ui';
import { Chart, type ECOption, useChartConfig } from '@gpustack/core-ui/charts';
import { useIntl } from '@umijs/max';
import { Col, Flex, Row, Segmented, theme } from 'antd';
import { useState } from 'react';
import type { DashboardOverview } from '../config/types';
import {
  averageQps,
  compactCount,
  formatTime,
  formatTooltipTime
} from '../utils/overview';
import OverviewCard from './overview-card';
import OverviewLabel from './overview-label';
import css from './overview.module.less';

const hexToRgba = (hex: string, alpha: number): string => {
  let cleaned = hex.trim().replace(/^#/, '');
  if (cleaned.length === 3) {
    cleaned = cleaned
      .split('')
      .map((char) => char + char)
      .join('');
  }
  const match = /^([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(cleaned);
  if (!match) return hex;
  const r = parseInt(match[1], 16);
  const g = parseInt(match[2], 16);
  const b = parseInt(match[3], 16);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
};

export function MetricSummary({
  values
}: {
  values: { label: string; value: string; color?: string; help?: string }[];
}) {
  return (
    <Row gutter={[16, 12]} className={css.metricSummary}>
      {values.map((item) => (
        <Col key={item.label} xs={12} sm={24 / values.length}>
          <Flex gap={8} align="center" wrap>
            <Flex gap={6} align="center">
              {item.color ? (
                <span
                  className={css.marker}
                  style={{ background: item.color }}
                  aria-hidden
                />
              ) : null}
              <span className={css.secondary}>
                <OverviewLabel help={item.help}>{item.label}</OverviewLabel>
              </span>
            </Flex>
            <strong className={css.statValue}>{item.value}</strong>
          </Flex>
        </Col>
      ))}
    </Row>
  );
}

export default function OverviewTrends({ data }: { data: DashboardOverview }) {
  const [selected, setSelected] = useState('tokens');
  const intl = useIntl();
  const { token } = theme.useToken();
  const sharedChart = useChartConfig();
  const generateCoolColors = useCoolColors();
  const { isDarkTheme } = useUserSettings();
  const t = (key: string) =>
    intl.formatMessage({ id: `dashboard.overview.${key}` });
  const hourly = data.period === '24h';
  const labels = data.buckets.map((b) =>
    formatTime(hourly ? b.end : b.start, data.timezone, hourly)
  );
  const tooltipLabels = data.buckets.map((bucket) =>
    formatTooltipTime(hourly ? bucket.end : bucket.start, data.timezone, hourly)
  );
  const colors = generateCoolColors(5).slice(0, 3);
  const tokenColors = isDarkTheme
    ? ['#7295ff', '#26bfc3', '#af96ff']
    : ['#3865ed', '#06959f', '#8869ed'];
  const base = {
    animationDurationUpdate: 180,
    aria: { enabled: true },
    grid: { ...sharedChart.grid, top: 12, bottom: 4 },
    tooltip: {
      ...sharedChart.tooltip,
      trigger: 'axis',
      renderMode: 'html',
      confine: true,
      formatter: (params) => {
        const items = Array.isArray(params) ? params : [params];
        return sharedChart.tooltip.formatter(
          items.map((item) => ({
            ...item,
            axisValue: tooltipLabels[item.dataIndex] ?? ''
          })),
          (value) => Number(value).toLocaleString()
        );
      }
    },
    xAxis: {
      type: 'category',
      data: labels,
      boundaryGap: true,
      axisTick: { show: false },
      axisLine: { show: false },
      axisLabel: { ...sharedChart.xAxis.axisLabel, hideOverlap: true }
    },
    yAxis: {
      type: 'value',
      minInterval: 1,
      axisTick: { show: false },
      axisLine: { show: false },
      axisLabel: {
        ...sharedChart.yAxis.axisLabel,
        formatter: (value: number) =>
          String(sharedChart.yAxis.axisLabel.formatter(value))
      },
      splitLine: {
        ...sharedChart.yAxis.splitLine,
        lineStyle: {
          ...sharedChart.yAxis.splitLine.lineStyle,
          color: token.colorSplit,
          type: 'dashed'
        }
      }
    }
  } satisfies ECOption;
  const hasCache = !data.legacy || data.legacy.hasCache;
  const hasUsers = !data.legacy || data.legacy.hasUsers;
  const tokenOptions: ECOption = {
    ...base,
    series: [
      {
        name: t(hasCache ? 'uncachedInput' : 'input'),
        type: 'bar',
        stack: 'tokens',
        barMaxWidth: 32,
        color: tokenColors[0],
        data: data.buckets.map((b) => ({
          value: hasCache
            ? b.input_tokens - b.input_cached_tokens
            : b.input_tokens,
          itemStyle: {
            borderRadius:
              b.input_cached_tokens === 0 && b.output_tokens === 0
                ? [token.borderRadiusSM, token.borderRadiusSM, 0, 0]
                : 0
          }
        }))
      },
      {
        name: t('cachedInput'),
        type: 'bar',
        stack: 'tokens',
        color: tokenColors[1],
        data: data.buckets.map((b) => ({
          value: b.input_cached_tokens,
          itemStyle: {
            borderRadius:
              b.output_tokens === 0
                ? [token.borderRadiusSM, token.borderRadiusSM, 0, 0]
                : 0
          }
        }))
      },
      {
        name: t('output'),
        type: 'bar',
        stack: 'tokens',
        color: tokenColors[2],
        itemStyle: {
          borderRadius: [token.borderRadiusSM, token.borderRadiusSM, 0, 0]
        },
        data: data.buckets.map((b) => ({ value: b.output_tokens }))
      }
    ]
  };
  const lineOptions = (
    name: string,
    values: number[],
    color: string
  ): ECOption => ({
    ...base,
    xAxis: {
      ...base.xAxis,
      boundaryGap: false,
      axisLabel: {
        ...base.xAxis.axisLabel,
        align: 'center',
        alignMinLabel: 'left',
        alignMaxLabel: 'right',
        showMinLabel: true,
        showMaxLabel: true
      }
    },
    series: [
      {
        name,
        type: 'line',
        color,
        data: values.map((value) => ({ value })),
        showSymbol: false,
        symbolSize: 5,
        lineStyle: { width: 1.5 },
        emphasis: { lineStyle: { width: 1.5 } },
        areaStyle: {
          color: {
            type: 'linear',
            x: 0,
            y: 0,
            x2: 0,
            y2: 1,
            colorStops: [
              { offset: 0, color: hexToRgba(color, isDarkTheme ? 0.22 : 0.14) },
              { offset: 1, color: hexToRgba(color, 0) }
            ]
          }
        }
      }
    ]
  });

  const average = data.buckets.length
    ? data.buckets.reduce((sum, b) => sum + b.active_users, 0) /
      data.buckets.length
    : 0;
  const activityValues = [
    {
      label: t(hourly ? 'latestHour' : 'todayActive'),
      help: t('bucketActivityHelp'),
      value: String(data.buckets.at(-1)?.active_users ?? 0)
    },
    {
      label: t(hourly ? 'hourlyAverage' : 'dailyAverage'),
      help: t('averageActivityHelp'),
      value: String(Math.round(average))
    },
    {
      label: t('periodUnique'),
      help: t('activeHelp'),
      value: String(data.current.active_users)
    }
  ];
  const panels = [
    {
      key: 'tokens',
      title: t('tokens'),
      values: [
        {
          label: t('uncachedInput'),
          help: t('uncachedHelp'),
          value: compactCount(
            data.current.input_tokens - data.current.input_cached_tokens
          ),
          color: tokenColors[0]
        },
        {
          label: t('cachedInput'),
          help: t('cachedHelp'),
          value: compactCount(data.current.input_cached_tokens),
          color: tokenColors[1]
        },
        {
          label: t('output'),
          help: t('outputHelp'),
          value: compactCount(data.current.output_tokens),
          color: tokenColors[2]
        }
      ],
      options: tokenOptions
    },
    {
      key: 'requests',
      title: t('requestTrend'),
      values: [
        {
          label: t('requests'),
          help: t('requestsHelp'),
          value: compactCount(data.current.api_requests)
        },
        {
          label: t('averageQps'),
          help: t('averageQpsHelp'),
          value: averageQps(
            data.current.api_requests,
            data.start,
            data.end
          ).toFixed(1)
        }
      ],
      options: lineOptions(
        t('requests'),
        data.buckets.map((b) => b.api_requests),
        colors[0]
      )
    },
    {
      key: 'activity',
      title: t(hourly ? 'hourlyActivity' : 'dailyActivity'),
      values: activityValues,
      options: lineOptions(
        t('activeUsers'),
        data.buckets.map((b) => b.active_users),
        isDarkTheme ? colors[1] : colors[2]
      )
    }
  ];
  if (!hasCache) {
    if (Array.isArray(tokenOptions.series)) tokenOptions.series.splice(1, 1);
    panels[0].values.splice(1, 1);
    panels[0].values[0] = {
      label: t('input'),
      help: t('tokensHelp'),
      value: compactCount(data.current.input_tokens),
      color: tokenColors[0]
    };
  }
  const panel =
    panels.find(
      (item) => item.key === selected && (hasUsers || selected !== 'activity')
    ) ?? panels[0];
  return (
    <OverviewCard>
      <Flex vertical style={{ height: '100%' }}>
        <Flex
          align="center"
          gap={8}
          justify="space-between"
          wrap
          style={{ marginBottom: 16 }}
        >
          <SectionTitle role="heading" aria-level={2} className={css.title}>
            {intl.locale?.startsWith('zh') ? '用量趋势' : 'Usage trends'}
          </SectionTitle>
          <Segmented
            size="middle"
            value={panel.key}
            onChange={(value) => setSelected(String(value))}
            options={[
              { label: 'Token', value: 'tokens' },
              { label: t('requests'), value: 'requests' },
              ...(hasUsers
                ? [{ label: t('activeUsers'), value: 'activity' }]
                : [])
            ]}
          />
        </Flex>
        <MetricSummary values={panel.values} />
        <div
          role="img"
          aria-label={panel.title}
          style={{ flex: 1, minHeight: 168 }}
        >
          <Chart
            key={selected}
            options={panel.options}
            height="100%"
            width="100%"
          />
        </div>
      </Flex>
    </OverviewCard>
  );
}
