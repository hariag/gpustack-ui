export default function useContainerScroll(container: any, options?: {
    toBottom?: boolean;
}): {
    handleContentWheel: (e: any) => void;
    updateScrollerPosition: () => void;
    scroller: import('react').MutableRefObject<any>;
};
