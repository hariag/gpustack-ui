import { SelectProps } from 'antd';
import { default as React } from 'react';
declare const SimpleSelect: React.FC<SelectProps & {
    ref?: any;
    showTags?: boolean;
    optionLabelRender?: (option: any) => React.ReactNode;
    styles?: {
        wrapper?: React.CSSProperties;
        select?: React.CSSProperties;
    };
}>;
export default SimpleSelect;
