import { default as React } from 'react';
export interface ColumnProps {
    title: string;
    key: string;
    width?: string | number;
    style?: React.CSSProperties;
    render?: (data: {
        dataIndex: string;
        dataList?: any[];
        row: any;
        rowIndex?: number;
        colIndex?: number;
    }) => any;
    locale?: boolean;
    colSpan?: (params: {
        row: any;
        rowIndex: number;
        colIndex: number;
        dataIndex: string;
        dataList: any[];
    }) => number;
    rowSpan?: (params: {
        row: any;
        rowIndex: number;
        colIndex: number;
        dataIndex: string;
        dataList: any[];
    }) => number;
}
interface SimpleTableProps {
    theme?: 'dark' | 'light';
    maxHeight?: number | string;
    columns: ColumnProps[];
    dataSource: any[];
    bordered?: boolean;
    rowKey: string;
}
declare const SimpleTabel: React.FC<SimpleTableProps>;
export default SimpleTabel;
