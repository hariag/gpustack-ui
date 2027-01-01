import { default as React } from 'react';
import { ChildGridOptions } from '../types';
/**
 * Style for one child-row cell: spans `span` parent columns and matches the
 * table cell's horizontal padding. Exposed as an escape hatch for cases where
 * the `<ExpandedRowGrid.Cell>` wrapper won't do (styled-components, a cell that
 * needs `display: grid`, etc.).
 */
export declare const cellStyle: (span?: number, extra?: React.CSSProperties) => React.CSSProperties;
export interface ExpandedRowCellProps extends React.HTMLAttributes<HTMLDivElement> {
    /** How many parent columns this cell spans. Defaults to 1. */
    span?: number;
}
declare const Cell: React.FC<ExpandedRowCellProps>;
export interface ExpandedRowGridProps extends Pick<ChildGridOptions, 'gridTemplate' | 'prefixWidth'> {
    /**
     * When true, uses `gridTemplate` directly instead of inheriting the parent
     * table's `--seal-table-grid-template` CSS variable (useful as a single-row
     * fallback when parent columns are hidden below the child's minimum tracks).
     */
    independentGrid?: boolean;
    style?: React.CSSProperties;
    className?: string;
    children: React.ReactNode;
}
interface ExpandedRowGridComponent extends React.FC<ExpandedRowGridProps> {
    Cell: typeof Cell;
}
/**
 * Lays out an expandable child row on the same column grid as its parent
 * `SealTable` row, so cells align to the parent columns without magic paddings.
 *
 * Feed it the `gridTemplate` / `prefixWidth` from the `renderChildren` options
 * ({@link ChildGridOptions}). Children flow left-to-right via CSS grid
 * auto-placement; each cell only declares its `span` (via `<Cell>`), so there
 * is no dependency on parent column keys or grid-line math. The first track is
 * the prefix gutter (expand / select), reproduced here as an empty spacer.
 *
 * Page-specific span logic (how many columns the middle region covers, any
 * split/merge) stays in the consumer — this is only the shared shell.
 */
declare const ExpandedRowGrid: ExpandedRowGridComponent;
export default ExpandedRowGrid;
