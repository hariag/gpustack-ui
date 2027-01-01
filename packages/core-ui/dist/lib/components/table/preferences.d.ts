import { ColumnProps, TablePreferences } from './types';
export declare const ROW_NUMBER_COLUMN_KEY = "__row_number__";
export declare const TABLE_PREFS_STORAGE_PREFIX = "seal_table_prefs:";
export declare const EMPTY_TABLE_PREFERENCES: TablePreferences;
export declare const getTablePrefsStorageKey: (tableName: string) => string;
/**
 * Validates and normalizes persisted table preferences.
 * Any unrecognized format (including legacy string[] caches) is ignored.
 */
export declare const parseTablePreferences: (raw: unknown) => TablePreferences;
export declare const isColumnHidden: (column: ColumnProps, prefs: TablePreferences) => boolean;
export declare const getVisibleColumns: (columns: ColumnProps[], prefs: TablePreferences) => ColumnProps[];
export declare const isRowNumberVisible: (showRowNumberEnabled: boolean, prefs: TablePreferences) => boolean;
export declare const setColumnVisibility: (columns: ColumnProps[], prefs: TablePreferences, columnKey: string, visible: boolean) => TablePreferences;
export declare const showAllColumns: (columns: ColumnProps[], prefs: TablePreferences) => TablePreferences;
export declare const resetTablePreferences: () => TablePreferences;
export declare const setColumnWidth: (prefs: TablePreferences, dataIndex: string, width: number) => TablePreferences;
export declare const setColumnWidths: (prefs: TablePreferences, widths: Record<string, number>) => TablePreferences;
export declare const clearColumnWidth: (prefs: TablePreferences, dataIndex: string) => TablePreferences;
export declare const computeRowNumber: (rowIndex: number, pagination?: {
    current?: number;
    pageSize?: number;
}) => number;
export declare const formatTableMessage: (intl: {
    formatMessage: (descriptor: {
        id: string;
    }) => string;
}, id: string, fallback: string) => string;
