type TableProviderProps = {
    value: {
        allChildren?: Record<string, any>[];
        setDisableExpand?: (row: any) => boolean;
    };
    children: React.ReactNode;
};
declare const TableProvider: React.FC<TableProviderProps>;
export default TableProvider;
