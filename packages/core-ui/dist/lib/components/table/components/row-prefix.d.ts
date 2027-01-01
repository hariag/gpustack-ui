import { default as React } from 'react';
interface RowPrefixProps {
    expandable?: boolean | React.ReactNode;
    enableSelection?: boolean;
    showRowNumber?: boolean;
    rowNumber?: number;
    rowNumberWidth?: number;
    expanded?: boolean;
    checked?: boolean;
    disableExpand?: boolean;
    prefixWidth?: number;
    handleRowExpand?: () => void;
    handleSelectChange?: (e: any) => void;
}
declare const RowPrefix: React.FC<RowPrefixProps>;
export default RowPrefix;
