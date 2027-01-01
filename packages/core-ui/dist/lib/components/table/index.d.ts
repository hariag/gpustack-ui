import { PaginationProps } from 'antd';
import { default as React } from 'react';
import { TableProps } from './types';
declare const Table: React.FC<TableProps & {
    pagination?: PaginationProps;
}>;
export default Table;
