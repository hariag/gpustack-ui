import { default as React } from 'react';
import { ColumnProps, TableScroll } from '../types';
/**
 * Clamp a user-dragged column width to safe interactive bounds.
 * Column `width` / `minWidth` / `maxWidth` only govern default auto-layout and
 * never lock the user out of manually widening or narrowing a resizable column.
 */
export declare const clampColumnWidth: (width: number) => number;
/**
 * Snapshot visible resizable columns' current widths before a drag begins so
 * resizing one column does not squeeze or stretch its neighbours. Non-resizable
 * columns (e.g. fixed action columns) are skipped so their declared `width`
 * stays authoritative, and snapshotted widths are clamped to interactive bounds.
 */
export declare const snapshotColumnWidths: (columns: ColumnProps[], columnWidths: Record<string, number>, measuredWidths: Array<number | undefined>) => Record<string, number>;
export interface ResizePreview {
    gridTemplate: string;
    scrollX?: string;
}
interface UseColumnResizeOptions {
    containerRef: React.RefObject<HTMLDivElement | null>;
    columns: ColumnProps[];
    columnWidths: Record<string, number>;
    prefixWidth: number;
    hasRows: boolean;
    scroll?: TableScroll;
    resizable: boolean;
    onCommitWidths: (widths: Record<string, number>) => void;
}
declare const useColumnResize: ({ containerRef, columns, columnWidths, prefixWidth, hasRows, scroll, resizable, onCommitWidths }: UseColumnResizeOptions) => {
    resizingColumn: string | null;
    previewRef: React.MutableRefObject<ResizePreview | null>;
    handleResizeStart: (dataIndex: string, event: React.PointerEvent<HTMLDivElement>) => void;
};
export default useColumnResize;
