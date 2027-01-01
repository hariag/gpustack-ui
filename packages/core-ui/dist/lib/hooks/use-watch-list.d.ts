export default function useWatchList<T = Record<string, any>>(API: string, options?: {
    pauseOnHidden?: boolean;
    enabled?: boolean;
}): {
    watchDataList: T[];
    setWatchDataList: import('react').Dispatch<import('react').SetStateAction<T[]>>;
    startWatch: (this: unknown) => Promise<void>;
    cancelWatch: (this: unknown) => void;
    cancelRequestsOnPageInactive: (this: unknown) => void;
    resumeRequestsOnPageActive: (this: unknown) => Promise<void>;
    getAllDataList: (this: unknown) => Promise<void>;
    deleteItemFromCache: (id: number) => void;
};
