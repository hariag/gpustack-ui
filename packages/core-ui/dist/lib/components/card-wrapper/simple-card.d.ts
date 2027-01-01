import { default as React } from 'react';
export declare const SimpleCardItem: React.FC<{
    title?: string;
    content?: React.ReactNode;
    style?: React.CSSProperties;
    bordered?: boolean;
    color?: string;
    iconType?: string;
}>;
export declare const SimpleCard: React.FC<{
    dataList: {
        label: string;
        value: React.ReactNode;
        color: string;
        iconType?: string;
    }[];
    height?: string | number;
    bordered?: boolean;
    styles?: {
        wrapper?: React.CSSProperties;
        item?: React.CSSProperties;
    };
}>;
export default SimpleCard;
