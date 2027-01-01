declare const useLogsPagination: () => {
    nextPage: () => void;
    resetPage: () => void;
    prePage: () => void;
    setPage: import('react').Dispatch<import('react').SetStateAction<number>>;
    pageSize: number;
    setTotalPage: (total: number) => void;
    page: number;
    totalPage: number;
};
export default useLogsPagination;
