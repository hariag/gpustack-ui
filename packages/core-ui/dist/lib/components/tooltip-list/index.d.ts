import { default as React } from 'react';
interface TooltipListProps {
    list: {
        title: any;
        tips: string;
    }[];
}
declare const TooltipList: React.FC<TooltipListProps>;
export default TooltipList;
