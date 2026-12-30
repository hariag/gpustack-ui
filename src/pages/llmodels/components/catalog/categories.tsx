import { AppstoreOutlined, UnorderedListOutlined } from '@ant-design/icons';
import { useIntl } from '@umijs/max';
import { Button, Flex, Segmented } from 'antd';
import { categoryOptions } from '../../config/categories';
import styles from '../../style/model-surface.module.less';

interface CategoriesProps {
  value?: string;
  total?: number;
  compact: boolean;
  onChange: (value?: string) => void;
  onCompact: (compact: boolean) => void;
}

const Categories = ({
  value,
  total,
  compact,
  onChange,
  onCompact
}: CategoriesProps) => {
  const intl = useIntl();
  const choices = [
    { value: '', label: intl.formatMessage({ id: 'common.options.all' }) },
    ...categoryOptions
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
            label: (
              <AppstoreOutlined
                aria-label={intl.formatMessage({
                  id: 'models.catalog.view.models'
                })}
              />
            )
          },
          {
            value: 'list',
            label: (
              <UnorderedListOutlined
                aria-label={intl.formatMessage({
                  id: 'models.table.modelView'
                })}
              />
            )
          }
        ]}
        value={compact ? 'list' : 'grid'}
        onChange={(next) => onCompact(next === 'list')}
      />
    </Flex>
  );
};
export default Categories;
