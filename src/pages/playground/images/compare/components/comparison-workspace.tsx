import { useOverlayScroller } from '@tokenflash/core-ui';
import { useIntl } from '@umijs/max';
import { Col, Empty, Flex, Row } from 'antd';
import classNames from 'classnames';
import { ReactNode, useEffect, useRef } from 'react';
import { ImageComparisonLayout, ImageModelSelection } from '../config/types';
import styles from './comparison-workspace.module.less';

interface ComparisonWorkspaceProps {
  layout: ImageComparisonLayout;
  modelSelections: ImageModelSelection[];
  loaded?: boolean;
  renderPanel: (model: ImageModelSelection) => ReactNode;
  footer: ReactNode;
}

export default function ComparisonWorkspace({
  layout,
  modelSelections,
  loaded,
  renderPanel,
  footer
}: ComparisonWorkspaceProps) {
  const intl = useIntl();
  const { initialize } = useOverlayScroller();
  const scroller = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (scroller.current) initialize(scroller.current);
  }, [initialize]);
  return (
    <Flex vertical className="image-compare">
      <div className={styles.panels} ref={scroller}>
        <div style={{ height: '100%' }}>
          {modelSelections.length > 0 ? (
            <Row gutter={16} className={styles.grid}>
              {modelSelections.map((model) => (
                <Col
                  xs={24}
                  md={layout.span}
                  key={`${model.value || 'empty'}-${model.uid}`}
                  className={classNames(styles.panelColumn, {
                    [styles.halfHeight]: layout.count >= 4
                  })}
                >
                  {renderPanel(model)}
                </Col>
              ))}
            </Row>
          ) : (
            loaded && (
              <Flex align="center" justify="center" style={{ height: '100%' }}>
                <Empty
                  image={Empty.PRESENTED_IMAGE_SIMPLE}
                  description={intl.formatMessage({
                    id: 'playground.model.noavailable'
                  })}
                />
              </Flex>
            )
          )}
        </div>
      </div>
      <div>{footer}</div>
    </Flex>
  );
}
