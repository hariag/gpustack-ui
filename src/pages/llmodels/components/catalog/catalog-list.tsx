import {
  InfiniteScroller,
  ResizeContainer,
  TemplateCardSkeleton,
  useScrollerContext
} from '@tokenflash/core-ui';
import { Flex, Spin } from 'antd';
import type { ReactNode } from 'react';
import styles from '../../style/model-surface.module.less';

interface CardListProps<T> {
  dataList: T[];
  loading: boolean;
  isFirst: boolean;
  compact?: boolean;
  renderItem: (item: T) => ReactNode;
}

/** Catalog and accessible models share the same grid and scroll loading lifecycle. */
const CatalogList = <T,>({
  dataList,
  loading,
  isFirst,
  compact,
  renderItem
}: CardListProps<T>) => {
  const {
    total,
    current,
    loading: contextLoading,
    refresh,
    throttleDelay
  } = useScrollerContext();
  return (
    <InfiniteScroller
      total={total}
      current={current}
      loading={contextLoading}
      refresh={refresh}
      throttleDelay={throttleDelay}
    >
      <ResizeContainer
        key={compact ? 'list' : 'grid'}
        defaultSpan={compact ? 24 : 8}
        span={compact ? { xs: 24 } : { xs: 24, md: 12, lg: 8, xxl: 6 }}
        dataList={dataList}
        renderItem={renderItem}
      />
      {loading && (
        <Flex justify="center" className={styles.loading}>
          {isFirst ? <TemplateCardSkeleton /> : <Spin />}
        </Flex>
      )}
    </InfiniteScroller>
  );
};
export default CatalogList;
