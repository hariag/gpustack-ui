export interface ScrollerContextProps {
    total: number;
    current: number;
    loading: boolean;
    refresh: (nextPage: number) => void;
    onBottom?: () => void;
    throttleDelay?: number;
}
export declare const ScrollerContext: import('react').Context<ScrollerContextProps>;
export declare const useScrollerContext: () => ScrollerContextProps;
