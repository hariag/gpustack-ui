interface FilterOverflowLayout {
    widths: readonly number[];
    availableWidth: number;
    reservedWidth: number;
    gap: number;
    visibleCount: number;
}
/** Items are ordered by priority; the last item moves into the popover first. */
export declare const getVisibleFilterCount: ({ widths, availableWidth, reservedWidth, gap, visibleCount }: FilterOverflowLayout) => number;
export {};
