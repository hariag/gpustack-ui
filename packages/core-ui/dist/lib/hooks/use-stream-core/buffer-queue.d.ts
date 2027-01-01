export declare class BufferQueue<T = any> {
    private queue;
    private batchSize;
    push(item: T): void;
    drain(): T[];
    size(): number;
    clear(): void;
}
