import { default as React } from 'react';
interface CatalogListProps {
    defaultSpan?: number;
    resizable?: boolean;
    dataList: any[];
    loading: boolean;
    activeId: Global.WithFalse<number>;
    isFirst: boolean;
    renderItem: (data: any) => React.ReactNode;
}
declare const CardList: React.FC<CatalogListProps>;
export default CardList;
