import { default as React } from 'react';
declare const FilterForm: React.FC<React.PropsWithChildren & {
    ref?: any;
    width?: number;
    contentHeight?: number | string;
    initialValues?: any;
    hasFilters?: boolean;
    open?: boolean;
    onClear?: () => void;
    onClose?: () => void;
    onValuesChange?: (ChangeValues: any, allValues: any) => void;
    styles?: {
        title?: React.CSSProperties;
        container?: React.CSSProperties;
        wrapper?: React.CSSProperties;
        form?: {
            label?: React.CSSProperties;
            content?: React.CSSProperties;
        };
    };
}>;
export default FilterForm;
