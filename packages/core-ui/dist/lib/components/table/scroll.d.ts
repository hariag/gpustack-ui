import { CSSProperties } from 'react';
import { ColumnProps, TableScroll } from './types';
export interface ResolvedScroll {
    /** Horizontal scrolling is on. */
    hasX: boolean;
    /** Vertical scrolling is on. */
    hasY: boolean;
    /**
     * Inline style for `.seal-table-container`: the x width as a CSS variable
     * (consumed by both the header row and the body rows) and the y limit as a
     * `max-height`. `undefined` when `scroll` is omitted and resizing is off, so
     * the DOM stays byte-identical to the non-scrolling table.
     */
    style?: CSSProperties;
}
export declare const resolveScroll: (scroll?: TableScroll, options?: {
    columns?: ColumnProps[];
    prefixWidth?: number;
    hasRows?: boolean;
    columnWidths?: Record<string, number>;
    resizable?: boolean;
    isResizing?: boolean;
}) => ResolvedScroll;
