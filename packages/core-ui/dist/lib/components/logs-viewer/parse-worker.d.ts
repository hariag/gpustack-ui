interface StreamEnd {
    streamEnd: true;
    generation: number;
}
export declare class AnsiParser {
    onMessage?: (message: any) => void;
    private cursorRow;
    private cursorCol;
    private screen;
    private rawDataRows;
    private uid;
    private isProcessing;
    private taskQueue;
    private page;
    private progress;
    private percent;
    private isComplete;
    private chunked;
    private reminder;
    private lines;
    isDownloading: boolean;
    private pageSize;
    private resetFlag;
    private colorMap;
    constructor();
    reset(): void;
    setPage(page: number | undefined): void;
    setPercent(percent: number | undefined): void;
    setProgress(progress: number | undefined): void;
    setIsCompelete(isComplete: boolean): void;
    setChunked(chunked: boolean): void;
    setIsDownloading(isDownloading: boolean): void;
    private setId;
    private handleText;
    private handleAnsiSequence;
    private processInput;
    private getScreenText;
    private processInputByLine;
    private getAllLines;
    private emit;
    private processQueue;
    enqueueEnd(end: StreamEnd): void;
    enqueueData(input: string, reset?: boolean, generation?: number): void;
}
export {};
