import { default as React } from 'react';
declare const ColumnSettings: React.FC<{
    width?: number;
    fixedColumns?: string[];
    tableName: string;
    contentHeight: number;
    columns: {
        title: React.ReactNode;
        dataIndex?: string;
        children?: {
            title: React.ReactNode;
            dataIndex?: string;
        }[];
    }[];
    selectedColumns?: string[];
    defaultSelectedColumns?: string[];
    grouped?: boolean;
    onReset?: () => void;
    onChange?: (selectedColumns: string[]) => void;
}>;
export default ColumnSettings;
