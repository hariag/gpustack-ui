export default function useDeferredRequest<P extends any[], R>(requestFn: (...args: P) => Promise<R>, delay?: number): import('ahooks/lib/useRequest/src/types').Result<R, P>;
