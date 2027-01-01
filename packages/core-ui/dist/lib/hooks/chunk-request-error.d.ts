export declare class ChunkRequestError extends Error {
    readonly status?: number;
    readonly code?: string;
    readonly isNetworkError: boolean;
    constructor(message: string, status?: number, code?: string);
    static fromResponse(response: Response): Promise<ChunkRequestError>;
    static from(error: unknown): ChunkRequestError;
}
