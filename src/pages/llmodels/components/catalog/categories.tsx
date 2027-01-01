import { AppstoreOutlined, UnorderedListOutlined } from '@ant-design/icons';
import { useIntl } from '@umijs/max';
import { Button, Flex, Segmented } from 'antd';
import { categoryOptions } from '../../config/categories';
import styles from '../../style/model-surface.module.less';

interface CategoriesProps {
  value?: string;
  onChange: (value?: string) => void;
}
interface CatalogViewProps {
  hint?: string;
  loaded?: number;
  total?: number;
  compact: boolean;
  onCompact: (compact: boolean) => void;
}
const Categories = ({ value, onChange }: CategoriesProps) => {
  const intl = useIntl();
  const choices = [
    { value: '', label: intl.formatMessage({ id: 'common.options.all' }) },
    ...categoryOptions.map((option) => ({
      ...option,
      label: intl.formatMessage({
        id: 'models.category.' + option.value,
        defaultMessage: option.label
      })
    }))
  ];
  return (
    <Flex align="center" wrap gap={12} className={styles.categoryRow}>
      <Flex align="center" gap={4} wrap style={{ flex: 1 }}>
        {choices.map((option) => {
          const active = option.value === (value || '');
          return (
            <Button
              type={active ? 'primary' : 'text'}
              size="middle"
              aria-pressed={active}
              key={option.value}
              className={active ? undefined : styles.filter}
              onClick={() => {
                if (!active) onChange(option.value || undefined);
              }}
            >
              {option.label}
            </Button>
          );
        })}
      </Flex>
    </Flex>
  );
};
export const CatalogView = ({
  hint,
  loaded,
  total,
  compact,
  onCompact
}: CatalogViewProps) => {
  const intl = useIntl();
  const grid = intl.formatMessage({ id: 'models.view.grid' });
  const list = intl.formatMessage({ id: 'models.view.list' });
  return (
    <Flex align="center" gap={14}>
      {hint && <span className={styles.total}>{hint}</span>}
      {loaded !== undefined && (
        <span className={styles.total}>
          {intl.formatMessage({ id: 'catalog.hub.loaded' }, { count: loaded })}
        </span>
      )}
      {total !== undefined && (
        <span className={styles.total}>
          {intl.formatMessage({ id: 'common.table.total' }, { total })}
        </span>
      )}
      <Segmented
        size="middle"
        options={[
          {
            value: 'grid',
            title: grid,
            label: <AppstoreOutlined aria-label={grid} />
          },
          {
            value: 'list',
            title: list,
            label: <UnorderedListOutlined aria-label={list} />
          }
        ]}
        value={compact ? 'list' : 'grid'}
        onChange={(next) => onCompact(next === 'list')}
      />
    </Flex>
  );
};
export default Categories;
