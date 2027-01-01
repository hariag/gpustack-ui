import { Tooltip, TagProps } from 'antd';
import { default as React } from 'react';
interface AutoTooltipProps extends Omit<TagProps, 'title'> {
    children: React.ReactNode;
    maxWidth?: number | string;
    minWidth?: number | string;
    color?: string;
    style?: React.CSSProperties;
    ghost?: boolean;
    title?: React.ReactNode;
    showTitle?: boolean;
    closable?: boolean;
    radius?: number | string;
    filled?: boolean;
    tooltipProps?: React.ComponentProps<typeof Tooltip>;
}
declare const AutoTooltip: React.FC<AutoTooltipProps>;
export default AutoTooltip;
