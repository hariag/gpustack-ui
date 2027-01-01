import { default as React } from 'react';
interface ListProps {
    maxHeight?: number;
    dataList: Array<{
        key: string;
        title: string;
    }>;
    value: string[];
    renderTitle?: (item: {
        key: string;
        title: string;
    }) => React.ReactNode;
    onChange: (value: string[]) => void;
}
declare const List: React.FC<ListProps>;
export default List;
