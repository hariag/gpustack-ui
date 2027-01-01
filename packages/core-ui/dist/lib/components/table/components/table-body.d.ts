import { PaginationProps } from 'antd';
import { default as React } from 'react';
import { ColumnProps } from '../types';
interface TableBodyProps {
    dataSource: any[];
    columns: ColumnProps[];
    visibleColumnKeys?: Set<string>;
    gridTemplate?: string;
    prefixWidth?: number;
    showRowNumber?: boolean;
    rowNumberWidth?: number;
    pagination?: PaginationProps;
    rowKey: string;
    rowSelection?: any;
    expandable?: any;
    expandedRowKeys?: any;
    onExpand?: any;
    childParentKey?: any;
    pollingChildren?: any;
    watchChildren?: any;
    renderChildren?: any;
    loadChildren?: any;
    loadChildrenAPI?: any;
    onCell?: any;
    empty?: React.ReactNode;
    emptyMinHeight?: number | string;
}
declare const TableBody: React.FC<TableBodyProps>;
export default TableBody;
