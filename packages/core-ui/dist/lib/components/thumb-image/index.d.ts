import { default as React } from 'react';
declare const ThumbImg: React.FC<{
    dataList: any[];
    column?: number;
    layout?: {
        rows: number;
        cols: number;
    };
    editable?: boolean;
    onDelete?: (uid: number) => void;
    onClick?: (item: any) => void;
    loading?: boolean;
    style?: React.CSSProperties;
    responseable?: boolean;
    gutter?: number | number[] | object;
    justify?: any;
    autoSize?: boolean;
    autoBgColor?: boolean;
}>;
export default ThumbImg;
