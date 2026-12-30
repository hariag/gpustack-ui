import {
  ArrowRightOutlined,
  CheckOutlined,
  ExportOutlined
} from '@ant-design/icons';
import { useIntl } from '@umijs/max';
import { Button, Col, Flex, Row } from 'antd';
import type { ReactNode } from 'react';
import FeatureFigure from './feature-figure';
import css from './feature-notice.module.less';

interface NoticeProps {
  icon: ReactNode;
  title: string;
  description: string;
  links: { to: string; labelId: string }[];
  features?: { heading: string; items: string[]; more: string };
}

export default function FeatureNotice({
  icon,
  title,
  description,
  links,
  features
}: NoticeProps) {
  const intl = useIntl();
  return (
    <section className={css.notice}>
      <Flex align="center" vertical gap={14} className={css.head}>
        <FeatureFigure>{icon}</FeatureFigure>
        <h2>{title}</h2>
        <p>{description}</p>
      </Flex>
      {features && (
        <div className={css.features}>
          <h3>{features.heading}</h3>
          <Row gutter={[18, 12]}>
            {features.items.map((key) => (
              <Col key={key} xs={24} lg={12}>
                <Flex gap={10} align="start">
                  <span className={css.check}>
                    <CheckOutlined />
                  </span>
                  <span>{intl.formatMessage({ id: key })}</span>
                </Flex>
              </Col>
            ))}
          </Row>
        </div>
      )}
      <Flex gap={14} align="center" wrap justify="center" className={css.links}>
        {links.map(({ to, labelId }, index) => (
          <Button
            key={to}
            type={index === 0 ? 'primary' : 'default'}
            href={'#' + to}
          >
            {intl.formatMessage({ id: labelId })} <ArrowRightOutlined />
          </Button>
        ))}
        {features && (
          <Button
            href="https://gpustack.ai/enterprise"
            target="_blank"
            rel="noreferrer"
          >
            {features.more} <ExportOutlined />
          </Button>
        )}
      </Flex>
    </section>
  );
}
