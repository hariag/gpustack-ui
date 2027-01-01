import { default as React } from 'react';
import { ColumnProps, OnSortFn, TableOrder } from '../types';
interface HeaderProps {
    columns: ColumnProps[];
    gridTemplate?: string;
    sortDirections?: ('ascend' | 'descend' | null)[];
    sorterList: TableOrder | Array<TableOrder>;
    showSorterTooltip?: boolean;
    onSort?: OnSortFn;
    resizable?: boolean;
    resizingColumn?: string | null;
    hasColumnSettings?: boolean;
    onResizeStart?: (dataIndex: string, event: React.PointerEvent<HTMLDivElement>) => void;
    onResizeReset?: (dataIndex: string) => void;
}
declare const Header: React.FC<HeaderProps>;
export default Header;
