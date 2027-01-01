declare const useScrollActiveChange: (options: {
    initalActiveKeys: string[];
    initialCollapseKeys?: string[];
}) => {
    activeKey: string[];
    collapseKeys: string[];
    setCollapseKeys: import('react').Dispatch<import('react').SetStateAction<string[]>>;
    handleActiveChange: (key: string[]) => void;
    handleOnCollapseChange: (keys: string | string[]) => void;
    updateActiveKey: (keys: string[]) => void;
};
export default useScrollActiveChange;
