export declare class SpeedMonitor {
    private lastTime;
    private lastBytes;
    private history;
    private max;
    update(totalBytes: number): void;
    avg(): number;
}
