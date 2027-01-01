import { default as React } from 'react';
interface LogsPaginationProps {
    page: number;
    disabled?: boolean;
    resetKey?: number;
    total: number;
    pageSize?: number;
    onPrev?: () => void;
    onNext?: () => void;
    onBackend?: () => void;
    onToFirst?: () => void;
    onJump?: (page: number) => void;
}
declare const LogsPagination: React.FC<LogsPaginationProps>;
export default LogsPagination;
