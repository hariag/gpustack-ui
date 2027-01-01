import { tableSorter } from '@/config/settings';
import { usePluginListColumns } from '@/plugins/list-extra-columns';
import { convertFileSize } from '@/utils';
import {
  EditOutlined,
  InfoCircleOutlined,
  SafetyOutlined,
  ToolOutlined
} from '@ant-design/icons';
import {
  DropdownButtons,
  IconFont,
  InfoColumn,
  type TableColumnProps
} from '@tokenflash/core-ui';
import { useIntl } from '@umijs/max';
import { Flex, Tooltip } from 'antd';
import _ from 'lodash';
import { useMemo } from 'react';
import GPUAllocationCell from '../components/gpu-allocation-cell';
import ResourceMeter from '../components/resource-meter';
import WorkerLabelCell from '../components/worker-label-cell';
import { memoryFields } from '../config/memory-fields';
import { GPUDeviceItem } from '../config/types';
import workerCss from '../styles/worker.less';
import {
  calcMemoryUtilization,
  formatUtilizationPercent
} from '../utils/utilization';

const GPUActionList = [
  { label: 'common.button.edit', key: 'edit', icon: <EditOutlined /> },
  {
    label: 'resources.worker.maintenance.enable',
    key: 'start_maintenance',
    icon: <ToolOutlined />
  },
  {
    label: 'resources.worker.maintenance.disable',
    key: 'stop_maintenance',
    icon: <SafetyOutlined />
  }
];

const useGPUColumns = (props: {
  clusterList: Global.BaseOption<number>[];
  sortOrder: string[];
  source?: 'clusterDetail';
  handleSelect?: (val: string, record: GPUDeviceItem) => void;
  onLabelFilter?: (label: string) => void;
}): TableColumnProps[] => {
  const { clusterList, source, handleSelect, onLabelFilter } = props;
  const intl = useIntl();
  const pluginCols = usePluginListColumns('gpus');

  return useMemo(() => {
    const pluginRendered: TableColumnProps[] = pluginCols.map((c) => ({
      title: intl.formatMessage({ id: c.titleId }),
      dataIndex: c.key,
      key: c.key,
      minWidth: 120,
      render: (_text: any, record: GPUDeviceItem) => c.render(record)
    }));
    const columns: TableColumnProps[] = [
      {
        title: intl.formatMessage({ id: 'common.table.name' }),
        dataIndex: 'name',
        hideable: false,
        minWidth: 196,
        sorter: tableSorter(1),
        render: (text: string, record: GPUDeviceItem) => (
          <Flex align="center" gap={6} style={{ minWidth: 0 }}>
            <span className={workerCss.deviceIcon} aria-hidden>
              <IconFont type="icon-gpu1" />
            </span>
            <span className={workerCss.deviceInfo}>
              <a
                href={`#/resources/gpus/detail?id=${encodeURIComponent(record.id)}`}
                onClick={(event) => event.stopPropagation()}
                title={text}
                className={`${workerCss.wrapName} ${workerCss.deviceName}`}
              >
                {text}
              </a>
              {!!record.memory?.total && (
                <small>{convertFileSize(record.memory.total)}</small>
              )}
            </span>
            {record.maintenance?.enabled && (
              <Tooltip
                trigger={['hover', 'focus']}
                title={
                  record.maintenance.message
                    ? `${intl.formatMessage({ id: 'resources.worker.maintenance.tag' })}: ${record.maintenance.message}`
                    : intl.formatMessage({
                        id: 'resources.worker.maintenance.tag'
                      })
                }
              >
                <InfoCircleOutlined
                  tabIndex={0}
                  aria-label={intl.formatMessage({
                    id: 'resources.worker.maintenance.tag'
                  })}
                  style={{
                    color: 'var(--color-status-warning-outline)',
                    fontSize: 14,
                    flexShrink: 0
                  }}
                />
              </Tooltip>
            )}
          </Flex>
        )
      },
      {
        title: intl.formatMessage({ id: 'resources.table.gpuIndex' }),
        dataIndex: 'index',
        minWidth: 80,
        sorter: tableSorter(2),
        render: (text: string) => <span>{text}</span>
      },
      ...pluginRendered,
      ...(source === 'clusterDetail'
        ? []
        : [
            {
              title: intl.formatMessage({ id: 'clusters.title' }),
              dataIndex: 'cluster_id',
              minWidth: 188,
              sorter: tableSorter(3),
              render: (text: number) => (
                <span className={workerCss.wrapName}>
                  {clusterList.find((item) => item.value === text)?.label ||
                    '—'}
                </span>
              )
            }
          ]),
      {
        title: intl.formatMessage({ id: 'resources.worker' }),
        dataIndex: 'worker_name',
        minWidth: 202,
        sorter: tableSorter(4),
        render: (text: string, record: GPUDeviceItem) =>
          record.worker_id != null ? (
            <a
              href={`#/resources/workers/detail?id=${record.worker_id}`}
              className={workerCss.wrapName}
              title={text}
              onClick={(e) => e.stopPropagation()}
            >
              {text}
            </a>
          ) : (
            <span className={workerCss.wrapName}>{text || '—'}</span>
          )
      },
      {
        title: intl.formatMessage({ id: 'resources.table.labels' }),
        dataIndex: 'labels',
        minWidth: 134,
        render: (_text: any, record: GPUDeviceItem) => {
          const labels = record.labels || {};
          if (!Object.keys(labels).length) {
            return '-';
          }
          return (
            <WorkerLabelCell
              labels={labels}
              onFilter={(pair) => onLabelFilter?.(pair)}
            />
          );
        }
      },
      {
        title: intl.formatMessage({ id: 'resources.table.vendor' }),
        dataIndex: 'vendor',
        minWidth: 100,
        sorter: tableSorter(5),
        render: (name: string) =>
          name?.toLowerCase() === 'nvidia' ? 'NVIDIA' : name || '—'
      },
      {
        title: `${intl.formatMessage({ id: 'resources.table.temperature' })} (°C)`,
        dataIndex: 'temperature',
        minWidth: 108,
        render: (text: number) => (
          <span>{Number.isFinite(text) ? _.round(text, 1) : '-'}</span>
        )
      },
      {
        title: `${intl.formatMessage({ id: 'resources.table.utilization' })}`,
        dataIndex: 'core.utilization_rate',
        key: 'core.utilization_rate',
        minWidth: 126,
        sorter: tableSorter(6),
        render: (text: number, record: GPUDeviceItem) => {
          const percent = formatUtilizationPercent(
            record.core?.utilization_rate,
            2
          );
          return (
            <span className="flex-center flex-full">
              {record.core && percent !== null ? (
                <ResourceMeter percent={percent} />
              ) : (
                '-'
              )}
            </span>
          );
        }
      },
      {
        title: intl.formatMessage({ id: 'resources.table.vramutilization' }),
        dataIndex: 'memory.utilization_rate',
        key: 'memory.utilization_rate',
        minWidth: 126,
        sorter: tableSorter(7),
        render: (text: number, record: GPUDeviceItem) => {
          const percent = calcMemoryUtilization(record.memory);
          return (
            <span className="flex-center flex-full">
              {record.memory && percent !== null ? (
                <ResourceMeter
                  tone="memory"
                  percent={percent}
                  label={
                    <InfoColumn
                      fieldList={memoryFields(record.memory)}
                      data={record.memory}
                    ></InfoColumn>
                  }
                />
              ) : (
                '-'
              )}
            </span>
          );
        }
      },
      {
        title: intl.formatMessage({ id: 'resources.table.vramallocated' }),
        dataIndex: 'memory.allocated',
        key: 'memory.allocated',
        minWidth: 126,
        render: (_text: any, record: GPUDeviceItem) => (
          <span className="flex-center flex-full">
            <GPUAllocationCell
              gpuId={record.id}
              index={record.index}
              memory={record.memory}
            />
          </span>
        )
      }
    ];

    if (handleSelect && source !== 'clusterDetail') {
      columns.push({
        title: intl.formatMessage({ id: 'common.table.operation' }),
        dataIndex: 'operations',
        hideable: false,
        resizable: false,
        minWidth: 110,
        render: (_text: any, record: GPUDeviceItem) => {
          const inMaintenance = !!record.maintenance?.enabled;
          const items = GPUActionList.filter((item) => {
            if (item.key === 'start_maintenance') {
              return !inMaintenance;
            }
            if (item.key === 'stop_maintenance') {
              return inMaintenance;
            }
            return true;
          });
          return (
            <DropdownButtons
              items={items}
              onSelect={(val) => handleSelect(val, record)}
            />
          );
        }
      });
    }

    return columns;
  }, [intl, clusterList, pluginCols, source, handleSelect, onLabelFilter]);
};

export default useGPUColumns;
