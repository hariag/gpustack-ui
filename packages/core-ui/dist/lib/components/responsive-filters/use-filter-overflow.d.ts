interface FilterOverflowOptions {
    widths: readonly number[];
    locked: boolean;
}
/** Measures the allocated row, independently of the controls it contains. */
declare const useFilterOverflow: ({ widths, locked }: FilterOverflowOptions) => {
    containerRef: import('react').RefObject<HTMLDivElement>;
    reservedRef: import('react').RefObject<HTMLDivElement>;
    visibleCount: number;
};
export default useFilterOverflow;
