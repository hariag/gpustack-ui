import { ColumnProps, TablePreferences } from '../types';
interface UseTablePreferencesOptions {
    tableName?: string;
    columns: ColumnProps[];
    showRowNumberEnabled: boolean;
    columnSettingsEnabled: boolean;
    resizableEnabled: boolean;
}
declare const useTablePreferences: ({ tableName, columns, showRowNumberEnabled, columnSettingsEnabled, resizableEnabled }: UseTablePreferencesOptions) => {
    prefs: TablePreferences;
    visibleColumns: ColumnProps[];
    visibleColumnKeys: Set<string>;
    rowNumberVisible: boolean;
    columnWidths: Record<string, number>;
    handleToggleColumn: (columnKey: string, visible: boolean) => void;
    handleShowAll: () => void;
    handleReset: () => void;
    handleCommitColumnWidth: (dataIndex: string, width: number) => void;
    handleCommitColumnWidths: (widths: Record<string, number>) => void;
    handleResetColumnWidth: (dataIndex: string) => void;
};
export default useTablePreferences;
