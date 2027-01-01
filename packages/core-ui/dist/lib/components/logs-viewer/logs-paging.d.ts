/**
 * How the viewer gets its lines.
 *
 * `follow` and `paged` both rest on the log route answering line ranges: the
 * page count comes from the log on disk, and a page costs one request however
 * deep it is. `legacy` is what a worker predating ranges leaves us -- one
 * stream carrying the whole log, paged in the browser. `download` replays
 * the whole stream as a screen whose rows can be rewritten in place.
 */
export type ViewerMode = 'legacy' | 'follow' | 'paged' | 'download';
/**
 * Which mode a session opens in.
 *
 * A range-aware worker reports how long the stream is; one that is not reports
 * nothing, and cannot be asked for page 900 either -- so the viewer keeps
 * streaming the whole log and paging it in the browser, as it does today.
 */
export declare const sessionMode: (totalLines: number | null, canFollow: boolean) => ViewerMode;
/** What landing on `target` costs: a slice of memory, the stream, or a read. */
export declare const navigationFor: (mode: ViewerMode, target: number, totalPages: number, canFollow: boolean) => "slice" | "follow" | "fetch";
/**
 * Pages are numbered from the start of the log, so one number always names one
 * range of lines, whichever control asked for it.
 */
export declare const pageCount: (totalLines: number, pageSize?: number) => number;
/** The line range page `page` addresses, in the query the log route takes. */
export declare const pageRange: (page: number, pageSize?: number) => {
    offset: number;
    limit: number;
};
export declare const clampPage: (page: number, totalPages: number) => number;
/** A page number typed into the jump box, or null when it addresses nothing. */
export declare const parsePageInput: (raw: string, totalPages: number) => number | null;
/**
 * The tail of a followed log, capped at a whole number of pages.
 *
 * A followed log has no end, so holding every line grows the tab until it dies.
 * Lines leave from the front a page at a time, so what remains always covers
 * the page on screen; anything dropped is still a page request away, because
 * the log itself is on the worker's disk.
 */
export declare class TailBuffer<T = string> {
    private buffer;
    private readonly maxPages;
    private readonly pageSize;
    constructor(maxPages: number, pageSize?: number);
    push(lines: T[]): void;
    /** Replace everything, for the screen mode where rows get rewritten. */
    replace(lines: T[]): void;
    reset(): void;
    private trim;
    /** The newest `count` lines. */
    lastLines(count: number): T[];
    get lines(): T[];
}
