import { default as React } from 'react';
import { ChunkRequestError } from '../../../lib/hooks/chunk-request-error';
type RequestPhase = 'initial' | 'stream' | 'page';
interface LogsViewerProps {
    height?: number;
    content?: string;
    url: string;
    watchable?: boolean;
    params?: Record<string, any>;
    ref?: any;
    tail?: number;
    enableScorllLoad?: boolean;
    diffHeight?: number;
    isDownloading?: boolean;
    /** Keep the current view on reloads of the same target. */
    resetKey?: string | number;
    /** Reopen the request even when its URL and parameters have not changed. */
    reloadKey?: string | number;
    /** Reports initial reads, streams and user page requests. Page failures
     * leave the displayed rows in place when this callback handles the error. */
    onRequestError?: (error: ChunkRequestError, context?: {
        phase: RequestPhase;
    }) => void;
    /** Called after a user-initiated page load, excluding a return to follow. */
    onPageLoaded?: () => void;
    /** Called before opening a follow stream from the pagination controls. */
    onFollowResume?: () => void;
    /** Called once when the current request produces visible log content. */
    onStreamData?: () => void;
    /** Called after a successful non-follow read confirms the whole log is empty. */
    onEmptySnapshot?: () => void;
    onStreamEnd?: () => void;
}
declare const LogsViewer: React.FC<LogsViewerProps>;
export default LogsViewer;
