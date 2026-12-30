import { modelsExpandKeysAtom, modelsSessionAtom } from '@/atoms/models';
import { PageAction } from '@/config';
import useTableFetch from '@/hooks/use-table-fetch';
import InventoryEmpty from '@/pages/_components/inventory-empty';
import { IS_FIRST_LOGIN, writeState } from '@/utils/localstore/index';
import { SearchOutlined } from '@ant-design/icons';
import {
  FilterBar,
  IconFont,
  InfiniteScrollerProvider,
  useBodyScroll
} from '@gpustack/core-ui';
import { useIntl, useNavigate, useSearchParams } from '@umijs/max';
import { Button, Segmented, Space, message } from 'antd';
import { useAtom } from 'jotai';
import _ from 'lodash';
import React, { useCallback, useEffect, useState } from 'react';
import PageBox, { HeaderLeft, HeaderRight } from '../_components/page-box';
import { useSourceConfigVisible } from '../_components/source-config';
import { createModel, queryCatalogItemSpec, queryCatalogList } from './apis';
import { queryRecipe } from './apis/recipes';
import CatalogItem from './components/catalog/catalog-item';
import CatalogList from './components/catalog/catalog-list';
import CatalogSourceEntry from './components/catalog/catalog-source-entry';
import Categories, { CatalogView } from './components/catalog/categories';
import DelopyBuiltInModal from './components/deployment/deploy-builtin-modal';
import RecipesView from './components/recipe-management/recipes-view';
import RecipePicker from './components/recipe/recipe-picker';
import { modelSourceMap } from './config';
import { categoryOptions } from './config/categories';
import {
  RecipeSelection,
  RecipeVariantRow,
  recipeCard
} from './config/recipes';
import { CatalogItem as CatalogItemType, FormData } from './config/types';
import styles from './style/model-surface.module.less';

const ViewMap = {
  Models: 'models',
  Recipes: 'recipes'
};

const Catalog: React.FC = () => {
  const [searchParams] = useSearchParams();
  const initialCategory = categoryOptions.find(
    (item) => item.value === searchParams.get('category')
  )?.value;
  const intl = useIntl();
  const [compact, setCompact] = useState(false);
  // The cards to browse and deploy, or the recipes behind them to manage.
  const [view, setView] = useState(ViewMap.Models);
  // Gated here rather than inside the entry: a `Space` item that renders
  // nothing still takes its gap.
  const showSourceEntry = useSourceConfigVisible();
  const {
    dataSource,
    queryParams,
    filterKey,
    emptyActions,
    fetchData,
    handleQueryChange,
    loadMore,
    handleNameChange
  } = useTableFetch<CatalogItemType>({
    inlineErrors: true,
    fetchAPI: queryCatalogList,
    watch: false,
    isInfiniteScroll: true,
    defaultQueryParams: {
      ...(initialCategory ? { categories: initialCategory } : {}),
      perPage: 24
    }
  });
  const { saveScrollHeight, restoreScrollHeight } = useBodyScroll();
  const navigate = useNavigate();

  const [openDeployModal, setOpenDeployModal] = useState<any>({
    show: false,
    width: 600,
    current: {},
    source: modelSourceMap.huggingface_value
  });
  const [, setModelsExpandKeys] = useAtom(modelsExpandKeysAtom);
  const [, setModelsSession] = useAtom(modelsSessionAtom);
  const sourceRef = React.useRef<string>('');

  const [browsing, setBrowsing] = useState<{
    open: boolean;
    row?: RecipeVariantRow;
  }>({ open: false });
  const deployRequest = React.useRef(0);
  useEffect(
    () => () => {
      deployRequest.current++;
    },
    []
  );
  const handleDeployModalCancel = () => {
    deployRequest.current++;
    setOpenDeployModal({
      ...openDeployModal,
      show: false
    });
    restoreScrollHeight();
  };

  const handleOnDeploy = useCallback(async (item: CatalogItemType) => {
    deployRequest.current++;
    saveScrollHeight();
    setOpenDeployModal({
      show: true,
      source: sourceRef.current,
      current: item,
      width: 600
    });
  }, []);

  const handleCreateModel = useCallback(
    async (data: FormData) => {
      try {
        const modelData = await createModel({
          data: {
            ..._.omit(data, ['size', 'quantization'])
          }
        });
        writeState(IS_FIRST_LOGIN, false);
        setOpenDeployModal({
          ...openDeployModal,
          show: false
        });
        message.success(intl.formatMessage({ id: 'common.message.success' }));
        setModelsExpandKeys([modelData.id]);
        navigate('/models/deployments');
      } catch (error) {}
    },
    [openDeployModal]
  );

  const handleCategoryChange = (value: any) => {
    handleQueryChange({
      categories: value,
      page: 1
    });
  };

  const handleDeployFromOtherHubs = async () => {
    try {
      setModelsSession({
        source: sourceRef.current || modelSourceMap.huggingface_value
      });
    } catch (error) {}
    navigate('/models/deployments');
  };

  const handleSearch = () => {
    fetchData({ query: { ...queryParams, page: 1 } });
  };

  useEffect(() => {
    if (dataSource.loadend) {
      const getCatalogSource = async () => {
        try {
          // A model only upstream has no catalog id.
          const id = dataSource.dataList?.find((item) => item.id)?.id;
          if (id) {
            const res: any = await queryCatalogItemSpec({
              id,
              cluster_id: null
            });
            sourceRef.current = res?.items?.[0]?.source;
          }
        } catch (error) {}
      };
      getCatalogSource();
    }
  }, [dataSource.loadend]);

  const title = (
    <div className="flex items-center">
      <span className={styles.pageTitle}>
        {intl.formatMessage({ id: 'menu.models.catalog' })}
      </span>
      <Segmented
        size="middle"
        className={styles.mode}
        options={[
          {
            label: intl.formatMessage({ id: 'models.catalog.view.models' }),
            value: ViewMap.Models,
            icon: <IconFont type="icon-layers" />
          },
          {
            label: intl.formatMessage({ id: 'models.catalog.view.recipes' }),
            value: ViewMap.Recipes,
            // A written card, which no other page's icon is: icon-models is
            // the deployments' model view.
            icon: <IconFont type="icon-receipt_outlined" />
          }
        ]}
        value={view}
        onChange={(next) => {
          deployRequest.current++;
          setView(next);
        }}
      />
    </div>
  );

  // A configuration from the recipes view: deployed from the catalog card of
  // its recipe, starting from that configuration.
  const handleDeployRecipe = async (
    recipe: { id: string; title: string },
    variant: string | RecipeSelection
  ) => {
    const ticket = ++deployRequest.current;
    try {
      const res = await queryCatalogList({
        page: 1,
        search: recipe.title,
        perPage: 100
      });
      if (ticket !== deployRequest.current) return;
      const item =
        (res.items || []).find((i) => i.recipe_id === recipe.id) ||
        recipeCard(
          await queryRecipe(recipe.id, { skipErrorHandler: true }),
          recipe.id
        );
      if (ticket !== deployRequest.current) return;
      setBrowsing((state) => ({ ...state, open: false }));
      saveScrollHeight();
      setOpenDeployModal({
        show: true,
        source: sourceRef.current,
        current: item,
        variant,
        width: 600
      });
    } catch {
      if (ticket === deployRequest.current)
        message.error(
          intl.formatMessage({ id: 'models.recipe.manage.noCard' })
        );
    }
  };

  const deployModal = (
    <DelopyBuiltInModal
      open={openDeployModal.show}
      action={PageAction.CREATE}
      title={intl.formatMessage({ id: 'models.button.deploy' })}
      source={openDeployModal.source}
      width={openDeployModal.width}
      current={openDeployModal.current}
      preferredVariant={openDeployModal.variant}
      onCancel={handleDeployModalCancel}
      onOk={handleCreateModel}
    ></DelopyBuiltInModal>
  );

  return (
    <PageBox filterKey={filterKey}>
      <HeaderLeft>{title}</HeaderLeft>
      {view === ViewMap.Recipes ? (
        <RecipesView
          onBrowse={(row) => {
            deployRequest.current++;
            setBrowsing({ open: true, row });
          }}
          onDeploy={handleDeployRecipe}
        />
      ) : (
        <>
          <HeaderRight>
            <Space size={12}>
              {showSourceEntry && <CatalogSourceEntry onSaved={handleSearch} />}
              <Button
                icon={<SearchOutlined />}
                type="primary"
                onClick={handleDeployFromOtherHubs}
              >
                {intl.formatMessage({ id: 'models.catalog.button.explore' })}
              </Button>
            </Space>
          </HeaderRight>
          <FilterBar
            key={filterKey}
            showSelect={false}
            handleSearch={handleSearch}
            handleInputChange={handleNameChange}
            widths={{ input: 300, select: 200 }}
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
          />
          <Categories
            value={queryParams.categories}
            onChange={handleCategoryChange}
          />
          <InfiniteScrollerProvider
            value={{
              total: dataSource.totalPage,
              current: queryParams.page,
              loading: dataSource.loading,
              refresh: loadMore,
              throttleDelay: 300
            }}
          >
            <CatalogList
              dataList={dataSource.dataList}
              loading={dataSource.loading}
              compact={compact}
              renderItem={(item) => (
                <CatalogItem
                  data={item}
                  compact={compact}
                  onClick={handleOnDeploy}
                />
              )}
              isFirst={!dataSource.loadend}
            ></CatalogList>
            <InventoryEmpty
              {...emptyActions}
              minHeight="calc(100vh - 300px)"
              loading={dataSource.loading}
              loadend={dataSource.loadend}
              dataSource={dataSource.dataList}
              image={<IconFont type="icon-layers" />}
              filters={_.omit(queryParams, ['sort_by'])}
              onReset={() => emptyActions.onReset({ categories: undefined })}
              noFoundText={intl.formatMessage({
                id: 'noresult.catalog.nofound'
              })}
              title={intl.formatMessage({ id: 'noresult.catalog.title' })}
              subTitle={intl.formatMessage({ id: 'noresult.catalog.subTitle' })}
            ></InventoryEmpty>
          </InfiniteScrollerProvider>
        </>
      )}
      <RecipePicker
        open={browsing.open}
        recipeId={browsing.row?.recipe_id || ''}
        browse={{
          variant: browsing.row?.variant.name || '',
          onDeploy: (selection) =>
            browsing.row
              ? handleDeployRecipe(
                  {
                    id: browsing.row.recipe_id,
                    title: browsing.row.recipe_title
                  },
                  selection
                )
              : Promise.resolve()
        }}
        onCancel={() => setBrowsing((state) => ({ ...state, open: false }))}
      />
      {deployModal}
    </PageBox>
  );
};

export default Catalog;
