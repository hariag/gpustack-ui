import { default as React } from 'react';
interface ColumnWrapperProps {
    children: React.ReactNode;
    footer?: React.ReactNode;
    maxHeight?: string | number;
    paddingBottom?: number;
    styles?: {
        wrapper?: React.CSSProperties;
        container?: React.CSSProperties;
    };
}
declare const ColumnWrapper: React.FC<ColumnWrapperProps>;
export default ColumnWrapper;
