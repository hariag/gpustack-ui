import { default as React } from 'react';
export interface RowContextType {
    row: Record<string, any>;
    onCell?: (record: any, data: {
        dataIndex: string;
        newValue: any;
        oldValue: any;
    }) => any;
}
declare const RowContext: React.Context<RowContextType>;
export default RowContext;
