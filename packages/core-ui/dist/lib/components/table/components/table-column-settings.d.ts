import { default as React } from 'react';
import { ColumnProps, TableColumnSettingsConfig, TablePreferences } from '../types';
export interface TableColumnSettingsProps {
    columns: ColumnProps[];
    prefs: TablePreferences;
    showRowNumberEnabled: boolean;
    config?: TableColumnSettingsConfig;
    onToggleColumn: (columnKey: string, visible: boolean) => void;
    onShowAll: () => void;
    onReset: () => void;
}
declare const TableColumnSettings: React.FC<TableColumnSettingsProps>;
export default TableColumnSettings;
