import { tableSorter } from '@/config/settings';
import { modelSourceMap } from '@/pages/llmodels/config';
import { modelFileActions } from '@/pages/llmodels/config/button-actions';
import { usePluginListColumns } from '@/plugins/list-extra-columns';
import { convertFileSize } from '@/utils';
import {
  CheckCircleFilled,
  CopyOutlined,
  InfoCircleOutlined
} from '@ant-design/icons';
import {
  AutoTooltip,
  DropdownButtons,
  StatusTag,
  TooltipOverlayScroller,
  type TableColumnProps
} from '@tokenflash/core-ui';
import { useIntl } from '@umijs/max';
import { Flex, Tag, Tooltip, Typography } from 'antd';
import dayjs from 'dayjs';
import _ from 'lodash';
import { useMemo } from 'react';
import styled from 'styled-components';
import {
  ModelfileState,
  ModelfileStateMap,
  ModelfileStateMapValue
} from '../config';
import { ModelFile as ListItem } from '../config/types';
import { resourceHref } from '../detail/utils/navigation';
import styles from './file-cells.module.less';
const FilesTag = styled(Tag)`
  cursor: pointer;
  display: flex;
  align-items: center;
  margin-inline: 4px 0;
  height: 22px;
  border-radius: var(--border-radius-base);
`;

const ItemWrapper = styled.ul`
  max-width: 300px;
  margin: 0;
  padding-inline: 13px 0;
  word-break: break-word;
  li {
    line-height: 1.6;
  }
`;

const getResolvedPath = (pathList: string[]) => {
  return _.split(pathList?.[0], /[\\/]/).pop();
};

const setActionList = (record: ListItem) => {
  return _.filter(modelFileActions, (item: { key: string }) => {
    if (item.key === 'deploy') {
      return record.state === ModelfileStateMap.Ready && !record.is_lora;
    }
    return true;
  });
};

const InstanceStatusTag = (props: { data: ListItem }) => {
  const { data } = props;
  const intl = useIntl();
  if (!data.state) {
    return null;
  }
  return (
    <StatusTag
      download={
        data.state === ModelfileStateMap.Downloading
          ? { percent: data.download_progress }
          : undefined
      }
      statusValue={{
        status:
          data.state === ModelfileStateMap.Downloading &&
          data.download_progress === 100
            ? ModelfileState[ModelfileStateMap.Ready]
            : ModelfileState[data.state],
        text: intl.formatMessage({
          id: `dashboard.overview.resourceState.${data.state}`,
          defaultMessage: ModelfileStateMapValue[data.state] || data.state
        }),
        message:
          data.state === ModelfileStateMap.Downloading &&
          data.download_progress === 100
            ? ''
            : data.state_message
      }}
    />
  );
};

function fileSource(record: ListItem) {
  switch (record.source) {
    case modelSourceMap.huggingface_value:
      return [record.huggingface_repo_id, record.huggingface_filename]
        .filter(Boolean)
        .join('/');
    case modelSourceMap.modelscope_value:
      return [record.model_scope_model_id, record.model_scope_file_path]
        .filter(Boolean)
        .join('/');
    case modelSourceMap.ollama_library_value:
      return record.ollama_library_model_name;
    default:
      return record.local_path;
  }
}

const RenderParts = (props: { record: ListItem }) => {
  const { record } = props;
  const intl = useIntl();
  const parts = record.resolved_paths || [];
  if (parts.length <= 1) {
    return null;
  }

  const renderItem = () => {
    return (
      <ItemWrapper>
        {parts.map((item: string, index: number) => {
          return <li key={index}>{_.split(item, /[\\/]/).pop()}</li>;
        })}
      </ItemWrapper>
    );
  };

  return (
    <TooltipOverlayScroller title={renderItem()}>
      <FilesTag color="purple" icon={<InfoCircleOutlined />} variant="outlined">
        <span style={{ opacity: 1 }}>
          {record.resolved_paths?.length}{' '}
          {intl.formatMessage({ id: 'models.form.files' })}
        </span>
      </FilesTag>
    </TooltipOverlayScroller>
  );
};

const ResolvedPathColumn = (props: { record: ListItem }) => {
  const { record } = props;
  const intl = useIntl();
  if (
    !record.resolved_paths?.length &&
    record.state === ModelfileStateMap.Downloading
  ) {
    return (
      <span>
        {intl.formatMessage({
          id: 'resources.modelfiles.storagePath.holder'
        })}
      </span>
    );
  }
  const path = record.resolved_paths?.[0];
  if (!path) return <>—</>;
  return (
    <Flex gap={6} align="center" wrap className={styles.cell}>
      <Tooltip title={path} trigger={['hover', 'focus']}>
        <Typography.Text
          className={styles.path}
          copyable={{
            text: path,
            icon: [
              <CopyOutlined key="copy" />,
              <CheckCircleFilled key="copied" />
            ],
            tooltips: [
              intl.formatMessage({ id: 'common.button.copy' }),
              intl.formatMessage({ id: 'common.button.copied' })
            ]
          }}
        >
          {getResolvedPath(record.resolved_paths) || path}
        </Typography.Text>
      </Tooltip>
      {record.is_lora && (
        <FilesTag color="purple" variant="outlined">
          LoRA
        </FilesTag>
      )}
      <RenderParts record={record} />
    </Flex>
  );
};

const getWorkerName = (
  id: number,
  workersList: Global.BaseOption<number>[]
) => {
  const worker = workersList.find((item) => item.value === id);
  return worker?.label || '';
};

const useFilesColumns = (props: {
  handleSelect: (action: string, record: ListItem) => void;
  workersList: Global.BaseOption<number>[];
  sortOrder: string[];
}): TableColumnProps[] => {
  const { workersList, handleSelect } = props;
  const intl = useIntl();
  const pluginCols = usePluginListColumns('modelFiles');

  return useMemo(() => {
    const pluginRendered: TableColumnProps[] = pluginCols.map((c) => ({
      title: intl.formatMessage({ id: c.titleId }),
      dataIndex: c.key,
      key: c.key,
      minWidth: 120,
      render: (_text: any, record: ListItem) => c.render(record)
    }));
    return [
      {
        title: intl.formatMessage({ id: 'models.form.source' }),
        dataIndex: 'source',
        hideable: false,
        sorter: tableSorter(1),
        minWidth: 302,
        span: 3,
        render: (text: string, record: ListItem) => {
          const origin =
            record.source === modelSourceMap.local_path_value
              ? intl.formatMessage({ id: 'models.form.localPath' })
              : _.get(modelSourceMap, record.source, record.source);
          return (
            <Flex vertical gap={4} align="start" className={styles.cell}>
              {origin && (
                <Tag variant="filled" color="blue">
                  {origin}
                </Tag>
              )}
              <span className={styles.path}>{fileSource(record) || '—'}</span>
            </Flex>
          );
        }
      },
      ...pluginRendered,
      {
        title: intl.formatMessage({ id: 'resources.worker' }),
        dataIndex: 'worker_id',
        sorter: tableSorter(2),
        minWidth: 206,
        span: 2,
        render: (text: string, record: ListItem) => {
          const worker = getWorkerName(record.worker_id, workersList);
          return worker ? (
            <a
              className={styles.worker}
              href={resourceHref({
                kind: 'worker',
                id: String(record.worker_id)
              })}
              onClick={(event) => event.stopPropagation()}
            >
              {worker}
            </a>
          ) : record.worker_id != null ? (
            '#' + record.worker_id
          ) : (
            '—'
          );
        }
      },
      {
        title: intl.formatMessage({ id: 'common.table.status' }),
        dataIndex: 'state',
        minWidth: 130,
        render: (text: string, record: ListItem) => {
          return <InstanceStatusTag data={record} />;
        }
      },
      {
        title: intl.formatMessage({ id: 'resources.modelfiles.form.path' }),
        dataIndex: 'resolved_paths',
        sorter: tableSorter(3),
        minWidth: 160,
        span: 2,
        render: (text: string, record: ListItem) => (
          <ResolvedPathColumn record={record} />
        )
      },
      {
        title: intl.formatMessage({ id: 'resources.modelfiles.size' }),
        dataIndex: 'size',
        minWidth: 100,
        align: 'right',
        render: (text: string, record: ListItem) => {
          return (
            <AutoTooltip ghost>
              <span>{convertFileSize(record.size, 1, true)}</span>
            </AutoTooltip>
          );
        }
      },
      {
        title: intl.formatMessage({ id: 'common.table.createTime' }),
        dataIndex: 'created_at',
        key: 'created_at',
        sorter: tableSorter(4),
        minWidth: 180,
        render: (text: number) => (
          <AutoTooltip ghost minWidth={20}>
            {dayjs(text).format('YYYY-MM-DD HH:mm:ss')}
          </AutoTooltip>
        )
      },
      {
        title: intl.formatMessage({ id: 'common.table.operation' }),
        dataIndex: 'operation',
        hideable: false,
        resizable: false,
        width: 150,
        render: (text: string, record: ListItem) => (
          <DropdownButtons
            items={setActionList(record)}
            onSelect={(val) => handleSelect(val, record)}
          ></DropdownButtons>
        )
      }
    ];
  }, [intl, workersList, handleSelect, pluginCols]);
};

export default useFilesColumns;
