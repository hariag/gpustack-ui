import { CollapseProps } from 'antd';
import { default as React } from 'react';
declare const CollapsePanel: React.FC<{
    items: CollapseProps['items'];
    activeKey: string | string[];
    accordion?: boolean;
    defaultActiveKey?: string | string[];
    onChange?: (key: string | string[]) => void;
    styles?: Record<string, React.CSSProperties>;
}>;
export default CollapsePanel;
