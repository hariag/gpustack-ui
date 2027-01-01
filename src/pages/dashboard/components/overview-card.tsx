import { CardWrapper } from '@tokenflash/core-ui';
import type { CSSProperties, ReactNode } from 'react';

export default function OverviewCard({
  children,
  style
}: {
  children: ReactNode;
  style?: CSSProperties;
}) {
  return (
    <CardWrapper
      style={{
        height: '100%',
        minWidth: 0,
        paddingBlock: 20,
        paddingInline: 24,
        borderRadius: 18,
        ...style
      }}
    >
      {children}
    </CardWrapper>
  );
}
