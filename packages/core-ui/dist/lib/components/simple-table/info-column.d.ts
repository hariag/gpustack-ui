import { default as React } from 'react';
interface InfoColumnProps {
    fieldList: {
        label: string;
        key: string;
        locale?: boolean;
        render?: (val: any, data: any) => any;
    }[];
    style?: React.CSSProperties;
    data?: Record<string, any> | null;
}
declare const InfoColumn: React.FC<InfoColumnProps>;
export default InfoColumn;
