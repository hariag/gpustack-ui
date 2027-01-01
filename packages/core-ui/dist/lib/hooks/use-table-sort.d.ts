import { SortOrder } from 'antd/es/table/interface';
export default function useTableSort({ defaultSortOrder }: {
    defaultSortOrder?: SortOrder;
}): {
    sortOrder: SortOrder;
    setSortOrder: (order: SortOrder) => void;
};
type orderType = {
    columnKey?: string;
    field?: string;
    order: SortOrder;
};
export declare function useTableMultiSort(): {
    sortOrder: string[];
    handleMultiSortChange: (order: orderType | orderType[]) => string[];
};
export {};
