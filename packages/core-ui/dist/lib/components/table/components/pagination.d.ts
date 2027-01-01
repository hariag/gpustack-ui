import { PaginationProps } from 'antd';
import { default as React } from 'react';
export interface TablePaginationProps extends PaginationProps {
    /**
     * Removes vertical margin and spans full width (`pagination-wrapper-sticky`),
     * matching sticky page footers and drawer footers.
     */
    sticky?: boolean;
}
declare const TablePagination: React.FC<TablePaginationProps>;
export default TablePagination;
