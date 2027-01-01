import { RefObject } from 'react';
import { getScrollParent } from './scroll-utils';
export { getScrollParent };
export declare const DEFAULT_SCROLL_OFFSET = 16;
interface ScrollOptions {
    wait?: number;
    behavior?: 'smooth' | 'auto';
    block?: 'start' | 'end' | 'center';
    offsetTop?: number;
}
export declare const getScrollPosition: (target: HTMLElement, viewport: HTMLElement, holder: HTMLElement, offsetTop: number) => {
    top: number;
    holderHeight: number;
};
export default function useScrollAfterExpand({ activeKey, setActiveKey, segmentOptions, defaultWait, segmentedTop, headerRef, scrollOffset, onScrollCommit, onScrollAbort }: {
    activeKey: string[];
    setActiveKey: (keys: string[]) => void;
    segmentOptions: {
        value: string;
        field: string;
    }[];
    getScrollElementScrollableHeight?: () => {
        scrollHeight: number;
        scrollTop: number;
    };
    defaultWait?: number;
    segmentedTop: {
        top: number;
        offsetTop: number;
    };
    headerRef?: RefObject<HTMLDivElement>;
    scrollOffset?: number;
    onScrollCommit?: (info: {
        target: string;
        expectedTop: number;
        viewport: HTMLElement;
    }) => void;
    onScrollAbort?: (info: {
        target: string;
    }) => void;
}): {
    scrollToSegment: (this: unknown, val: string, options?: ScrollOptions | undefined) => Promise<void>;
    holderHeight: number;
    containerRef: RefObject<HTMLDivElement>;
    holderRef: RefObject<HTMLDivElement>;
};
