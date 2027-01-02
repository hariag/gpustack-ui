import nvidia from '@/assets/providers-logo/nvidia.svg';
import ToolbarConfigProvider from '@/components/toolbar-config-provider';
import { downloadFile } from '@/utils/download-stream';
import {
  ArrowRightOutlined,
  CheckCircleOutlined,
  DownloadOutlined,
  ExperimentOutlined,
  ExportOutlined,
  FileTextOutlined
} from '@ant-design/icons';
import {
  BaseSelect,
  ColumnWrapper,
  CopyButton,
  GSDrawer,
  SectionTitle
} from '@tokenflash/core-ui';
import { useIntl } from '@umijs/max';
import {
  Alert,
  Button,
  Col,
  Empty,
  Flex,
  Row,
  Segmented,
  Skeleton
} from 'antd';
import { useEffect, useState } from 'react';
import { loadRecipes } from '../apis';
import { hostname } from '../config/access';
import { guideFile, guideSource } from '../config/guide';
import type { McpRecipe } from '../config/types';
import { useMcpText } from '../hooks/use-mcp';
import styles from './nvidia-recipes.module.less';

function OfficialSource({ item }: { item: McpRecipe }) {
  const { t } = useMcpText();
  const url = guideSource(item.source);
  if (!url) return null;
  return (
    <a
      className={styles.source}
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      title={url}
      aria-label={t('official') + ' · ' + item.title}
    >
      {t('official')} <ExportOutlined />
    </a>
  );
}

function RecipeDrawer({
  item,
  onClose
}: {
  item: McpRecipe;
  onClose: () => void;
}) {
  const { t } = useMcpText();
  const steps = item.steps
    .map((step, index) => index + 1 + '. ' + step)
    .join('\n');
  const download = () => {
    const { markdown, filename } = guideFile(item, t);
    downloadFile(
      new Blob([markdown], { type: 'text/markdown;charset=utf-8' }),
      filename
    );
  };
  return (
    <GSDrawer
      open
      title={item.product + ' · ' + t(item.kind)}
      onClose={onClose}
      styles={{ wrapper: { width: 'min(720px,100vw)' } }}
      destroyOnHidden
    >
      <ColumnWrapper>
        <Flex vertical gap={16}>
          <h2 className={styles.heading}>{item.title}</h2>
          <div>{item.summary}</div>
          <Flex wrap align="center" gap={12}>
            <OfficialSource item={item} />
            <span className={styles.muted}>{hostname(item.source)}</span>
          </Flex>
          <Flex wrap align="center" gap={12}>
            <Button
              type="primary"
              size="middle"
              icon={<DownloadOutlined />}
              onClick={download}
            >
              {t('downloadGuide')}
            </Button>
            {item.prompt && (
              <CopyButton
                text={item.prompt}
                btnText={t('copyPrompt')}
                tips={t('copyPrompt')}
                size="middle"
                type="default"
              />
            )}
          </Flex>
          <Alert
            showIcon
            type="info"
            title={t('guideNotice')}
            description={t('reference')}
          />
          {item.prerequisites.length > 0 && (
            <Flex vertical gap={8} className={styles.prereqs}>
              <SectionTitle>{t('requires')}</SectionTitle>
              {item.prerequisites.map((line, index) => (
                <Flex key={index} align="baseline" gap={8}>
                  <CheckCircleOutlined />
                  <span>{line}</span>
                </Flex>
              ))}
            </Flex>
          )}
          {steps && (
            <>
              <Flex align="center" justify="space-between" gap={12}>
                <SectionTitle>{t('steps')}</SectionTitle>
                <CopyButton
                  text={steps}
                  btnText={t('copySteps')}
                  tips={t('copySteps')}
                  size="middle"
                  type="default"
                />
              </Flex>
              <ol className={styles.steps}>
                {item.steps.map((line, index) => (
                  <li key={index}>{line}</li>
                ))}
              </ol>
            </>
          )}
          {item.prompt && (
            <>
              <Flex align="center" justify="space-between" gap={12}>
                <SectionTitle>{t('prompt')}</SectionTitle>
                <CopyButton
                  text={item.prompt}
                  btnText={t('copyPrompt')}
                  tips={t('copyPrompt')}
                  size="middle"
                  type="default"
                />
              </Flex>
              <pre className={styles.prompt}>{item.prompt}</pre>
            </>
          )}
        </Flex>
      </ColumnWrapper>
    </GSDrawer>
  );
}

function Recipes({
  language,
  initialProduct
}: {
  language: 'zh' | 'en' | 'ja' | 'ko';
  initialProduct?: string;
}) {
  const { t } = useMcpText();
  const [items, setItems] = useState<McpRecipe[]>();
  const [error, setError] = useState(false);
  const [retry, setRetry] = useState(0);
  const [selected, setSelected] = useState<McpRecipe>();
  const [product, setProduct] = useState<string | undefined>(initialProduct);
  const [kind, setKind] = useState('all');
  useEffect(() => {
    const controller = new AbortController();
    void loadRecipes(language, controller.signal)
      .then((response) => {
        if (!Array.isArray(response?.items)) throw new Error('unsupported');
        if (!controller.signal.aborted) setItems(response.items);
      })
      .catch(() => {
        if (!controller.signal.aborted) setError(true);
      });
    return () => controller.abort();
  }, [language, retry]);
  if (error)
    return (
      <Alert
        type="error"
        showIcon
        title={t('recipesFailed')}
        action={
          <Button
            onClick={() => {
              setError(false);
              setRetry((v) => v + 1);
            }}
          >
            {t('retry')}
          </Button>
        }
      />
    );
  if (!items) return <Skeleton active paragraph={{ rows: 6 }} />;
  const products = Array.from(new Set(items.map((item) => item.product)));
  const visible = items.filter(
    (item) =>
      (!product || item.product === product) &&
      (kind === 'all' || item.kind === kind)
  );
  return (
    <Flex vertical gap={16}>
      <Flex className={styles.banner} gap={16} align="center" wrap>
        <img width={52} height={52} src={nvidia} alt="NVIDIA" />
        <Flex vertical gap={4} flex={1}>
          <strong>{t('library')}</strong>
          <span className={styles.muted}>{t('reference')}</span>
          <span className={styles.muted}>{t('guideNetwork')}</span>
        </Flex>
      </Flex>
      <ToolbarConfigProvider>
        <Flex gap={12} wrap align="center">
          <Segmented
            value={kind}
            onChange={(value) => setKind(String(value))}
            options={['all', 'recipe', 'skill'].map((value) => ({
              value,
              label: t(value)
            }))}
          />
          <BaseSelect
            className={styles.products}
            size="large"
            allowClear
            placeholder={t('allProducts')}
            aria-label={t('allProducts')}
            value={product}
            onChange={setProduct}
            options={products.map((value) => ({ value, label: value }))}
          />
          <span className={styles.count} aria-live="polite">
            {t('matches', { count: visible.length })}
          </span>
        </Flex>
      </ToolbarConfigProvider>
      {visible.length ? (
        <Row gutter={[16, 16]}>
          {visible.map((item) => (
            <Col key={item.slug} xs={24} md={12} xl={8} xxl={6}>
              <Flex vertical gap={12} className={styles.card}>
                <Flex align="center" gap={8} justify="space-between" wrap>
                  <strong className={styles.product}>{item.product}</strong>
                  <span className={styles.offline} title={t('guideNetwork')}>
                    {t('readOffline')}
                  </span>
                  <Flex align="center" gap={8} className={styles.kind}>
                    {item.kind === 'recipe' ? (
                      <FileTextOutlined />
                    ) : (
                      <ExperimentOutlined />
                    )}
                    {t(item.kind)}
                  </Flex>
                </Flex>
                <h3 className={styles.title}>{item.title}</h3>
                <div className={styles.muted}>{item.summary}</div>
                <Flex
                  gap={12}
                  align="center"
                  justify="space-between"
                  className={styles.foot}
                  wrap
                >
                  <OfficialSource item={item} />
                  <Button
                    size="middle"
                    type="link"
                    onClick={() => setSelected(item)}
                    icon={<ArrowRightOutlined />}
                    iconPlacement="end"
                    aria-label={t('viewRecipe') + ' · ' + item.title}
                  >
                    {t('viewRecipe')}
                  </Button>
                </Flex>
              </Flex>
            </Col>
          ))}
        </Row>
      ) : (
        <Empty description={t('noMatches')}>
          {(product || kind !== 'all') && (
            <Button
              onClick={() => {
                setProduct(undefined);
                setKind('all');
              }}
            >
              {t('clear')}
            </Button>
          )}
        </Empty>
      )}
      {selected && (
        <RecipeDrawer item={selected} onClose={() => setSelected(undefined)} />
      )}
    </Flex>
  );
}

export default function NvidiaRecipes({
  initialProduct
}: { initialProduct?: string } = {}) {
  const { locale } = useIntl();
  const tag = locale.toLowerCase().split(/[-_]/)[0];
  const language = tag === 'ja' || tag === 'ko' || tag === 'en' ? tag : 'zh';
  const selected =
    initialProduct &&
    ['NIM', 'TAO', 'Cosmos', 'NGC / NVCR'].includes(initialProduct)
      ? initialProduct
      : undefined;
  return (
    <Recipes
      key={language + (selected || '')}
      language={language}
      initialProduct={selected}
    />
  );
}
