import { modelsExpandKeysAtom, modelsSessionAtom } from '@/atoms/models';
import { PageAction } from '@/config';
import useTableFetch from '@/hooks/use-table-fetch';
import InventoryEmpty from '@/pages/_components/inventory-empty';
import { IS_FIRST_LOGIN, writeState } from '@/utils/localstore/index';
import {
  FilterBar,
  IconFont,
  InfiniteScrollerProvider,
  useBodyScroll
} from '@tokenflash/core-ui';
import { useIntl, useNavigate, useSearchParams } from '@umijs/max';
import { Segmented, message } from 'antd';
import { useAtom } from 'jotai';
import _ from 'lodash';
import React, { useCallback, useEffect, useState } from 'react';
import PageBox, { HeaderLeft, HeaderRight } from '../_components/page-box';
import { useSourceConfigVisible } from '../_components/source-config';
import { createModel, queryCatalogItemSpec, queryCatalogList } from './apis';
import { queryCatalogPage } from './apis/external-catalog';
import { queryRecipe } from './apis/recipes';
import CatalogDetails from './components/catalog/catalog-details';
import CatalogItem from './components/catalog/catalog-item';
import CatalogList from './components/catalog/catalog-list';
import CatalogSourceEntry from './components/catalog/catalog-source-entry';
import CatalogSources from './components/catalog/catalog-sources';
import Categories, { CatalogView } from './components/catalog/categories';
import {
  catalogCount,
  deploymentTarget,
  mirrorBlocksFiles,
  type CatalogRow,
  type CatalogSource,
  type DeploymentTarget
} from './components/catalog/external-catalog';
import {
  getPublicHFEndpoint,
  usePublicHFEndpoint
} from './components/catalog/hf-endpoint';
import ImageVersionDialog from './components/catalog/image-version-dialog';
import RepositoryDeployment from './components/catalog/repository-deployment';
import DelopyBuiltInModal from './components/deployment/deploy-builtin-modal';
import { NimDeployDrawer, NimRecipeManager } from './components/nim-recipes';
import RecipesView from './components/recipe-management/recipes-view';
import RecipePicker from './components/recipe/recipe-picker';
import { modelSourceMap } from './config';
import { categoryOptions } from './config/categories';
import {
  RecipeSelection,
  RecipeVariantRow,
  recipeCard
} from './config/recipes';
import { FormData } from './config/types';
import styles from './style/model-surface.module.less';

const ViewMap = {
  Models: 'models',
  Recipes: 'recipes'
};

const Catalog: React.FC = () => {
  const [searchParams] = useSearchParams();
  const initialSource =
    searchParams.get('source') === 'huggingface' ? 'huggingface' : 'builtin';
  const initialCategory = categoryOptions.find(
    (item) => item.value === searchParams.get('category')
  )?.value;
  const intl = useIntl();
  const [compact, setCompact] = useState(false);
  const [details, setDetails] = useState<CatalogRow>();
  const [target, setTarget] = useState<DeploymentTarget>();
  const [recipeType, setRecipeType] = useState('platform');
  // The cards to browse and deploy, or the recipes behind them to manage.
  const [view, setView] = useState(ViewMap.Models);
  // Gated here rather than inside the entry: a `Space` item that renders
  // nothing still takes its gap.
  const showSourceEntry = useSourceConfigVisible();
  const {
    dataSource,
    setDataSource,
    queryParams,
    filterKey,
    emptyActions,
    fetchData,
    handleQueryChange,
    loadMore,
    handleNameChange
  } = useTableFetch<CatalogRow>({
    inlineErrors: true,
    fetchAPI: queryCatalogPage,
    watch: false,
    isInfiniteScroll: true,
    defaultQueryParams: {
      origin: initialSource,
      ...(initialCategory ? { categories: initialCategory } : {}),
      perPage: 24
    }
  });
  const { saveScrollHeight, restoreScrollHeight } = useBodyScroll();
  const source: CatalogSource = queryParams.origin;
  const rows = dataSource.dataList.filter((row) => row.origin === source);
  const loadingFirstPage = dataSource.loading && queryParams.page === 1;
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
  const sourceLookup = React.useRef<Promise<string> | null>(null);

  const [browsing, setBrowsing] = useState<{
    open: boolean;
    row?: RecipeVariantRow;
  }>({ open: false });
  const deployRequest = React.useRef(0);
  const hfEndpoint = usePublicHFEndpoint();
  const previousEndpoint = React.useRef(hfEndpoint);
  React.useLayoutEffect(() => {
    if (hfEndpoint === previousEndpoint.current) return;
    previousEndpoint.current = hfEndpoint;
    if (source !== 'huggingface') return;
    deployRequest.current++;
    setDetails(undefined);
    if (
      target?.kind === 'repository' &&
      target.model.source === 'huggingface'
    ) {
      setTarget(undefined);
      restoreScrollHeight();
    }
    // Never append a different provider's next page or leave stale cards
    // interactive while reloading the user's existing search and filters.
    setDataSource({
      dataList: [],
      loading: true,
      loadend: false,
      total: 0,
      totalPage: 0
    });
    void handleQueryChange({ page: 1 });
  }, [
    hfEndpoint,
    source,
    target,
    restoreScrollHeight,
    setDataSource,
    handleQueryChange
  ]);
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

  const handleOnDeploy = (row: CatalogRow) => {
    if (row.origin !== source) return;
    if (row.origin === 'huggingface' && hfEndpoint !== getPublicHFEndpoint())
      return;
    deployRequest.current++;
    setDetails(undefined);
    saveScrollHeight();
    if (row.origin !== 'builtin') {
      const next = deploymentTarget(row.item);
      if (mirrorBlocksFiles(next, hfEndpoint)) {
        message.warning(
          intl.formatMessage({ id: 'catalog.hub.hfMirrorFilesHint' })
        );
        restoreScrollHeight();
        return;
      }
      if (!next) {
        message.error(intl.formatMessage({ id: 'catalog.hub.unavailable' }));
        restoreScrollHeight();
        return;
      }
      setTarget(next);
      return;
    }
    setOpenDeployModal({
      show: true,
      source: sourceRef.current,
      current: row.item,
      width: 600
    });
  };

  const created = ({ id }: { id: number }) => {
    writeState(IS_FIRST_LOGIN, false);
    setTarget(undefined);
    setModelsExpandKeys([id]);
    navigate('/models/deployments');
  };
  const cancelExternal = () => {
    setTarget(undefined);
    restoreScrollHeight();
  };

  const handleCreateModel = useCallback(
    async (data: FormData) => {
      if (
        target?.kind === 'repository' &&
        target.model.source === 'huggingface' &&
        hfEndpoint !== getPublicHFEndpoint()
      )
        return;
      try {
        const modelData = await createModel({
          data: {
            ..._.omit(data, ['size', 'quantization'])
          }
        });
        setOpenDeployModal({
          ...openDeployModal,
          show: false
        });
        message.success(intl.formatMessage({ id: 'common.message.success' }));
        created(modelData);
      } catch (error) {}
    },
    [openDeployModal, target, hfEndpoint]
  );

  const handleCategoryChange = (value: any) => {
    handleQueryChange({
      categories: value,
      page: 1
    });
  };

  const handleDeployFromOtherHubs = async () => {
    const ticket = ++deployRequest.current;
    const lookup = sourceLookup.current;
    const configured = await lookup;
    if (ticket !== deployRequest.current || lookup !== sourceLookup.current)
      return;
    // The legacy HF search cannot use a pinned mirror. Keep the platform's
    // ModelScope preference even when this user opted in to the HF mirror.
    const useModelScope = configured === modelSourceMap.modelscope_value;
    if (!useModelScope && getPublicHFEndpoint()) {
      changeSource('huggingface');
      return;
    }
    setModelsSession({
      source: useModelScope ? configured : modelSourceMap.huggingface_value
    });
    navigate('/models/deployments');
  };

  const handleSearch = () => {
    fetchData({ query: { ...queryParams, page: 1 } });
  };

  const changeSource = (origin: CatalogSource) => {
    deployRequest.current++;
    setDetails(undefined);
    handleQueryChange({ origin, page: 1 });
  };

  const firstBuiltin = rows.find(
    (row) => row.origin === 'builtin' && row.item.id
  );
  useEffect(() => {
    const firstId =
      firstBuiltin?.origin === 'builtin' ? firstBuiltin.item.id : undefined;
    sourceRef.current = '';
    if (!firstId) return;
    // A fast click on Explore must not default to HF while the configured
    // hub is still loading. A refreshed catalog supersedes this lookup.
    const lookup = queryCatalogItemSpec({ id: firstId, cluster_id: null })
      .then((res) => res?.items?.[0]?.source || '')
      .catch(() => '');
    sourceLookup.current = lookup;
    void lookup.then((configured) => {
      if (sourceLookup.current === lookup) sourceRef.current = configured;
    });
    return () => {
      sourceLookup.current = null;
    };
  }, [firstBuiltin]);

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
        <>
          <HeaderRight>
            <Segmented
              value={recipeType}
              onChange={(next) => {
                deployRequest.current++;
                setRecipeType(next);
              }}
              options={[
                {
                  value: 'platform',
                  label: intl.formatMessage({
                    id: 'catalog.hub.platformRecipes'
                  })
                },
                {
                  value: 'nim',
                  label: intl.formatMessage({ id: 'catalog.hub.nimRecipes' })
                }
              ]}
            />
          </HeaderRight>
          {recipeType === 'nim' ? (
            <NimRecipeManager />
          ) : (
            <RecipesView
              onBrowse={(row) => {
                deployRequest.current++;
                setBrowsing({ open: true, row });
              }}
              onDeploy={handleDeployRecipe}
            />
          )}
        </>
      ) : (
        <>
          <HeaderRight>
            <CatalogSources
              source={source}
              onChange={changeSource}
              onExplore={handleDeployFromOtherHubs}
            >
              {showSourceEntry && <CatalogSourceEntry onSaved={handleSearch} />}
            </CatalogSources>
          </HeaderRight>
          <FilterBar
            key={filterKey}
            showSelect={false}
            inputProps={{
              defaultValue: queryParams.search,
              maxLength: source === 'builtin' ? undefined : 160
            }}
            inputHolder={
              source === 'builtin'
                ? undefined
                : intl.formatMessage({
                    id:
                      source === 'nvcr'
                        ? 'catalog.hub.searchImage'
                        : 'catalog.hub.searchRepo'
                  })
            }
            handleSearch={handleSearch}
            handleInputChange={handleNameChange}
            widths={{ input: 300, select: 200 }}
            right={
              <CatalogView
                hint={
                  source === 'nvcr'
                    ? intl.formatMessage({ id: 'catalog.hub.images' })
                    : undefined
                }
                {...(dataSource.loadend &&
                !dataSource.loadError &&
                !loadingFirstPage
                  ? catalogCount(
                      source,
                      rows.length,
                      dataSource.total,
                      queryParams.page,
                      dataSource.totalPage
                    )
                  : {})}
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
              total: loadingFirstPage ? 0 : dataSource.totalPage,
              current: queryParams.page,
              loading: dataSource.loading,
              refresh: loadMore,
              throttleDelay: 300
            }}
          >
            <CatalogList
              key={source === 'huggingface' ? source + hfEndpoint : source}
              dataList={loadingFirstPage ? [] : rows}
              loading={dataSource.loading}
              compact={compact}
              renderItem={(item) => (
                <CatalogItem
                  row={item}
                  hfEndpoint={hfEndpoint}
                  compact={compact}
                  onDetails={() => setDetails(item)}
                  onDeploy={() => handleOnDeploy(item)}
                />
              )}
              isFirst={!dataSource.loadend || loadingFirstPage}
            ></CatalogList>
            <InventoryEmpty
              {...emptyActions}
              onRetry={() => handleQueryChange({ page: 1 })}
              minHeight="calc(100vh - 300px)"
              loading={dataSource.loading}
              loadend={dataSource.loadend}
              dataSource={rows}
              image={<IconFont type="icon-layers" />}
              filters={_.omit(queryParams, ['sort_by', 'origin'])}
              onReset={() =>
                emptyActions.onReset({ origin: source, categories: undefined })
              }
              noFoundText={intl.formatMessage({
                id: 'noresult.catalog.nofound'
              })}
              title={intl.formatMessage({ id: 'noresult.catalog.title' })}
              subTitle={intl.formatMessage({
                id:
                  source === 'builtin'
                    ? 'noresult.catalog.subTitle'
                    : source === 'nvcr'
                      ? 'catalog.hub.emptyImages'
                      : 'catalog.hub.emptyRepo'
              })}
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
      {details && (
        <CatalogDetails
          row={details}
          hfEndpoint={hfEndpoint}
          onClose={() => setDetails(undefined)}
          onDeploy={handleOnDeploy}
        />
      )}
      {target?.kind === 'repository' && (
        <RepositoryDeployment
          model={target.model}
          onCancel={cancelExternal}
          onSubmit={handleCreateModel}
        />
      )}
      {target?.kind === 'version' && (
        <ImageVersionDialog
          target={target}
          onCancel={cancelExternal}
          onConfirm={setTarget}
        />
      )}
      {target?.kind === 'nim' && (
        <NimDeployDrawer
          open
          image={target.image}
          onCancel={cancelExternal}
          onSuccess={created}
        />
      )}
    </PageBox>
  );
};

export default Catalog;
