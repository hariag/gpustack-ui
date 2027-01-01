import { default as React } from 'react';
interface HeaderPrefixProps {
    expandable?: boolean | React.ReactNode;
    enableSelection?: boolean;
    showRowNumber?: boolean;
    rowNumberWidth?: number;
    onSelectAll?: (e: any) => void;
    onExpandAll?: (e: any) => void;
    expandAll?: boolean;
    indeterminate?: boolean;
    selectAll?: boolean;
    hasColumns?: boolean;
    disabled?: boolean;
    prefixWidth?: number;
}
declare const HeaderPrefix: React.FC<HeaderPrefixProps>;
export default HeaderPrefix;
