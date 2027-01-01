import { default as React } from 'react';
interface MetadataListProps {
    dataList: any[];
    label: React.ReactNode;
    description?: React.ReactNode;
    disabled?: boolean;
    btnText?: string;
    styles?: {
        wrapper?: React.CSSProperties;
        item?: React.CSSProperties;
        delBtn?: React.CSSProperties;
    };
    onAdd?: () => void;
    onDelete?: (index: number, item: any) => void;
    children?: (item: any, index: number) => React.ReactNode;
}
declare const MetadataList: React.FC<MetadataListProps>;
export default MetadataList;
