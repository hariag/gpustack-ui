import { breakpoints } from '../../lib/config';
type Breakpoint = keyof typeof breakpoints;
export type ResponsiveSpans = Readonly<Partial<Record<Breakpoint, number>>>;
declare const useResponsive: ({ defaultSpan, span: spans }: {
    defaultSpan?: number;
    span?: ResponsiveSpans;
}) => {
    span: number;
    handleResize: import('lodash').DebouncedFuncLeading<(size: {
        width: number;
        height: number;
    }) => void>;
};
export default useResponsive;
