import { EmptyProps } from 'antd';
import { default as React } from 'react';
declare const NoResult: React.FC<EmptyProps & {
    title?: React.ReactNode;
    subTitle?: React.ReactNode;
    noFoundText?: React.ReactNode;
    filters?: Record<string, any>;
    loading?: boolean;
    loadend?: boolean;
    dataSource?: any[];
    buttonText?: React.ReactNode;
    buttonIcon?: React.ReactNode;
    onClick?: () => void;
    minHeight?: number | string;
}>;
export default NoResult;
