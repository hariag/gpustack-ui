import { default as React } from 'react';
import { AnsiSpan } from './ansi';
export interface LogRow {
    content: string;
    uid: number;
    spans: AnsiSpan[] | null;
}
interface LogsListProps {
    dataList: LogRow[];
    height?: number;
    onScroll?: (data: {
        isTop: boolean;
        isBottom: boolean;
    }) => void;
    diffHeight?: number;
    showNum?: boolean;
    ref?: any;
}
declare const _default: React.NamedExoticComponent<LogsListProps>;
export default _default;
