export default function useRequestToken(): () => import('axios').CancelTokenSource;
export declare function useCancelToken(): {
    updateCancelToken: () => void;
    cancelRequest: () => void;
    getCanceltToken: () => any;
    source: () => import('axios').CancelTokenSource;
};
export declare function useAbortController(): {
    getController: () => AbortController;
    updateController: () => void;
    abortController: () => void;
    controller: import('react').MutableRefObject<AbortController | null>;
};
