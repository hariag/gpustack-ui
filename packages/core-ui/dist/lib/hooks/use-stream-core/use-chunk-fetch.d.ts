export interface RequestConfig {
    url: string;
    handler: (data: any, meta?: any) => void;
}
export declare const useChunkFetch: () => {
    run: (this: unknown, config: RequestConfig) => Promise<void>;
};
