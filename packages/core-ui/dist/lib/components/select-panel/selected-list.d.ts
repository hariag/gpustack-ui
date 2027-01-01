import { default as React } from 'react';
interface SelectedProps {
    maxHeight?: number;
    selectedList: {
        key: string;
        title: string;
    }[];
    onUnselect: (key: string, newSelectedKeys: {
        key: string;
        title: string;
    }[]) => void;
}
declare const SelectedList: React.FC<SelectedProps>;
export default SelectedList;
