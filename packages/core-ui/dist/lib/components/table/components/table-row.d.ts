import { default as React } from 'react';
import { RowContextProps, TableProps } from '../types';
declare const TableRow: React.FC<RowContextProps & Omit<TableProps, 'dataSource' | 'loading' | 'children' | 'empty'> & {
    gridTemplate?: string;
    prefixWidth?: number;
    showRowNumber?: boolean;
    rowNumber?: number;
    rowNumberWidth?: number;
    visibleColumnKeys?: Set<string>;
}>;
export default TableRow;
