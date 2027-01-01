import { default as React } from 'react';
export type OnSortFn = (order: {
    columnKey: string;
    field: string;
    order: 'ascend' | 'descend' | null;
}, sorter: boolean | {
    multiple?: number;
}) => void;
export interface CellContentProps {
    dataIndex: string;
    render?: (text: any, record: any) => React.ReactNode;
    editable?: boolean | {
        valueType?: 'text' | 'number' | 'date' | 'datetime' | 'time';
        title?: React.ReactNode;
        icon?: React.ReactNode;
    };
}
export interface ColumnProps {
    title: React.ReactNode;
    render?: (text: any, record: any) => React.ReactNode;
    dataIndex: string;
    key?: string;
    dataField?: string;
    width?: number;
    minWidth?: number;
    maxWidth?: number;
    /**
     * Proportional share of the leftover width, as a `fr` track. Omit it to let
     * the column take an equal share — every column defaults to `1fr`, so a table
     * that sets no `span` at all divides the width evenly. Only set it where a
     * column genuinely needs more or less room than its neighbours.
     */
    span?: number;
    align?: 'left' | 'center' | 'right';
    headerStyle?: React.CSSProperties;
    sorter?: boolean | {
        multiple?: number;
    };
    defaultSortOrder?: 'ascend' | 'descend';
    editable?: boolean | {
        valueType?: 'text' | 'number' | 'date' | 'datetime' | 'time';
        title?: React.ReactNode;
        icon?: React.ReactNode;
    };
    valueType?: 'text' | 'number' | 'date' | 'datetime' | 'time';
    sortOrder?: 'ascend' | 'descend' | null;
    /** Conditionally exclude this column from rendering and Column Settings (mirrors antd Table `hidden`). */
    hidden?: boolean;
    /** Whether this column can be resized by dragging its header border. Defaults to true. */
    resizable?: boolean;
    /** Whether this column can be hidden in Column Settings. Defaults to true. */
    hideable?: boolean;
    /** Whether this column is hidden by default until enabled in Column Settings. Defaults to false. */
    defaultHidden?: boolean;
    /**
     * Optional label shown inside Column Settings instead of `title`.
     * Useful when `title` is abbreviated or contains complex JSX (icons/tooltips/subtitles).
     */
    settingTitle?: React.ReactNode;
    /** Render cell values in monospace (`--ant-font-family-code`) with tabular numerals. */
    mono?: boolean;
    [key: string]: any;
}
export interface ColumnSettingsGroup {
    title: React.ReactNode;
    columnKeys: string[];
}
export interface TableColumnSettingsConfig {
    enabled?: boolean;
    width?: number;
    maxHeight?: number;
    groups?: ColumnSettingsGroup[];
}
export interface TablePreferences {
    version: 1;
    hiddenColumns: string[];
    shownDefaultHiddenColumns: string[];
    columnWidths: Record<string, number>;
}
/**
 * The options object passed to `renderChildren`. Besides the parent record and
 * expanded flag, it carries the parent row's layout (`gridTemplate` /
 * `prefixWidth` / `columns` / `visibleColumnKeys`) so a child row can reuse
 * the parent column grid and align its cells without magic paddings. See
 * `ExpandedRowGrid`.
 */
export interface ChildGridOptions {
    parent?: any;
    currentExpanded?: boolean;
    gridTemplate?: string;
    prefixWidth?: number;
    columns?: ColumnProps[];
    visibleColumnKeys?: Set<string>;
}
export interface TableHeaderProps {
    showSorterTooltip?: boolean;
    sorterList?: TableOrder | Array<TableOrder>;
    sorter?: boolean | {
        multiple?: number;
    };
    sortDirections?: ('ascend' | 'descend' | null)[];
    defaultSortOrder?: 'ascend' | 'descend' | null;
    sortOrder?: 'ascend' | 'descend' | null;
    dataIndex: string;
    onSort?: OnSortFn;
    title: React.ReactNode;
    style?: React.CSSProperties;
    firstCell?: boolean;
    lastCell?: boolean;
    align?: 'left' | 'center' | 'right';
    width?: number | string;
    resizable?: boolean;
    resizing?: boolean;
    hasColumnSettings?: boolean;
    onResizeStart?: (dataIndex: string, event: React.PointerEvent<HTMLDivElement>) => void;
    onResizeReset?: (dataIndex: string) => void;
    sortedDataIndexList?: Array<{
        columnKey: string;
        field: string;
        order: 'ascend' | 'descend' | null;
    }>;
}
export interface RowSelectionProps {
    selectedRowKeys: React.Key[];
    selectedRows: any[];
    enableSelection: boolean;
    removeSelectedKeys: (rowKeys: React.Key[]) => void;
    onChange: (selectedRowKeys: React.Key[], selectedRows: any[]) => void;
}
export type TableOrder = {
    columnKey?: string;
    field?: string;
    order: 'ascend' | 'descend' | null;
};
/**
 * Scrolling limits, same semantics as antd `Table`'s `scroll`.
 *
 * - `x` — make the table horizontally scrollable. A number is px, a string is
 *   passed through as-is (e.g. `'max-content'`), `true` only turns the overflow
 *   on and lets the columns' own `width` / `minWidth` decide how far the table
 *   may grow.
 *
 *   Prefer `true` or a px number over `'max-content'`. The columns are `fr`
 *   tracks, and under a content-driven constraint one greedy cell sets the `fr`
 *   unit for EVERY track: an 11-column / 24-span worker table whose labels cell
 *   wants 582px on a 3-span track resolves to 582 / 3 = 194px per `fr`, i.e.
 *   24 × 194 = 4694px of table instead of the 1370px its column floors ask for.
 *   Columns stay aligned either way — the table is just far wider than intended.
 * - `y` — cap the body height and scroll it vertically; the header stays put.
 *   A number is px, a string is passed through (e.g. `'calc(100vh - 300px)'`).
 *
 * `x` applies only while there are rows. An empty body drops the columns'
 * `minWidth` floors and the x axis with them, so a table whose floors outgrow a
 * narrow viewport shows its empty state flush instead of behind a horizontal
 * scrollbar; the floors and the scroll come back with the first row. `y` keeps
 * capping the empty block.
 *
 * Omitting `scroll` leaves the table exactly as it was: no scroll viewport, no
 * width/height limits.
 */
export interface TableScroll {
    x?: number | string | true;
    y?: number | string;
}
export interface TableProps {
    showSorterTooltip?: boolean;
    sortDirections?: ('ascend' | 'descend' | null)[];
    columns?: ColumnProps[];
    childParentKey?: string;
    expandedRowKeys?: React.Key[];
    rowSelection?: RowSelectionProps;
    children?: React.ReactElement<ColumnProps>[];
    empty?: React.ReactNode;
    emptyMinHeight?: number | string;
    scroll?: TableScroll;
    expandable?: React.ReactNode;
    dataSource: any[];
    pollingChildren?: boolean;
    watchChildren?: boolean;
    loading?: boolean;
    loadend?: boolean;
    onCell?: (record: any, extra: any) => void;
    onTableSort?: (order: TableOrder | Array<TableOrder>) => void;
    onExpand?: (expanded: boolean, record: any, rowKey: any) => void;
    onExpandAll?: (expanded: boolean) => void;
    renderChildren?: (data: any, options: ChildGridOptions) => React.ReactNode;
    loadChildren?: (record: any, options?: any) => Promise<any[]>;
    loadChildrenAPI?: (record: any) => string;
    contentRendered?: () => void;
    rowKey: string;
    /**
     * Stable table identifier used to persist column preferences in localStore
     * (typically matches the page's PaginationKey). When omitted, preferences are
     * not persisted and resizable / columnSettings / showRowNumber default to off.
     */
    tableName?: string;
    /** Enable header drag-to-resize for columns. Defaults to `Boolean(tableName)`. */
    resizable?: boolean;
    /** Enable the sticky top-right column settings popover. Defaults to `Boolean(tableName)`. */
    columnSettings?: boolean | TableColumnSettingsConfig;
    /** Enable the leading row number (`No.`) column. Defaults to `Boolean(tableName)`. */
    showRowNumber?: boolean;
    /**
     * Portal pagination into the layout-owned footer slot (`HeaderSlotContext.footerEl`)
     * when mounted visibly inside the main page content area. Defaults to `true`.
     * Set to `false` to keep pagination rendered inline below the table.
     */
    stickyPagination?: boolean;
}
export interface RowContextProps {
    record: Record<string, any>;
    pollingChildren?: boolean;
    rowIndex: number;
}
