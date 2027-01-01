export default function useBodyScroll(): {
    saveScrollHeight: () => void;
    restoreScrollHeight: () => void;
    bodyScroller: any;
};
