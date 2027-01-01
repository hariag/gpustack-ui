import { default as React } from 'react';
import { statusType } from '../config/types';
interface ListMapProps {
    minItems?: number;
    dataList: any[];
    label?: React.ReactNode;
    btnText?: string;
    requiredFields?: string[];
    validateStatusList?: Record<string, statusType>[];
    properties: Record<string, any>;
    disabled?: boolean;
    onAdd?: (data: any[]) => void;
    onDelete?: (deletedItem: any, data: any[]) => void;
    onChange?: (data: any) => void;
}
declare const ListMap: React.FC<ListMapProps>;
export default ListMap;
