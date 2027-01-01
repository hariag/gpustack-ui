interface WrapperContextProps {
    osInstance?: any;
    scroller?: any;
    scrollEventElement?: any;
    scrollToBottom?: () => void;
    scrollToTop?: () => void;
    getScrollElementScrollableHeight?: () => {
        scrollHeight: number;
        scrollTop: number;
    };
    scrollToTarget?: (target: any, offset?: number) => void;
    getScrollElement?: () => HTMLElement | null;
    setSScrollContentPaddingBottom?: (padding: number) => void;
    viewportElement?: HTMLElement | null;
}
export declare const WrapperContext: import('react').Context<WrapperContextProps>;
export declare const useColumnWrapperContext: () => WrapperContextProps;
export {};
