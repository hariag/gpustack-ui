import PluginExtraFields from '@/components/plugin-extra-fields';
import useTableFetch from '@/hooks/use-table-fetch';
import { getTokenFlashPlugin } from '@/plugins';
import { SearchOutlined, SyncOutlined } from '@ant-design/icons';
import {
  BaseSelect,
  InfiniteScrollerProvider,
  PageTools,
  StatusDot
} from '@tokenflash/core-ui';
import { useAccess, useIntl, useNavigate } from '@umijs/max';
import useMemoizedFn from 'ahooks/lib/useMemoizedFn';
import { Button, Input, Space } from 'antd';
import React, { useCallback, useEffect, useMemo, useState } from 'react';
import PageBox from '../_components/page-box';
import { MY_MODELS_API, queryMyModels } from './apis';
import APIAccessInfoModal from './components/api-access-info';
import CatalogList from './components/catalog/catalog-list';
import Categories, { CatalogView } from './components/catalog/categories';
import ModelItem from './components/model-item';
import { MyModelsStatusMap, MyModelsStatusValueMap } from './config';
import useFormInitialValues from './hooks/use-form-initial-values';
import useNoResourceResult from './hooks/use-no-resource-result';
import useViewApIInfo from './hooks/use-view-api-info';
// Keep filter and model-card status dots consistent through the shared map.
const renderStatusOption = (item: any) => (
  <StatusDot
    statusValue={{
      status: MyModelsStatusMap[item.value],
      text: item.label
    }}
  />
);

const UserModels: React.FC = () => {
  const {
    dataSource,
    queryParams,
    filterKey,
    emptyActions,
    fetchData,
    handleSearch,
    handleQueryChange,
    handleNameChange
  } = useTableFetch<any>({
    inlineErrors: true,
    fetchAPI: queryMyModels,
    API: MY_MODELS_API,
    watch: false,
    isInfiniteScroll: true,
    defaultQueryParams: {
      perPage: 24,
      state: MyModelsStatusValueMap.Ready
    }
  });
  const intl = useIntl();
  const [compact, setCompact] = useState(false);
  const access = useAccess();
  const navigate = useNavigate();
  const { apiAccessInfo, openViewAPIInfo, closeViewAPIInfo } = useViewApIInfo();
  // A card action contributed by the plugin opens an overlay the plugin
  // owns (enterprise: the pricing-detail drawer). Mount it once here —
  // the action's `onClick` drives its open state, so the host never
  // learns what the overlay is. OSS renders nothing.
  const CardActionOverlay = getTokenFlashPlugin()?.myModels?.CardActionOverlay;

  // Resource guidance needs cluster counts only and is limited to managers.
  const canManageResources = access?.canSeeAdmin || access?.canSeeOrgAdmin;
  const { getClusterList, clusterList, clustersLoading, clustersLoaded } =
    useFormInitialValues();

  useEffect(() => {
    if (canManageResources) void getClusterList();
  }, [canManageResources]);

  const statusOptions = useMemo(() => {
    return [
      // No `color` field any more — the dot's colour comes from
      // `MyModelsStatusMap` via `StatusDot`, the same route the card uses.
      {
        value: MyModelsStatusValueMap.Ready,
        label: intl.formatMessage({
          id: 'models.mymodels.status.active'
        })
      },
      {
        value: MyModelsStatusValueMap.Stopped,
        label: intl.formatMessage({
          id: 'models.mymodels.status.inactive'
        })
      },
      {
        value: MyModelsStatusValueMap.NotReady,
        label: intl.formatMessage({
          id: 'models.mymodels.status.degrade'
        })
      }
    ];
  }, [intl]);

  const handleCategoryChange = (value?: string) => {
    handleQueryChange({
      categories: value,
      page: 1
    });
  };

  const renderCard = (data: any) => {
    return (
      <ModelItem compact={compact} model={data} onClick={openViewAPIInfo} />
    );
  };

  const loadMore = useMemoizedFn((nextPage: number) => {
    fetchData({
      query: {
        ...queryParams,
        page: nextPage
      },
      loadmore: true
    });
  });

  const handleStatusChange = (value: string) => {
    handleQueryChange({
      state: value
    });
  };

  const getStatus = useCallback((model: any) => {
    if (!model.targets && !model.ready_targets) {
      return MyModelsStatusValueMap.Stopped;
    }

    if (model.targets > 0 && !model.ready_targets) {
      return MyModelsStatusValueMap.NotReady;
    }

    if (model.ready_targets > 0 && model.targets > 0) {
      return MyModelsStatusValueMap.Ready;
    }
    return MyModelsStatusValueMap.NotReady;
  }, []);

  const dataList = useMemo(() => {
    const result = dataSource.dataList.map((item) => {
      return {
        ...item,
        status: getStatus(item)
      };
    });
    return result;
  }, [dataSource.dataList]);

  const handleRefresh = () => {
    fetchData({
      query: { ...queryParams, page: 1 }
    });
  };

  // The initial availability filter can hide every model before any search.
  const readyOnly =
    queryParams.state === MyModelsStatusValueMap.Ready &&
    !queryParams.search &&
    !queryParams.categories?.length;
  const { noResourceResult } = useNoResourceResult({
    loading: dataSource.loading || (!!canManageResources && clustersLoading),
    loadend: dataSource.loadend,
    dataSource: dataList,
    // An empty filtered response says nothing about the user's other models.
    // Include the default ready-only filter until the user clears all states.
    queryParams,
    ...emptyActions,
    onReset: () => emptyActions.onReset({ state: undefined }),
    iconType: 'icon-models',
    title: intl.formatMessage({ id: 'noresult.mymodels.title' }),
    noClusters: !!canManageResources && clustersLoaded && !clusterList.length,
    noWorkers:
      !!canManageResources &&
      clusterList.length > 0 &&
      clusterList.every((cluster) => cluster.workers === 0),
    defaultContent: {
      // Infra is in place but no models yet: guide managers to deploy
      // one, reusing the deployments-page copy so the two empty states
      // read consistently. Plain users can't deploy (and skip the infra
      // queries), so they keep the consumer-facing "ask an admin" copy
      // and a button-less empty state.
      subTitle: canManageResources
        ? intl.formatMessage({ id: 'noresult.deployments.subTitle' })
        : intl.formatMessage({ id: 'noresult.mymodels.subTitle' }),
      noFoundText: intl.formatMessage({
        id: readyOnly
          ? 'noresult.mymodels.noReady'
          : 'noresult.mymodels.nofound'
      }),
      filterHint: readyOnly
        ? intl.formatMessage({ id: 'noresult.mymodels.readyHint' })
        : undefined,
      buttonText: canManageResources
        ? intl.formatMessage({ id: 'models.table.button.deploy' })
        : '',
      onClick: canManageResources ? () => navigate('/models/catalog') : () => {}
    }
  });

  return (
    <>
      <PageBox filterKey={filterKey}>
        <PageTools
          right={
            <CatalogView
              total={
                dataSource.loadend && !dataSource.loadError
                  ? dataSource.total
                  : undefined
              }
              compact={compact}
              onCompact={setCompact}
            />
          }
          marginTop={0}
          marginBottom={16}
          left={
            <Space>
              <Input
                key={filterKey}
                aria-label={intl.formatMessage({ id: 'common.filter.name' })}
                placeholder={intl.formatMessage({ id: 'common.filter.name' })}
                style={{ width: 300 }}
                size="large"
                allowClear
                prefix={
                  <SearchOutlined
                    style={{ color: 'var(--ant-color-text-placeholder)' }}
                  ></SearchOutlined>
                }
                onChange={handleNameChange}
              ></Input>
              <BaseSelect
                allowClear
                showSearch={false}
                aria-label={intl.formatMessage({ id: 'common.filter.status' })}
                placeholder={intl.formatMessage({ id: 'common.filter.status' })}
                style={{ width: 180 }}
                size="large"
                maxTagCount={1}
                optionRender={renderStatusOption}
                labelRender={renderStatusOption}
                options={statusOptions}
                value={queryParams.state}
                onChange={handleStatusChange}
              ></BaseSelect>
              <Button
                type="text"
                style={{ color: 'var(--ant-color-text-tertiary)' }}
                icon={<SyncOutlined></SyncOutlined>}
                aria-label={intl.formatMessage({ id: 'common.button.refresh' })}
                onClick={handleRefresh}
              ></Button>
            </Space>
          }
        ></PageTools>
        <Categories
          value={queryParams.categories}
          onChange={handleCategoryChange}
        />
        <PluginExtraFields
          name="ModelBillingProvider"
          context={{ models: dataList }}
        />
        <InfiniteScrollerProvider
          value={{
            total: dataSource.totalPage,
            current: queryParams.page,
            loading: dataSource.loading,
            refresh: loadMore
          }}
        >
          <CatalogList
            dataList={dataList}
            loading={dataSource.loading}
            compact={compact}
            isFirst={!dataSource.loadend}
            renderItem={renderCard}
          ></CatalogList>
          {noResourceResult}
        </InfiniteScrollerProvider>
      </PageBox>
      <APIAccessInfoModal
        open={apiAccessInfo.show}
        data={apiAccessInfo.data}
        onClose={closeViewAPIInfo}
      ></APIAccessInfoModal>
      {CardActionOverlay && <CardActionOverlay />}
    </>
  );
};

export default UserModels;
