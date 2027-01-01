import { SegmentedProps } from 'antd';
import { default as React } from 'react';
interface SegmentLineProps extends SegmentedProps {
    height?: number;
    theme?: 'dark' | 'light';
    showTitle?: boolean;
}
declare const SegmentLine: React.FC<SegmentLineProps>;
export default SegmentLine;
