import { ResponsiveSpans } from '../../hooks/use-responsive';
interface ResizeObserverContainerProps {
    dataList: any[];
    renderItem: (data: any) => React.ReactNode;
    defaultSpan?: number;
    /** Replaces the default spans with spans by Ant Design container breakpoint. */
    span?: ResponsiveSpans;
    resizable?: boolean;
}
declare const ResizeContainer: React.FC<ResizeObserverContainerProps>;
export default ResizeContainer;
